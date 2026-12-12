import { useEffect, useState } from 'react';
import { Header } from './components/Header.jsx';
import { BottomNav } from './components/BottomNav.jsx';
import { TodayView } from './components/TodayView.jsx';
import { MissedView } from './components/MissedView.jsx';
import { getLocalDateString } from './utils/date.js';
import { generateTaskId, loadTasks, saveTasks } from './utils/storage.js';

export function App() {
  const [todayDate, setTodayDate] = useState(() => getLocalDateString());
  const [selectedDate, setSelectedDate] = useState(() => getLocalDateString());
  const [activeTab, setActiveTab] = useState('today');
  const [tasks, setTasks] = useState(() => loadTasks());

  // Automatically update when the local calendar date changes (e.g. across midnight).
  useEffect(() => {
    function syncCurrentDate() {
      const current = getLocalDateString();
      setTodayDate((prevToday) => {
        if (current !== prevToday) {
          setSelectedDate((prevSelected) =>
            prevSelected === prevToday ? current : prevSelected
          );
          return current;
        }
        return prevToday;
      });
    }

    const intervalId = window.setInterval(syncCurrentDate, 30000);
    window.addEventListener('focus', syncCurrentDate);
    document.addEventListener('visibilitychange', syncCurrentDate);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', syncCurrentDate);
      document.removeEventListener('visibilitychange', syncCurrentDate);
    };
  }, []);

  function handleAddTask(name, date) {
    const newTask = {
      id: generateTaskId(),
      name,
      date,
      completed: false,
    };
    setTasks((prev) => {
      const next = [...prev, newTask];
      saveTasks(next);
      return next;
    });
  }

  function handleToggleTask(taskId) {
    setTasks((prev) => {
      const next = prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      );
      saveTasks(next);
      return next;
    });
  }

  return (
    <div className="app-shell">
      <Header />

      <main className="app-main">
        {activeTab === 'today' ? (
          <TodayView
            selectedDate={selectedDate}
            todayDate={todayDate}
            tasks={tasks}
            onSelectDate={setSelectedDate}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
          />
        ) : (
          <MissedView
            todayDate={todayDate}
            tasks={tasks}
            onToggleTask={handleToggleTask}
          />
        )}
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  );
}

export default App;
