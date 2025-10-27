import { useState, useEffect, useMemo } from 'react';

export const useTodo = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');
  const [theme, setTheme] = useState('mission');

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

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('dailyTasks') || '[]');
    setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem('dailyTasks', JSON.stringify(tasks));
  }, [tasks]);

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

  const toggleTask = (id) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filter === 'done') return task.done;
      if (filter === 'todo') return !task.done;
      return true;
    });
  }, [tasks, filter]);

  const remainingCount = useMemo(() => tasks.filter((t) => !t.done).length, [tasks]);

  const currentTheme = themes[theme];

  return {
    tasks,
    newTask,
    setNewTask,
    filter,
    setFilter,
    theme,
    setTheme,
    addTask,
    toggleTask,
    deleteTask,
    filteredTasks,
    remainingCount,
    currentTheme,
    allThemes: themes,
  };
};
