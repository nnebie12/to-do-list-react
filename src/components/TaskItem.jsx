import React from 'react';
import { CheckCircle2, Circle, Trash2 } from 'lucide-react';

const TaskItem = ({ task, toggleTask, deleteTask }) => (
  <div className="task-item group">
    <button onClick={() => toggleTask(task.id)} className="toggle-btn">
      {task.done ? (
        <CheckCircle2 size={28} className="text-green-500" />
      ) : (
        <Circle size={28} className="text-gray-300 group-hover:text-gray-400" />
      )}
    </button>
    <span className={`task-text ${task.done ? 'line-through text-gray-400' : 'text-gray-800'}`}>
      {task.text}
    </span>
    <button onClick={() => deleteTask(task.id)} className="delete-btn">
      <Trash2 size={20} />
    </button>
  </div>
);

export default TaskItem;
