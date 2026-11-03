# TaskFlow — Task Management Application

A full-stack task management application built with **Django REST Framework** and **React**. Supports creating, viewing, updating, deleting, searching, and filtering tasks through a REST API.

## Tech Stack

- **Frontend:** React 18, Axios, CSS
- **Backend:** Python, Django, Django REST Framework
- **Database:** SQLite
- **API:** RESTful API

## Features

- Create, edit, and delete tasks.
- Assign task priorities (Low, Medium, High).
- Track task status (To Do, In Progress, Done).
- Set optional due dates.
- Search tasks by title and description.
- Filter by status and priority.
- View task statistics and completion counts.
- Responsive dashboard with task cards and modal forms.

## Project Structure

```text
CRUD/
├── backend/
│   ├── config/          # Django project configuration
│   ├── tasks/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   └── manage.py
│
└── frontend/
    ├── public/
    └── src/
        ├── App.js
        ├── TaskCard.js
        ├── TaskForm.js
        ├── api.js
        └── index.css
```

## Backend — Django REST Framework

The backend exposes a REST API using Django REST Framework's `ModelViewSet`.

**Task Model:**

| Field | Description |
|---|---|
| `title` | Task title |
| `description` | Task details |
| `priority` | Low, Medium, High |
| `status` | To Do, In Progress, Done |
| `due_date` | Optional deadline |
| `created_at` | Creation timestamp |
| `updated_at` | Last modification timestamp |

**API Endpoints:**

| Method | Endpoint | Operation |
|---|---|---|
| GET | `/api/tasks/` | List tasks |
| POST | `/api/tasks/` | Create task |
| GET | `/api/tasks/{id}/` | Retrieve task |
| PUT | `/api/tasks/{id}/` | Update task |
| PATCH | `/api/tasks/{id}/` | Partially update |
| DELETE | `/api/tasks/{id}/` | Delete task |
| GET | `/api/tasks/stats/` | Task statistics |

Supports search, filtering, and ordering through query parameters.

## Frontend — React

The frontend provides an interactive dashboard with:

- Task statistics overview.
- Search and filtering controls.
- Individual task cards with priority and status indicators.
- Modal-based task creation and editing.
- Delete confirmation and notification messages.
- Axios-based communication with the backend API.

## Getting Started

**1. Backend**

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

**2. Frontend**

Open another terminal:

```bash
cd frontend
npm install
npm start
```

The application will be available at `http://localhost:3000`, with the backend running at `http://localhost:8000`.

---

