import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TaskItem = ({ task, onUpdateTask, onDeleteTask, onToggleComplete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.text);

  const handleSave = () => {
    if (editedText.trim()) {
      onUpdateTask(task.id, editedText);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditedText(task.text);
    setIsEditing(false);
  };

  return (
    <motion.div 
      className={`task-item ${task.completed ? 'completed' : ''}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      layout
    >
      <div className="task-content">
        {isEditing ? (
          <input
            type="text"
            className="task-input"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            autoFocus
          />
        ) : (
          <span className={`task-text ${task.completed ? 'completed' : ''}`}>
            {task.text}
          </span>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="action-btn btn-save" onClick={handleSave}>
              Save
            </button>
            <button className="action-btn btn-delete" onClick={handleCancel}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button 
              className={`action-btn btn-complete ${task.completed ? 'active' : ''}`}
              onClick={() => onToggleComplete(task.id)}
            >
              <Check size={18} />
            </button>
            <button className="action-btn btn-edit" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="action-btn btn-delete" onClick={() => onDeleteTask(task.id)}>
              Delete
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default TaskItem;
