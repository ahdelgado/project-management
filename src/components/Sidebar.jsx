function Sidebar({ projects, selectedProjectId, onSelectProject, onAddProject }) {
    return (
      <aside className="w-80 bg-stone-800 rounded-tl-3xl p-8 flex flex-col">
        <h2 className="text-white font-bold text-2xl uppercase mb-6">
          Your Projects
        </h2>
        
        <button
          onClick={onAddProject}
          className="bg-stone-700 border border-stone-600 text-white px-4 py-2 rounded-md mb-6 hover:bg-stone-600 transition-colors"
        >
          + Add Project
        </button>
  
        <nav className="flex flex-col gap-2 flex-1 overflow-y-auto" aria-label="Projects">
          {projects.length === 0 ? (
            <p className="text-stone-400 text-sm italic text-center mt-4">
              No projects yet
            </p>
          ) : (
            projects.map((project) => {
              const isSelected = selectedProjectId === project.id;
              return (
                <button
                  key={project.id}
                  onClick={() => onSelectProject(project.id)}
                  className={`text-left px-4 py-3 rounded-md transition-colors ${
                    isSelected
                      ? 'bg-stone-600 text-white'
                      : 'text-stone-300 hover:bg-stone-700 hover:text-white'
                  }`}
                  aria-current={isSelected ? 'page' : undefined}
                >
                  {project.title}
                </button>
              );
            })
          )}
        </nav>
      </aside>
    );
  }
  
  export default Sidebar;
  