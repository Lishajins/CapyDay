import { formatShortDate } from '../utils/date.js';
import { CapyAllCaughtUp } from './CapyIllustrations.jsx';

export function MissedView({ todayDate, tasks, onToggleTask }) {
  const missedTasks = tasks
    .filter((task) => !task.completed && task.date < todayDate)
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));

  return (
    <section className="view-section" aria-label="Missed tasks">
      <div className="missed-header">
        <h1 className="view-title">Missed</h1>
      </div>

      {missedTasks.length === 0 ? (
        <div className="empty-state">
          <CapyAllCaughtUp />
          <p className="empty-message">All caught up! You&apos;re doing great.</p>
        </div>
      ) : (
        <ul className="task-list">
          {missedTasks.map((task) => (
            <li key={task.id}>
              <label className="task-card task-card--missed">
                <input
                  type="checkbox"
                  className="task-checkbox"
                  checked={false}
                  onChange={() => onToggleTask(task.id)}
                />
                <span className="task-circle" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 8.5l3 3 6-6.5" />
                  </svg>
                </span>
                <span className="task-name">{task.name}</span>
                <span className="missed-date" title={task.date}>
                  {formatShortDate(task.date, todayDate)}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
