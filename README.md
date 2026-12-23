# Pharmacy Management System

A small full-stack app for managing a pharmacy's medicine inventory, built mainly to practice DevOps: Docker, Docker Compose, Nginx as a reverse proxy, Kubernetes manifests and a GitHub Actions pipeline. The app itself is a Django REST API with a React and Bootstrap frontend on PostgreSQL. This is a learning project, so the app is intentionally simple and the focus is on how it is containerized and deployed.

All code lives in the [`pharmacy-app/`](pharmacy-app) folder.

## What the app does

- Lists medicines in a table with name, description, price and stock
- Add, edit and delete medicines through a modal form
- Django admin for managing data directly

The API is one Django REST Framework `ModelViewSet` at `/api/medicines/` with the usual list, create, retrieve, update and delete routes.

## Architecture

```
browser --(port 80)--> nginx (reverse proxy)
                         |-- /      --> frontend (React build served by nginx)
                         |-- /api/  --> backend (Django REST, port 8000) --> PostgreSQL 13
```

- **nginx/** routes `/` to the frontend and `/api/` to the backend, and adds CORS headers.
- **frontend/** is a two stage Docker build: Node 16 builds the React app, then nginx serves the static files.
- **backend/** runs migrations on start, creates a default Django admin user if none exists, and starts the server.
- **kubernetes/** has a ConfigMap and Secret, a Postgres Deployment with a PersistentVolumeClaim, backend (2 replicas, Gunicorn, readiness probe) and frontend (2 replicas) Deployments, and an nginx Deployment exposed as a LoadBalancer Service. The backend, frontend and nginx containers set resource limits.
- **.github/workflows/cicd.yml** runs Django tests against a Postgres service and builds the frontend, then on pushes to `main` builds and pushes the backend, frontend and nginx images to Docker Hub. A Kubernetes deploy job is written but commented out.

## Tech stack

| Area | Tools |
| --- | --- |
| Backend | Python 3.9, Django 4.2, Django REST Framework, django-cors-headers, Gunicorn |
| Frontend | React 18, React Bootstrap, Bootstrap 5, axios |
| Database | PostgreSQL 13 |
| DevOps | Docker, Docker Compose, Nginx, Kubernetes, GitHub Actions, Docker Hub |

## Project structure

```
pharmacy-app/
  backend/
    pharmacy_project/     Django settings and root URLs
    pharmacy_app/         Medicine model, serializer, viewset, tests
    entrypoint.sh         migrate, create admin user, run server
    Dockerfile
  frontend/
    src/App.js            inventory table and add or edit modal
    Dockerfile            build with Node, serve with nginx
    nginx.conf
  nginx/                  reverse proxy image and config
  kubernetes/             config, postgres, backend, frontend, nginx manifests
  .github/workflows/      CI/CD pipeline
  docker-compose.yml
```

## Run locally with Docker Compose

You need Docker and Docker Compose.

```bash
git clone https://github.com/Junaid7200/Pharmacy-App.git
cd Pharmacy-App/pharmacy-app
docker compose up --build
```

Then open:

- App: http://localhost
- API: http://localhost/api/medicines/
- Django admin: http://localhost/admin/

The entrypoint creates a default `admin` superuser for local use. Change its password in the admin panel, or create your own user:

```bash
docker compose exec backend python manage.py createsuperuser
```

The backend reads these environment variables (set in `docker-compose.yml` for local runs and in `kubernetes/config.yaml` for the cluster): `DEBUG`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`. The frontend reads `REACT_APP_API_URL`.

## Deploy to Kubernetes

Build and push the three images first (the CI pipeline does this), set the image names in the manifests, then:

```bash
cd pharmacy-app
kubectl apply -f kubernetes/config.yaml
kubectl apply -f kubernetes/postgres.yaml
kubectl apply -f kubernetes/backend.yaml
kubectl apply -f kubernetes/frontend.yaml
kubectl apply -f kubernetes/nginx.yaml
kubectl get svc nginx
```

The last command shows the LoadBalancer address for the app.

## Notes

- The Django `SECRET_KEY` in `settings.py` is a development placeholder, and `DEBUG` defaults to on. Set real values before any public deployment.
- GitHub Actions only picks up workflows from `.github/workflows/` at the repository root. The pipeline here sits inside `pharmacy-app/`, so it needs to be moved to the root to run on GitHub.
- Run the backend tests with `python manage.py test` inside `backend/`.

## Author

Syed Junaid Jaffery ([@Junaid7200](https://github.com/Junaid7200))
