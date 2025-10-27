import React from 'react';
import { Plus } from 'lucide-react';

const AddTask = ({ newTask, setNewTask, addTask, currentTheme }) => (
  <div className="add-task">
    <input
      type="text"
      value={newTask}
      onChange={(e) => setNewTask(e.target.value)}
      onKeyPress={(e) => e.key === 'Enter' && addTask()}
      placeholder="Ajouter une nouvelle tâche..."
      className={`task-input border-2 ${currentTheme.border}`}
    />
    <button
      onClick={addTask}
      className={`add-btn ${currentTheme.accent} ${currentTheme.hover}`}
    >
      <Plus size={20} />
      Ajouter
    </button>
  </div>
);

export default AddTask;
