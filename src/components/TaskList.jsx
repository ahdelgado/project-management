import { useState, useRef } from 'react';

function TaskList({ tasks = [], onAddTask, onDeleteTask }) {
  const [taskInput, setTaskInput] = useState('');
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTask = taskInput.trim();
    
    if (trimmedTask) {
      onAddTask(trimmedTask);
      setTaskInput('');
      inputRef.current?.focus();
    }
  };

  return (
    <section>
      <h2 className="text-2xl font-bold text-stone-800 mb-4">Tasks</h2>
      
      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input
          ref={inputRef}
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="Enter task..."
          className="flex-1 px-4 py-2 border-b-2 border-stone-300 bg-stone-100 focus:outline-none focus:border-stone-600"
          aria-label="New task"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-stone-800 text-white rounded-md hover:bg-stone-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!taskInput.trim()}
        >
          Add Task
        </button>
      </form>

      {tasks.length === 0 ? (
        <p className="text-stone-500 italic">
          This project does not have any tasks yet.
        </p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between bg-white p-4 rounded-md border border-stone-200"
            >
              <span className="text-stone-700">{task.text}</span>
              <button
                onClick={() => onDeleteTask(task.id)}
                className="text-stone-500 hover:text-stone-700 text-sm px-3 py-1 border border-stone-300 rounded hover:bg-stone-50 transition-colors"
                aria-label={`Delete task: ${task.text}`}
              >
                Clear
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default TaskList;
