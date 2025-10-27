import React from 'react';
import { Filter } from 'lucide-react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, toggleTask, deleteTask }) => (
  <div className="task-list">
    {tasks.length === 0 ? (
      <div className="empty-state">
        <Filter size={48} className="mx-auto mb-4 opacity-50" />
        <p className="text-lg text-gray-400">Aucune tâche à afficher</p>
      </div>
    ) : (
      tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      ))
    )}
  </div>
);

export default TaskList;
