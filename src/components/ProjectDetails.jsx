import TaskList from './TaskList';

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

function ProjectDetails({ project, onDelete, onAddTask, onDeleteTask }) {
  return (
    <div className="flex-1 p-12 overflow-y-auto">
      <div className="max-w-4xl">
        <header className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold text-stone-800 mb-2">
              {project.title}
            </h1>
            {project.dueDate && (
              <time className="text-stone-500" dateTime={project.dueDate}>
                {formatDate(project.dueDate)}
              </time>
            )}
          </div>
          <button
            onClick={onDelete}
            className="text-stone-500 hover:text-stone-700 text-sm transition-colors"
            aria-label="Delete project"
          >
            Delete
          </button>
        </header>

        {project.description && (
          <div className="mb-8">
            <p className="text-stone-700 whitespace-pre-line leading-relaxed">
              {project.description}
            </p>
          </div>
        )}

        <hr className="border-stone-300 mb-6" />

        <TaskList
          tasks={project.tasks}
          onAddTask={onAddTask}
          onDeleteTask={onDeleteTask}
        />
      </div>
    </div>
  );
}

export default ProjectDetails;
