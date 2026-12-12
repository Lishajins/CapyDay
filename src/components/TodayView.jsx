import { useState } from 'react';
import {
  formatDisplayDate,
  getGreeting,
  isValidDateString,
  shiftDateString,
} from '../utils/date.js';
import { CapyCozyEmpty } from './CapyIllustrations.jsx';

export function TodayView({
  selectedDate,
  todayDate,
  tasks,
  onSelectDate,
  onAddTask,
  onToggleTask,
}) {
  const [draft, setDraft] = useState('');

  const tasksForDate = tasks.filter((task) => task.date === selectedDate);
  const greeting = getGreeting();

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) {
      return;
    }
    onAddTask(trimmed, selectedDate);
    setDraft('');
  }

  function handleDateInputChange(event) {
    const next = event.target.value;
    if (isValidDateString(next)) {
      onSelectDate(next);
    }
  }

  return (
    <section className="view-section" aria-label="Today checklist">
      <div className="greeting-block">
        <h1 className="greeting-text">{greeting}!</h1>
        <div className="date-bar">
          <button
            type="button"
            className="date-step-btn"
            onClick={() => onSelectDate(shiftDateString(selectedDate, -1))}
            aria-label="Previous day"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="date-picker-pill">
            <svg
              className="date-calendar-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="17" rx="3" />
              <path d="M8 2v4M16 2v4M3 10h18" />
            </svg>
            <span className="date-display-label">
              {formatDisplayDate(selectedDate, todayDate)}
            </span>
            <input
              type="date"
              className="date-native-input"
              value={selectedDate}
              onChange={handleDateInputChange}
              aria-label="Select date"
            />
          </div>

          <button
            type="button"
            className="date-step-btn"
            onClick={() => onSelectDate(shiftDateString(selectedDate, 1))}
            aria-label="Next day"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="task-input"
          placeholder="Add a task..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label="Task name"
          maxLength={200}
        />
        <button type="submit" className="add-btn">
          Add
        </button>
      </form>

      {tasksForDate.length === 0 ? (
        <div className="empty-state">
          <CapyCozyEmpty />
          <p className="empty-message">A quiet day so far. Add a task above.</p>
        </div>
      ) : (
        <ul className="task-list">
          {tasksForDate.map((task) => (
            <li key={task.id}>
              <label className={`task-card ${task.completed ? 'is-completed' : ''}`}>
                <input
                  type="checkbox"
                  className="task-checkbox"
                  checked={task.completed}
                  onChange={() => onToggleTask(task.id)}
                />
                <span className="task-circle" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 8.5l3 3 6-6.5" />
                  </svg>
                </span>
                <span className="task-name">{task.name}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
