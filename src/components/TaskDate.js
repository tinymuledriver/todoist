import React from 'react';
import moment from 'moment';
import { FaSpaceShuttle, FaSun, FaRegPaperPlane } from 'react-icons/fa';
import PropTypes from 'prop-types';

const DateButton = ({
  icon,
  label,
  date,
  testId,
  ariaLabel,
  setTaskDate,
  setShowTaskDate,
}) => {
  const select = () => {
    setShowTaskDate(false);
    setTaskDate(date);
  };

  return (
    <li>
      <div
        onClick={select}
        onKeyDown={(e) => {
          if (e.key === 'Enter') select();
        }}
        data-testid={testId}
        tabIndex={0}
        aria-label={ariaLabel}
        role="button"
      >
        <span>{icon}</span>
        <span>{label}</span>
      </div>
    </li>
  );
};

DateButton.propTypes = {
  icon: PropTypes.element.isRequired,
  label: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  testId: PropTypes.string.isRequired,
  ariaLabel: PropTypes.string.isRequired,
  setTaskDate: PropTypes.func.isRequired,
  setShowTaskDate: PropTypes.func.isRequired,
};

export const TaskDate = ({ setTaskDate, showTaskDate, setShowTaskDate }) =>
  showTaskDate && (
    <div className="task-date" data-testid="task-date-overlay">
      <ul className="task-date__list">
        <DateButton
          icon={<FaSpaceShuttle />}
          label="Today"
          date={moment().format('DD/MM/YYYY')}
          testId="task-date-today"
          ariaLabel="Select today as the task date"
          setTaskDate={setTaskDate}
          setShowTaskDate={setShowTaskDate}
        />
        <DateButton
          icon={<FaSun />}
          label="Tomorrow"
          date={moment().add(1, 'day').format('DD/MM/YYYY')}
          testId="task-date-tomorrow"
          ariaLabel="Select tomorrow as the task date"
          setTaskDate={setTaskDate}
          setShowTaskDate={setShowTaskDate}
        />
        <DateButton
          icon={<FaRegPaperPlane />}
          label="Next week"
          date={moment().add(7, 'days').format('DD/MM/YYYY')}
          testId="task-date-next-week"
          ariaLabel="Select next week as the task date"
          setTaskDate={setTaskDate}
          setShowTaskDate={setShowTaskDate}
        />
      </ul>
    </div>
  );

TaskDate.propTypes = {
  setTaskDate: PropTypes.func.isRequired,
  showTaskDate: PropTypes.bool.isRequired,
  setShowTaskDate: PropTypes.func.isRequired,
};
