-- CreateEnum
CREATE TYPE "EducationLevel" AS ENUM ('SMP', 'SMA');

-- CreateEnum
CREATE TYPE "QuestionType" AS ENUM ('PIN_3D', 'CASE_MCQ');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "education_level" "EducationLevel" NOT NULL DEFAULT 'SMA',
    "total_xp" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "anatomy_modules" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title_id" TEXT NOT NULL,
    "glb_url" TEXT NOT NULL,
    "difficulty" TEXT NOT NULL DEFAULT 'DASAR',
    "order_index" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "anatomy_modules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "organ_hotspots" (
    "id" TEXT NOT NULL,
    "module_id" TEXT NOT NULL,
    "mesh_name" TEXT NOT NULL,
    "name_id" TEXT NOT NULL,
    "name_latin" TEXT NOT NULL,
    "summary_smp" TEXT NOT NULL,
    "summary_sma" TEXT NOT NULL,
    "camera_pos_json" JSONB NOT NULL,

    CONSTRAINT "organ_hotspots_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quiz_questions" (
    "id" TEXT NOT NULL,
    "module_id" TEXT NOT NULL,
    "question_text" TEXT NOT NULL,
    "type" "QuestionType" NOT NULL DEFAULT 'PIN_3D',
    "target_mesh_name" TEXT NOT NULL,
    "explanation_id" TEXT NOT NULL,

    CONSTRAINT "quiz_questions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_progress" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "module_id" TEXT NOT NULL,
    "mastery_score" INTEGER NOT NULL DEFAULT 0,
    "completed_at" TIMESTAMP(3),

    CONSTRAINT "user_progress_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "anatomy_modules_slug_key" ON "anatomy_modules"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "organ_hotspots_module_id_mesh_name_key" ON "organ_hotspots"("module_id", "mesh_name");

-- CreateIndex
CREATE UNIQUE INDEX "user_progress_user_id_module_id_key" ON "user_progress"("user_id", "module_id");

-- AddForeignKey
ALTER TABLE "organ_hotspots" ADD CONSTRAINT "organ_hotspots_module_id_fkey" FOREIGN KEY ("module_id") REFERENCES "anatomy_modules"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz_questions" ADD CONSTRAINT "quiz_questions_module_id_fkey" FOREIGN KEY ("module_id") REFERENCES "anatomy_modules"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_progress" ADD CONSTRAINT "user_progress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_progress" ADD CONSTRAINT "user_progress_module_id_fkey" FOREIGN KEY ("module_id") REFERENCES "anatomy_modules"("id") ON DELETE CASCADE ON UPDATE CASCADE;
