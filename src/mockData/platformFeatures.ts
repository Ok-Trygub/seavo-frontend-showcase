interface PlatformFeatures {
  testsPath: string | null;
  videosPath: string | null;
  scenariosPath: string | null;
  flashcardsPath: string;
  answerExplanation: boolean;
}
export const platformFeatures: Readonly<PlatformFeatures> = {
  testsPath: null,
  videosPath: null,
  scenariosPath: null,
  flashcardsPath: 'flashcards',
  answerExplanation: false,
};
