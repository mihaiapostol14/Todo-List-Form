# Todo List Form

A simple, modern To-Do List application built with vanilla JavaScript, HTML, and CSS.

## Preview
![Todo List Form Preview](https://github.com/mihaiapostol14/Todo-List-Form/blob/765f59e00ab23181d68bab046e059bbcc954dd59/assets/preview.png)

## Purpose

This project is designed to provide a minimal yet fully functional To-Do List web application. It demonstrates best practices in structuring a basic web app, interactive UI, and browser data persistence using localStorage. It is suitable as a learning project for beginners or as a template for more complex productivity applications.

## Main Features

- **Add Tasks**: Users can add new tasks via a text input.
- **Task Filtering**: Switch between viewing All, Pending, or Completed tasks using tabbed navigation.
- **Mark as Done**: Mark tasks as completed by checking their checkbox.
- **Edit & Delete**: Each task can be edited or deleted via a contextual menu.
- **Clear All**: Remove all tasks with a single click.
- **Persistent Storage**: Tasks are saved in the browser's `localStorage` and persist across sessions.
- **Responsive Design**: Clean, responsive UI with modern styles using pure CSS.

## Key Technologies

- **HTML5**: Semantic structure for the app interface.
- **CSS3**: Custom styling for components, responsive layout, and UI effects.
- **JavaScript**: Handles task management, filtering, editing, and UI interactions.
- **localStorage**: Persists tasks in the browser.

## Application Structure

```
Todo-List-Form/
│
├── html/
│   └── index.html      # Main HTML file: loads CSS & JS, sets up UI
├── css/
│   └── style.css       # Styles for app layout, components, and responsiveness
├── js/
│   └── script.js       # Application logic: task CRUD, filtering, localStorage
└── (README.md)         # Project details and instructions
```

### Code Overview

- **index.html**: Contains the markup for the app, including the input, task list, and tab/filter controls. Also links to CSS and JS.
- **style.css**: Styles the to-do list with a modern, card-based look. Handles layout for different screen sizes.
- **script.js**: Manages all state and UI events:
  - Adds, edits, deletes, and toggles tasks.
  - Filters tasks by "All", "Pending", or "Completed".
  - Saves and loads tasks to/from localStorage.
  - Handles UI interactions like tab switching and contextual menus for each task.

## Usage

1. Clone the repository:
   ```bash
   git clone https://github.com/mihaiapostol14/Todo-List-Form.git
   cd Todo-List-Form
   ```
2. Open `html/index.html` in your browser.

No build step or dependencies required!

## License

No license specified. Contact the author for usage details.

## Author

- [mihaiapostol14](https://github.com/mihaiapostol14)