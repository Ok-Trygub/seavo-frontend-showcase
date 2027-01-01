import { type FC, Fragment } from 'react';
interface FormattedLessonTextProps {
  text: string;
}
const FormattedLessonText: FC<FormattedLessonTextProps> = ({ text }) => (
  <>
    {text.split(/\*\*(.+?)\*\*/g).map((termSegment, termIndex) =>
      termIndex % 2 === 1 ? (
        <strong key={termIndex} className="font-semibold text-(--lesson-section-heading)">
          {termSegment}
        </strong>
      ) : (
        <Fragment key={termIndex}>
          {termSegment.split(/##(.+?)##/g).map((valueSegment, valueIndex) =>
            valueIndex % 2 === 1 ? (
              <strong key={valueIndex} className="font-semibold text-(--lesson-value)">
                {valueSegment}
              </strong>
            ) : (
              valueSegment
            ),
          )}
        </Fragment>
      ),
    )}
  </>
);
export default FormattedLessonText;
