# JavaScript To-Do List

A browser-based to-do list for managing everyday tasks. The app saves task text and completion status in `localStorage` so you can pick up where you left off after reloading the page.

## Features

- Add, edit, and delete individual tasks.
- Mark tasks complete or reopen them using the checkboxes.
- See how many tasks are still pending.
- Remove all completed tasks with **Clear Completed**.
- Restore saved tasks when you reopen the app in the same browser and site.

## Technologies

- HTML5 for page structure and form controls.
- CSS3 for layout, styling, and small-screen support.
- Vanilla JavaScript for task interactions and the Web Storage API for persistence.

## Run locally

Clone the repository and open its directory.

```sh
git clone https://github.com/lucky-sharma-oz/to-do-list.git
cd to-do-list
```

If you have Python 3, start a local server. The app requires no build step or package installation.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser. Use the same address when returning to the app to access your saved tasks.
