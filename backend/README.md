# Servio Backend — Setup Guide

## Install dependencies
```bash
pip install -r requirements.txt
```

## Run migrations
```bash
python manage.py migrate
```

## Create a superuser (for Django admin)
```bash
python manage.py createsuperuser
```

## Add some services via admin (required before using the app)
```
http://127.0.0.1:8000/admin/
→ Services → Add Service
```

## Start the server
```bash
python manage.py runserver
```

---

## API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/users/signup/` | ❌ Public | Register. Body: `{username, password, role?, phone?}` |
| POST | `/api/users/login/` | ❌ Public | Login. Body: `{username, password}`. Returns `{access, refresh}` |
| POST | `/api/users/token/refresh/` | ❌ Public | Refresh token |
| GET | `/api/users/me/` | ✅ JWT | Get current user profile |
| GET | `/api/services/` | ✅ JWT | List all services |
| GET | `/api/providers/` | ✅ JWT | List providers. Query: `?service=<id>&available=true` |
| GET | `/api/requests/` | ✅ JWT | List MY requests |
| POST | `/api/requests/` | ✅ JWT | Create request. Body: `{service, description, location, assigned_provider?}` |
| GET | `/api/requests/<id>/` | ✅ JWT | Get single request |
| PATCH | `/api/requests/<id>/` | ✅ JWT | Update request |
| DELETE | `/api/requests/<id>/` | ✅ JWT | Delete request |

