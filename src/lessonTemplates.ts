import type { GradeLevel, LessonSubject } from './lessonConfig';
export interface LessonTemplate { title: string; desc: string; prompt: string; duration: string; grade: GradeLevel; }
export const LESSON_TEMPLATES: Record<LessonSubject, LessonTemplate[]> = {
  Science: [
    { title: 'Solids, liquids and gases', desc: 'Explore states of matter with everyday examples.', prompt: 'Explain solids, liquids and gases using familiar examples and a short review quiz.', duration: '3', grade: 'JHS 2' },
    { title: 'The water cycle', desc: 'Follow water from clouds to rivers and back.', prompt: 'Teach evaporation, condensation and rainfall through the journey of a drop of water.', duration: '3', grade: 'Basic 6' },
  ],
  Health: [
    { title: 'Understanding menstruation', desc: 'A clear, respectful introduction to menstrual health.', prompt: 'Teach menstrual health and hygiene, explain normal body changes, and correct common myths with respectful, age-appropriate language.', duration: '5', grade: 'Basic 6' },
    { title: 'Building a balanced diet', desc: 'Learn about food groups through familiar meals.', prompt: 'Explain balanced diets and food groups using Ghanaian meals, with two questions to check understanding.', duration: '3', grade: 'JHS 1' },
  ],
  Biology: [
    { title: 'Plant and animal cells', desc: 'Compare cells and what their different parts do.', prompt: 'Compare plant and animal cells, explain the functions of their main structures, and include a short recap.', duration: '5', grade: 'JHS 2' },
    { title: 'How photosynthesis works', desc: 'Understand how plants make their own food.', prompt: 'Explain photosynthesis, the role of sunlight and chlorophyll, and why plants matter in food chains.', duration: '5', grade: 'SHS 1' },
  ],
};
