export const GRADE_LEVELS = ['Basic 6', 'JHS 1', 'JHS 2', 'JHS 3', 'SHS 1', 'SHS 2', 'SHS 3'] as const;
export type GradeLevel = (typeof GRADE_LEVELS)[number];
export const SUBJECTS = ['Science', 'Health', 'Biology'] as const;
export type LessonSubject = (typeof SUBJECTS)[number];
export function isGradeLevel(value: unknown): value is GradeLevel {
  return typeof value === 'string' && (GRADE_LEVELS as readonly string[]).includes(value);
}
export function isLessonSubject(value: unknown): value is LessonSubject {
  return typeof value === 'string' && (SUBJECTS as readonly string[]).includes(value);
}
export function lessonAudience(grade: GradeLevel, subject: LessonSubject): string {
  return `Create an educational ${subject} lesson podcast for ${grade} learners. Explain unfamiliar terms, use age-appropriate language and familiar examples, and finish with a short recap and two review questions. Keep health content factual and educational, without personal diagnosis or treatment advice.`;
}
