import { FC } from 'react';
import type { IconBaseProps, IconType } from 'react-icons';
import type { GradientVariant } from '@/mockData/types/course';
type IconBadgeProps = IconBaseProps & {
  icon: IconType;
  gradient?: GradientVariant;
};
const IconBadge: FC<IconBadgeProps> = ({ icon: Icon, gradient = 'brand', ...iconProps }) => {
  return (
    <span
      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-on-gradient ${gradient === 'brand' ? 'brand-gradient-diagonal' : 'teal-gradient-diagonal'}`}
      aria-hidden="true"
    >
      <Icon {...iconProps} />
    </span>
  );
};
export default IconBadge;
