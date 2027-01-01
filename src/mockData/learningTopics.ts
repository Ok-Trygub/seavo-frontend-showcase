export const learningTopics = ['cargo', 'stability', 'crew', 'navigation'] as const;
export type LearningTopic = (typeof learningTopics)[number];
export type LearningTopicFilter = LearningTopic | 'all';
