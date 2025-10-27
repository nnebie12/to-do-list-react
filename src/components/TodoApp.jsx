import React, { useState, useEffect } from 'react';
import '../styles/TodoApp.css';
import ThemeSelector from './ThemeSelector';
import AddTask from './AddTask';
import FilterBar from './FilterBar';
import TaskList from './TaskList';

const TodoApp = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');
  const [theme, setTheme] = useState('mission');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('dailyTasks') || '[]');
    setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem('dailyTasks', JSON.stringify(tasks));
  }, [tasks]);

  const themes = {
    mission: {
      name: '🎯 Planificateur de mission',
      bg: 'from-blue-50 to-indigo-50',
      accent: 'bg-blue-600',
      hover: 'hover:bg-blue-700',
      border: 'border-blue-200',
    },
    routine: {
      name: '☀️ Routine du matin',
      bg: 'from-orange-50 to-amber-50',
      accent: 'bg-orange-600',
      hover: 'hover:bg-orange-700',
      border: 'border-orange-200',
    },
    checklist: {
      name: '✅ Check-list de révision',
      bg: 'from-green-50 to-emerald-50',
      accent: 'bg-green-600',
      hover: 'hover:bg-green-700',
      border: 'border-green-200',
    },
  };

  const currentTheme = themes[theme];

  const addTask = () => {
    if (newTask.trim()) {
      const task = {
        id: Date.now(),
        text: newTask,
        done: false,
        createdAt: new Date().toISOString(),
      };
      setTasks([...tasks, task]);
      setNewTask('');
    }
  };

  const toggleTask = (id) =>
    setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));

  const deleteTask = (id) => setTasks(tasks.filter((task) => task.id !== id));

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') return task.done;
    if (filter === 'todo') return !task.done;
    return true;
  });

  const remainingCount = tasks.filter((t) => !t.done).length;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${currentTheme.bg} p-4 sm:p-8 transition-all`}>
      <div className="max-w-3xl mx-auto todo-container">
        <div className="todo-header">
          <h1>📝 Ma journée productive</h1>
          <ThemeSelector
            theme={theme}
            setTheme={setTheme}
            themes={themes}
            currentTheme={currentTheme}
          />
          <AddTask
            newTask={newTask}
            setNewTask={setNewTask}
            addTask={addTask}
            currentTheme={currentTheme}
          />
        </div>

        <FilterBar
          filter={filter}
          setFilter={setFilter}
          tasks={tasks}
          remainingCount={remainingCount}
          currentTheme={currentTheme}
        />

        <TaskList tasks={filteredTasks} toggleTask={toggleTask} deleteTask={deleteTask} />

        <div className="text-center text-gray-500 text-sm mt-6 fade-in">
          💾 Vos tâches sont enregistrées automatiquement
        </div>
      </div>
    </div>
  );
};

export default TodoApp;
