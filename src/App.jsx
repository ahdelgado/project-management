import { useState } from 'react';
import Sidebar from './components/Sidebar';
import ProjectDetails from './components/ProjectDetails';
import Modal from './components/Modal';

function App() {
  const [projects, setProjects] = useState([]);

  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  const handleSelectProject = (projectId) => {
    setSelectedProjectId(projectId);
  };

  const handleAddProject = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleEditProject = () => {
    setEditingProject(selectedProject);
    setIsModalOpen(true);
  };

  const handleSaveProject = (projectData) => {
    if (editingProject) {
      // Update existing project
      setProjects(projects.map(p => 
        p.id === editingProject.id 
          ? { ...p, ...projectData }
          : p
      ));
    } else {
      // Add new project
      const newProject = {
        id: Date.now().toString(),
        ...projectData,
        tasks: []
      };
      setProjects([...projects, newProject]);
      setSelectedProjectId(newProject.id);
    }
    setIsModalOpen(false);
    setEditingProject(null);
  };

  const handleDeleteProject = () => {
    const remainingProjects = projects.filter(p => p.id !== selectedProjectId);
    setProjects(remainingProjects);
    setSelectedProjectId(remainingProjects.length > 0 ? remainingProjects[0].id : null);
  };

  const handleAddTask = (taskText) => {
    if (!taskText.trim()) return;
    
    const newTask = {
      id: Date.now().toString(),
      text: taskText
    };

    setProjects(projects.map(p => 
      p.id === selectedProjectId
        ? { ...p, tasks: [...p.tasks, newTask] }
        : p
    ));
  };

  const handleDeleteTask = (taskId) => {
    setProjects(projects.map(p => 
      p.id === selectedProjectId
        ? { ...p, tasks: p.tasks.filter(t => t.id !== taskId) }
        : p
    ));
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProject(null);
  };

  return (
    <div className="flex h-screen bg-stone-50">
      <Sidebar
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelectProject={handleSelectProject}
        onAddProject={handleAddProject}
      />
      {selectedProject ? (
        <ProjectDetails
          project={selectedProject}
          onEdit={handleEditProject}
          onDelete={handleDeleteProject}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
        />
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-stone-500 text-lg mb-2">
              {projects.length === 0 
                ? 'No projects yet. Create your first project to get started!' 
                : 'No project selected'}
            </p>
            {projects.length === 0 && (
              <button
                onClick={handleAddProject}
                className="mt-4 bg-stone-800 text-white px-6 py-2 rounded-md hover:bg-stone-700 transition-colors"
              >
                + Add Project
              </button>
            )}
          </div>
        </div>
      )}
      {isModalOpen && (
        <Modal
          project={editingProject}
          onSave={handleSaveProject}
          onCancel={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
