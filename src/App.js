import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';
import { AnimatePresence } from 'framer-motion';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks([newTask, ...tasks]);
  };

  const updateTask = (id, newText) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="App">
      <header className="header">
        <h1>Task Manager</h1>
      </header>

      <TaskForm onAddTask={addTask} />

      <div className="task-list">
        <AnimatePresence>
          {tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onUpdateTask={updateTask}
              onDeleteTask={deleteTask}
              onToggleComplete={toggleComplete}
            />
          ))}
        </AnimatePresence>
        
        {tasks.length === 0 && (
          <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '2rem' }}>
            No tasks yet. Add one to get started!
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
