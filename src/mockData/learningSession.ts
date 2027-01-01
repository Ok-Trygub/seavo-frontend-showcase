export interface StudyPlan {
  minutesPerDay: number;
  daysPerWeek: number;
  targetDate: string;
}
export const initialStudyPlan: StudyPlan = { minutesPerDay: 15, daysPerWeek: 3, targetDate: '' };
export const initialArchiveKeys: string[] = ['lesson:maritime-fundamentals:ship-measurements'];
export const videoDurations = new Map<string, string>();
export const initialCompletedScenarioIds: string[] = [];
