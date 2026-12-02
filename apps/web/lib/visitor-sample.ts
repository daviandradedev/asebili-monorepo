import {
  gradeQuizSubmission,
  INTRO_LIBRAS_VIDEOS,
  parseQuizOptions,
  stripQuizForStudent,
  type DashboardActivity,
  type DashboardClass,
  type DashboardPerformanceLog,
  type Json,
} from "@asebili/database";
import { VISUAL_QUIZ_JSON } from "./demo-quiz-data";
import { SAMPLE_LIBRAS_VIDEOS } from "./sample-videos";

const DEMO_TIMESTAMP = "2026-04-01T12:00:00.000Z";

export function buildVisitorDashboardData(): {
  classes: DashboardClass[];
  activities: DashboardActivity[];
  logs: DashboardPerformanceLog[];
} {
  const morningClassId = "visitor-class-3a";
  const afternoonClassId = "visitor-class-3b";

  const classes: DashboardClass[] = [
    {
      id: morningClassId,
      name: "Grade 3A — Morning",
      accessCode: "DEMO3A",
      createdAt: DEMO_TIMESTAMP,
      updatedAt: DEMO_TIMESTAMP,
    },
    {
      id: afternoonClassId,
      name: "Grade 3B — Afternoon",
      accessCode: "DEMO3B",
      createdAt: DEMO_TIMESTAMP,
      updatedAt: DEMO_TIMESTAMP,
    },
  ];

  const colorsQuiz = parseQuizOptions(VISUAL_QUIZ_JSON.colors);
  const familyQuiz = parseQuizOptions(VISUAL_QUIZ_JSON.family);

  const activities: DashboardActivity[] = [
    {
      id: "visitor-act-colors",
      title: "Colors in Portuguese",
      templateType: "quiz",
      librasVideoUrl: INTRO_LIBRAS_VIDEOS.librasSample,
      jsonOptions: VISUAL_QUIZ_JSON.colors,
      quizQuestions: colorsQuiz ? stripQuizForStudent(colorsQuiz) : undefined,
      classIds: [morningClassId],
      createdAt: DEMO_TIMESTAMP,
      updatedAt: DEMO_TIMESTAMP,
    },
    {
      id: "visitor-act-animals",
      title: "Animals: Portuguese words",
      templateType: "memory",
      librasVideoUrl: SAMPLE_LIBRAS_VIDEOS[1].url,
      jsonOptions: {
        pairs: [
          { term: "Gato", sign: "Animal pequeno" },
          { term: "Cachorro", sign: "Animal doméstico" },
          { term: "Pássaro", sign: "Animal que voa" },
        ],
      } satisfies Json,
      classIds: [morningClassId],
      createdAt: DEMO_TIMESTAMP,
      updatedAt: DEMO_TIMESTAMP,
    },
    {
      id: "visitor-act-numbers",
      title: "Numbers 1 to 5",
      templateType: "matching",
      librasVideoUrl: SAMPLE_LIBRAS_VIDEOS[2].url,
      jsonOptions: {
        pairs: [
          { left: "1", right: "Um" },
          { left: "2", right: "Dois" },
          { left: "3", right: "Três" },
          { left: "4", right: "Quatro" },
          { left: "5", right: "Cinco" },
        ],
      } satisfies Json,
      classIds: [afternoonClassId],
      createdAt: DEMO_TIMESTAMP,
      updatedAt: DEMO_TIMESTAMP,
    },
    {
      id: "visitor-act-family",
      title: "My family",
      templateType: "quiz",
      librasVideoUrl: SAMPLE_LIBRAS_VIDEOS[3].url,
      jsonOptions: VISUAL_QUIZ_JSON.family,
      quizQuestions: familyQuiz ? stripQuizForStudent(familyQuiz) : undefined,
      classIds: [afternoonClassId],
      createdAt: DEMO_TIMESTAMP,
      updatedAt: DEMO_TIMESTAMP,
    },
  ];

  const gradedColors = colorsQuiz
    ? gradeQuizSubmission(colorsQuiz, { "cores-q1": "a", "cores-q2": "b", "cores-q3": "c" })
    : null;
  const gradedFamily = familyQuiz
    ? gradeQuizSubmission(familyQuiz, { "familia-q1": "a", "familia-q2": "b", "familia-q3": "c" })
    : null;

  const logs: DashboardPerformanceLog[] = [
    {
      id: "visitor-log-1",
      activityId: "visitor-act-colors",
      activityTitle: "Colors in Portuguese",
      classId: morningClassId,
      className: "Grade 3A — Morning",
      classAccessCode: "DEMO3A",
      studentName: "Ana",
      responseTimeSeconds: 95,
      correctAnswers: gradedColors?.answers.filter((a) => a.correct).length ?? 3,
      wrongAnswers: gradedColors?.answers.filter((a) => !a.correct).length ?? 0,
      answerDetails: gradedColors ?? null,
      createdAt: DEMO_TIMESTAMP,
    },
    {
      id: "visitor-log-2",
      activityId: "visitor-act-numbers",
      activityTitle: "Numbers 1 to 5",
      classId: afternoonClassId,
      className: "Grade 3B — Afternoon",
      classAccessCode: "DEMO3B",
      studentName: "Lucas",
      responseTimeSeconds: 54,
      correctAnswers: 5,
      wrongAnswers: 0,
      answerDetails: null,
      createdAt: DEMO_TIMESTAMP,
    },
    {
      id: "visitor-log-3",
      activityId: "visitor-act-family",
      activityTitle: "My family",
      classId: afternoonClassId,
      className: "Grade 3B — Afternoon",
      classAccessCode: "DEMO3B",
      studentName: "Marina",
      responseTimeSeconds: 88,
      correctAnswers: gradedFamily?.answers.filter((a) => a.correct).length ?? 3,
      wrongAnswers: gradedFamily?.answers.filter((a) => !a.correct).length ?? 0,
      answerDetails: gradedFamily ?? null,
      createdAt: DEMO_TIMESTAMP,
    },
  ];

  return { classes, activities, logs };
}
