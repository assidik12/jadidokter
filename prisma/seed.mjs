import fs from "node:fs";
import Module, { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const require = createRequire(import.meta.url);

// Resolve `@/` alias and transpile TypeScript mock modules on the fly so seed stays 100% synced
const originalResolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, parent, isMain, options) {
  if (request.startsWith("@/")) {
    const mapped = path.join(projectRoot, "src", request.slice(2));
    return originalResolveFilename.call(this, mapped, parent, isMain, options);
  }
  return originalResolveFilename.call(this, request, parent, isMain, options);
};

require.extensions[".ts"] = function (mod, filename) {
  const source = fs.readFileSync(filename, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  });
  mod._compile(outputText, filename);
};

const { ALL_MOCK_MODULES } = require("../src/lib/mock/modulesRegistry.ts");
const prisma = new PrismaClient();

async function main() {
  let totalHotspots = 0;
  let totalQuestions = 0;

  for (const bundle of ALL_MOCK_MODULES) {
    const { module: mod, hotspots, questions } = bundle;

    await prisma.anatomyModule.upsert({
      where: { slug: mod.slug },
      update: {
        titleId: mod.titleId,
        glbUrl: mod.glbUrl,
        difficulty: mod.difficulty,
        orderIndex: mod.orderIndex,
      },
      create: {
        id: mod.id,
        slug: mod.slug,
        titleId: mod.titleId,
        glbUrl: mod.glbUrl,
        difficulty: mod.difficulty,
        orderIndex: mod.orderIndex,
      },
    });

    for (const hs of hotspots) {
      await prisma.organHotspot.upsert({
        where: {
          moduleId_meshName: {
            moduleId: mod.id,
            meshName: hs.meshName,
          },
        },
        update: {
          nameId: hs.nameId,
          nameLatin: hs.nameLatin,
          summarySmp: hs.summarySmp,
          summarySma: hs.summarySma,
          cameraPosJson: hs.cameraPosJson,
        },
        create: {
          id: hs.id,
          moduleId: mod.id,
          meshName: hs.meshName,
          nameId: hs.nameId,
          nameLatin: hs.nameLatin,
          summarySmp: hs.summarySmp,
          summarySma: hs.summarySma,
          cameraPosJson: hs.cameraPosJson,
        },
      });
      totalHotspots += 1;
    }

    for (const q of questions) {
      await prisma.quizQuestion.upsert({
        where: { id: q.id },
        update: {
          questionText: q.questionText,
          type: q.type,
          targetMeshName: q.targetMeshName,
          explanationId: q.explanationId,
        },
        create: {
          id: q.id,
          moduleId: mod.id,
          questionText: q.questionText,
          type: q.type,
          targetMeshName: q.targetMeshName,
          explanationId: q.explanationId,
        },
      });
      totalQuestions += 1;
    }
  }

  console.log(
    `Seed AnatomiQuest 3D selesai: ${ALL_MOCK_MODULES.length} modul, ${totalHotspots} struktur, ${totalQuestions} soal kuis.`
  );
}

main()
  .catch((err) => {
    console.error("Gagal menjalankan seed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
