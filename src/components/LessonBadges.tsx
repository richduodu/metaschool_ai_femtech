export function LessonBadges({ subject, grade }: { subject?: string; grade?: string }) {
  if (!subject && !grade) return null;
  return <div className="lesson-badges" aria-label="Lesson details">
    {subject && <span>{subject}</span>}{grade && <span>{grade}</span>}
  </div>;
}
