import { createPortal } from 'react-dom';
import { useState, useEffect, useRef } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

function Modal({ project, onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  
  const titleInputRef = useRef(null);
  const datePickerRef = useRef(null);

  useEffect(() => {
    if (project) {
      setTitle(project.title);
      setDescription(project.description);
      setSelectedDate(project.dueDate ? new Date(project.dueDate) : null);
    } else {
      setTitle('');
      setDescription('');
      setSelectedDate(null);
    }
    titleInputRef.current?.focus();
  }, [project]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      title: title.trim(),
      description: description.trim(),
      dueDate: selectedDate ? selectedDate.toISOString().split('T')[0] : ''
    });
  };

  const inputClasses = "w-full px-4 py-2 bg-stone-100 border-b-2 border-stone-800 focus:outline-none focus:border-stone-600";

  return createPortal(
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onCancel}
    >
      <div 
        className="bg-white rounded-lg p-8 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end gap-4 mb-6">
          <button
            type="button"
            onClick={onCancel}
            className="text-stone-800 hover:text-stone-600 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="bg-stone-800 text-white px-6 py-2 rounded-md hover:bg-stone-700 transition-colors"
          >
            Save
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="project-title" className="block text-stone-800 font-bold mb-2">
              TITLE
            </label>
            <input
              id="project-title"
              ref={titleInputRef}
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputClasses}
              required
            />
          </div>

          <div>
            <label htmlFor="project-description" className="block text-stone-800 font-bold mb-2">
              DESCRIPTION
            </label>
            <textarea
              id="project-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className={`${inputClasses} resize-none`}
            />
          </div>

          <div>
            <label htmlFor="project-due-date" className="block text-stone-800 font-bold mb-2">
              DUE DATE
            </label>
            <div className="relative">
              <DatePicker
                id="project-due-date"
                ref={datePickerRef}
                selected={selectedDate}
                onChange={setSelectedDate}
                dateFormat="dd.MM.yyyy"
                placeholderText="dd.mm.yyyy"
                className={`${inputClasses} pr-10`}
                calendarClassName="react-datepicker-custom"
                showPopperArrow={false}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-stone-800"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>,
    document.getElementById('modal-root')
  );
}

export default Modal;
