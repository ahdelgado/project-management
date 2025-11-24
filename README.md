# Project Management App

A modern, full-featured project management web application built with React. This application demonstrates advanced React concepts including component composition, state management, refs for DOM manipulation, and React Portals for modal rendering.

![React](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-4.4.5-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.3-38B2AC?logo=tailwind-css)

## Features

- ✅ **Project Management**: Create, edit, and delete projects
- ✅ **Task Management**: Add and remove tasks for each project
- ✅ **Interactive Calendar**: Date picker for setting project due dates
- ✅ **Modern UI**: Clean, responsive design with Tailwind CSS
- ✅ **Component-Based Architecture**: Reusable, well-structured components
- ✅ **State Management**: Efficient state handling with React hooks
- ✅ **React Portals**: Modal dialogs rendered outside the component tree
- ✅ **DOM Refs**: Direct DOM access for enhanced user interactions

## Technologies Used

- **React 19.0.0** - UI library
- **Vite 4.4.5** - Build tool and development server
- **Tailwind CSS 3.3.3** - Utility-first CSS framework
- **react-datepicker 8.9.0** - Calendar date picker component
- **ESLint** - Code linting and quality assurance

## Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd project-management
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
project-management/
├── public/
│   └── logo.png
├── src/
│   ├── assets/
│   │   └── no-projects.png
│   ├── components/
│   │   ├── Modal.jsx          # Project form modal (uses React Portals)
│   │   ├── ProjectDetails.jsx # Project information display
│   │   ├── Sidebar.jsx       # Project navigation sidebar
│   │   └── TaskList.jsx      # Task management component
│   ├── App.jsx               # Main application component
│   ├── main.jsx              # Application entry point
│   └── index.css             # Global styles and Tailwind imports
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Usage

### Creating a Project

1. Click the **"+ Add Project"** button in the sidebar
2. Fill in the project details:
   - **Title**: Project name (required)
   - **Description**: Project description (optional)
   - **Due Date**: Select a date using the calendar picker (optional)
3. Click **"Save"** to create the project

### Managing Projects

- **Select a project**: Click on any project in the sidebar to view its details
- **Delete a project**: Click the **"Delete"** button in the project details view
- **Edit a project**: Click the **"Edit"** button (if implemented) or delete and recreate

### Managing Tasks

1. Select a project from the sidebar
2. Enter a task in the input field
3. Click **"Add Task"** or press Enter
4. Remove tasks by clicking the **"Clear"** button next to each task

## Advanced Concepts Demonstrated

### 1. Component Architecture
The application is built with a modular component structure:
- **Sidebar**: Handles project navigation
- **ProjectDetails**: Displays project information
- **TaskList**: Manages task creation and deletion
- **Modal**: Reusable form component for project creation/editing

### 2. State Management
- Uses React's `useState` hook for managing application state
- State is lifted to the App component for centralized management
- Efficient state updates with immutable patterns

### 3. React Refs
- **Input Focus Management**: Auto-focus on title input when modal opens
- **Date Picker Integration**: Direct DOM access for calendar functionality
- **Task Input Focus**: Maintains focus after adding tasks

### 4. React Portals
- Modal component uses `createPortal` to render outside the main component tree
- Ensures proper z-index stacking and overlay behavior
- Portal target: `#modal-root` in `index.html`

### 5. Styling with Tailwind CSS
- Utility-first CSS approach
- Responsive design patterns
- Custom date picker styling
- Consistent color scheme and spacing

## Browser Support

This application supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Code Style
- ESLint is configured for code quality
- Follow React best practices and hooks rules
- Use functional components with hooks

### Customization

#### Styling
Modify `tailwind.config.js` to customize the design system, or edit component classes directly.

#### Date Format
The date format (DD.MM.YYYY) can be changed in `src/components/Modal.jsx`:
```jsx
dateFormat="dd.MM.yyyy"
```

## License

This project is open source and available for educational purposes.

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

---

**Built with ❤️ using React and modern web technologies**

