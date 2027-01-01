'use client';
import { useLearningSession } from '@/providers/learning-session-provider';
export type MaterialType = 'lesson' | 'video';
function getArchiveMaterialKey(type: MaterialType, courseId: string, lessonId: string) {
  return `${type}:${courseId}:${lessonId}`;
}
export function useMaterialArchive(type: MaterialType, courseId: string, lessonId: string) {
  const key = getArchiveMaterialKey(type, courseId, lessonId);
  const { archiveKeys, toggleMaterialInArchive } = useLearningSession();
  return { isArchived: archiveKeys.has(key), toggleArchive: () => toggleMaterialInArchive(key) };
}
export function useArchivedMaterials<
  T extends {
    id: string;
  },
>(type: MaterialType, courseId: string, materials: readonly T[]) {
  const { archiveKeys } = useLearningSession();
  return materials.filter((material) =>
    archiveKeys.has(getArchiveMaterialKey(type, courseId, material.id)),
  );
}
