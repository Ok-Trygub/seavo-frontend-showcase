export type BlockProgressMode =
  | {
      variant: 'lessons';
    }
  | {
      variant: 'tests';
      passingScore: number;
    };
