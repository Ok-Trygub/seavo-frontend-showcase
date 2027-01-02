import type { FC } from 'react';

import { learningTopicIcons } from '@/features/learning/learningTopicIcons';
import { type LearningTopicFilter, learningTopics } from '@/mockData/learningTopics';
import { useLocale } from '@/providers/locale-provider';
interface TopicFiltersProps {
  selectedTopic: LearningTopicFilter;
  onSelect: (topic: LearningTopicFilter) => void;
  allLabel: string;
}
const topics = ['all', ...learningTopics] as const;
const TopicFilters: FC<TopicFiltersProps> = ({ selectedTopic, onSelect, allLabel }) => {
  const { translate } = useLocale();
  return (
    <div className="topic-filters flex gap-1 overflow-x-auto overscroll-x-contain py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {topics.map((topic) => {
        const badge = topic === 'all' ? null : learningTopicIcons[topic];
        const isSelected = topic === selectedTopic;
        return (
          <button
            type="button"
            key={topic}
            aria-pressed={isSelected}
            onClick={(event) => {
              onSelect(topic);
              event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
            }}
            className={`group inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[10px] border border-transparent px-2 py-2 text-xs font-bold whitespace-nowrap uppercase transition-colors focus-visible:outline-offset-[-2px] sm:px-3.5 sm:text-[13px] relative isolate before:absolute before:inset-0.5 before:-z-10 before:rounded-lg before:transition-colors ${isSelected ? 'before:sidebar-active-rim' : 'hover:before:bg-hover hover:text-accent'}`}
          >
            {badge && (
              <badge.icon
                data-tone={badge.tone}
                aria-hidden
                size={20}
                className={`${badge.color} transition-[filter] ${isSelected ? '' : 'saturate-75 group-hover:saturate-100 group-focus-visible:saturate-100'}`}
              />
            )}
            {topic === 'all' ? allLabel : translate(`topics.${topic}`)}
          </button>
        );
      })}
    </div>
  );
};
export default TopicFilters;
