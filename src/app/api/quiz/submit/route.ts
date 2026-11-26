import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import {
  getBadgeNameBySlugOrId,
  getMockQuizBundleByModuleId,
} from "@/lib/mock/modulesRegistry";
import type { QuizFeedbackItem, QuizSubmitResponse } from "@/types/anatomy";

const quizSubmitSchema = z.object({
  moduleId: z.string().trim().min(1, "ID modul wajib diisi."),
  answers: z
    .array(
      z.object({
        qId: z.string().trim().min(1, "ID pertanyaan wajib diisi."),
        selectedMesh: z.string().trim().min(1, "Pilihan mesh wajib diisi."),
      })
    )
    .min(1, "Minimal 1 jawaban harus dikirimkan."),
});

interface AnswerKeyRecord {
  id: string;
  targetMeshName: string;
  explanationId: string;
}

interface ResolvedQuizKeys {
  moduleId: string;
  badgeName: string;
  keys: AnswerKeyRecord[];
}

async function resolveAnswerKeys(
  moduleId: string
): Promise<ResolvedQuizKeys | null> {
  const mockBundle = getMockQuizBundleByModuleId(moduleId);

  if (process.env.DATABASE_URL) {
    try {
      const dbModule = await db.anatomyModule.findFirst({
        where: {
          OR: [{ id: moduleId }, { slug: moduleId }],
        },
        include: {
          questions: {
            select: {
              id: true,
              targetMeshName: true,
              explanationId: true,
            },
          },
        },
      });

      if (dbModule && dbModule.questions.length > 0) {
        return {
          moduleId: dbModule.id,
          badgeName: getBadgeNameBySlugOrId(dbModule.slug),
          keys: dbModule.questions,
        };
      }
    } catch {
      // Fallback to mock quiz bundle
    }
  }

  if (!mockBundle) return null;

  return {
    moduleId: mockBundle.moduleId,
    badgeName: mockBundle.badgeName,
    keys: mockBundle.questions.map(({ id, targetMeshName, explanationId }) => ({
      id,
      targetMeshName,
      explanationId,
    })),
  };
}

async function persistDemoProgress(
  moduleId: string,
  score: number,
  xpEarned: number
): Promise<void> {
  if (!process.env.DATABASE_URL) return;

  try {
    const demoUser = await db.user.upsert({
      where: { email: "demo@anatomiquest.id" },
      update: {
        totalXp: { increment: xpEarned },
      },
      create: {
        name: "Siswa Pra-FK",
        email: "demo@anatomiquest.id",
        educationLevel: "SMA",
        totalXp: xpEarned,
      },
    });

    const dbModule = await db.anatomyModule.findFirst({
      where: { OR: [{ id: moduleId }, { slug: moduleId }] },
      select: { id: true },
    });

    if (dbModule) {
      await db.userProgress.upsert({
        where: {
          userId_moduleId: {
            userId: demoUser.id,
            moduleId: dbModule.id,
          },
        },
        update: {
          masteryScore: score,
          completedAt: score >= 80 ? new Date() : null,
        },
        create: {
          userId: demoUser.id,
          moduleId: dbModule.id,
          masteryScore: score,
          completedAt: score >= 80 ? new Date() : null,
        },
      });
    }
  } catch {
    // Keep quiz submission resilient when DB is not migrated yet
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        error: "Format JSON pengumpulan kuis tidak valid.",
        code: "INVALID_JSON",
      },
      { status: 400 }
    );
  }

  const parsed = quizSubmitSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ?? "Data jawaban kuis tidak valid.",
        code: "VALIDATION_ERROR",
      },
      { status: 400 }
    );
  }

  const { moduleId, answers } = parsed.data;
  const resolved = await resolveAnswerKeys(moduleId);

  if (!resolved || resolved.keys.length === 0) {
    return NextResponse.json(
      {
        error: "Soal kuis untuk modul tersebut tidak ditemukan.",
        code: "MODULE_QUIZ_NOT_FOUND",
      },
      { status: 404 }
    );
  }

  const keyMap = new Map(resolved.keys.map((q) => [q.id, q]));
  let correctCount = 0;

  const feedback: QuizFeedbackItem[] = answers.map((answer) => {
    const key = keyMap.get(answer.qId);
    if (!key) {
      return {
        qId: answer.qId,
        isCorrect: false,
        selectedMesh: answer.selectedMesh,
        correctMesh: "",
        explanation: "Soal tidak ditemukan pada modul ini.",
      };
    }

    const isCorrect = answer.selectedMesh === key.targetMeshName;
    if (isCorrect) {
      correctCount += 1;
    }

    return {
      qId: answer.qId,
      isCorrect,
      selectedMesh: answer.selectedMesh,
      correctMesh: key.targetMeshName,
      explanation: isCorrect
        ? key.explanationId
        : `Belum tepat. Jawaban yang benar adalah struktur dengan kode "${key.targetMeshName}". ${key.explanationId}`,
    };
  });

  const totalQuestions = resolved.keys.length;
  const score = Math.round((correctCount / totalQuestions) * 100);
  const xpEarned = correctCount * 50 + (score >= 80 ? 50 : 0);
  const badgeUnlocked = score >= 80 ? resolved.badgeName : null;

  await persistDemoProgress(resolved.moduleId, score, xpEarned);

  const response: QuizSubmitResponse = {
    score,
    correctCount,
    totalQuestions,
    xpEarned,
    badgeUnlocked,
    feedback,
  };

  return NextResponse.json(response);
}
