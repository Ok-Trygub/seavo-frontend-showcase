import { useRouter } from 'next/navigation';

import type { CourseBlock } from '@/mockData/types/course';
export function useSelectedCourseBlock(blocks: CourseBlock[], requestedBlockId?: string) {
  const router = useRouter();
  const selectedBlock = blocks.find((block) => block.id === requestedBlockId) ?? blocks[0];
  function navigateToBlock(blockId: string) {
    if (blockId === selectedBlock?.id) return;
    const url = new URL(window.location.href);
    url.searchParams.set('block', blockId);
    url.searchParams.delete('lesson');
    if (url.hash.startsWith('#test-')) url.hash = '';
    router.push(url.pathname + url.search + url.hash, { scroll: false });
  }
  return { selectedBlock, navigateToBlock };
}
