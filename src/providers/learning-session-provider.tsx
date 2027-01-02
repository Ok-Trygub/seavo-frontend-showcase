'use client';
import { createContext, type FC, type ReactNode, useContext, useState } from 'react';

import {
  initialArchiveKeys,
  initialCompletedScenarioIds,
  initialStudyPlan,
} from '@/mockData/learningSession';
function useLearningSessionState() {
  const [plan, setPlan] = useState(initialStudyPlan);
  const [archiveKeys, setArchiveKeys] = useState(() => new Set(initialArchiveKeys));
  const [completedScenarioIds, setCompletedScenarioIds] = useState(
    () => new Set<string>(initialCompletedScenarioIds),
  );
  function toggleMaterialInArchive(key: string) {
    setArchiveKeys((keys) => {
      const updatedKeys = new Set(keys);
      if (updatedKeys.has(key)) updatedKeys.delete(key);
      else updatedKeys.add(key);
      return updatedKeys;
    });
  }
  function completeScenario(id: string) {
    setCompletedScenarioIds((ids) => new Set(ids).add(id));
  }
  return {
    plan,
    setPlan,
    archiveKeys,
    toggleMaterialInArchive,
    completedScenarioIds,
    completeScenario,
  };
}
interface LearningSessionProviderProps {
  children: ReactNode;
}
const LearningSessionContext = createContext<ReturnType<typeof useLearningSessionState> | null>(
  null,
);
const LearningSessionProvider: FC<LearningSessionProviderProps> = ({ children }) => {
  const session = useLearningSessionState();
  return (
    <LearningSessionContext.Provider value={session}>{children}</LearningSessionContext.Provider>
  );
};
export function useLearningSession() {
  const session = useContext(LearningSessionContext);
  if (!session) throw new Error('LearningSessionProvider is required');
  return session;
}
export default LearningSessionProvider;
