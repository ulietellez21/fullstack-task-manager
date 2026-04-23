# TaskFlow — Full Stack Task Manager

Aplicación de gestión de tareas full stack con autenticación JWT.

## Stack

| Capa | Tecnología |
|------|-----------|
| Frontend | React 18 + TypeScript + Tailwind CSS + Vite |
| Backend | FastAPI + Python |
| Base de datos | SQLite (dev) / PostgreSQL (prod) |
| Auth | JWT via python-jose |
| ORM | SQLAlchemy |

## Funcionalidades

- Registro e inicio de sesión con JWT
- CRUD completo de tareas
- Filtros: todas / pendientes / completadas
- Prioridad (baja / media / alta) y fecha límite
- Documentación automática en `/docs` (Swagger UI)

## Instalación

### Backend
```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
# → http://localhost:8000
# → Docs: http://localhost:8000/docs
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

---

Desarrollado por **Ulises Téllez Landón**
