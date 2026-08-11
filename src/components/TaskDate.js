import React from 'react';
import moment from 'moment';
import { FaSpaceShuttle, FaSun, FaRegPaperPlane } from 'react-icons/fa';
import PropTypes from 'prop-types';

const DateButton = ({ icon: Icon, label, daysOffset, setShowTaskDate, setTaskDate, testId, ariaLabel }) => {
  const handleDateSelect = () => {
    setShowTaskDate(false);
    const date = daysOffset === 0 ? moment() : moment().add(daysOffset, daysOffset === 1 ? 'day' : 'days');
    setTaskDate(date.format('DD/MM/YYYY'));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleDateSelect();
    }
  };

  return (
    <li>
      <div
        onClick={handleDateSelect}
        onKeyDown={handleKeyDown}
        data-testid={testId}
        role="button"
        tabIndex={0}
        aria-label={ariaLabel}
      >
        <span>
          <Icon />
        </span>
        <span>{label}</span>
      </div>
    </li>
  );
};

DateButton.propTypes = {
  icon: PropTypes.elementType.isRequired,
  label: PropTypes.string.isRequired,
  daysOffset: PropTypes.number.isRequired,
  setShowTaskDate: PropTypes.func.isRequired,
  setTaskDate: PropTypes.func.isRequired,
  testId: PropTypes.string.isRequired,
  ariaLabel: PropTypes.string.isRequired,
};

export const TaskDate = ({ setTaskDate, showTaskDate, setShowTaskDate }) => {
  const dateButtons = [
    {
      icon: FaSpaceShuttle,
      label: 'Today',
      daysOffset: 0,
      testId: 'task-date-today',
      ariaLabel: 'Select today as the task date',
    },
    {
      icon: FaSun,
      label: 'Tomorrow',
      daysOffset: 1,
      testId: 'task-date-tomorrow',
      ariaLabel: 'Select tomorrow as the task date',
    },
    {
      icon: FaRegPaperPlane,
      label: 'Next week',
      daysOffset: 7,
      testId: 'task-date-next-week',
      ariaLabel: 'Select next week as the task date',
    },
  ];

  return showTaskDate && (
    <div className="task-date" data-testid="task-date-overlay">
      <ul className="task-date__list">
        {dateButtons.map((button) => (
          <DateButton
            key={button.testId}
            icon={button.icon}
            label={button.label}
            daysOffset={button.daysOffset}
            setShowTaskDate={setShowTaskDate}
            setTaskDate={setTaskDate}
            testId={button.testId}
            ariaLabel={button.ariaLabel}
          />
        ))}
      </ul>
    </div>
  );
};

TaskDate.propTypes = {
  setTaskDate: PropTypes.func.isRequired,
  showTaskDate: PropTypes.bool.isRequired,
  setShowTaskDate: PropTypes.func.isRequired,
};
