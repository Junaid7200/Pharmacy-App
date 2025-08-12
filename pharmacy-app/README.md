# Pharmacy Management System

A containerized web application for pharmacy inventory management using Docker, Kubernetes, and Nginx.

## 📋 Project Overview

This project is a full-stack web application for managing a pharmacy's medicine inventory. It demonstrates DevOps skills including containerization, orchestration, and CI/CD pipeline setup.

### 🛠 Technologies Used

- **Backend**: Django + Django REST Framework
- **Frontend**: React with Bootstrap
- **Database**: PostgreSQL
- **DevOps Tools**:
  - Docker for containerization
  - Kubernetes for orchestration
  - Nginx for reverse proxy and load balancing
  - GitHub Actions for CI/CD

## 🚀 Features

- Complete CRUD operations for medicine inventory
- Responsive UI design
- RESTful API
- Containerized microservices architecture
- Kubernetes deployment configuration
- CI/CD pipeline with GitHub Actions

## 🏗 Architecture

The application follows a microservices architecture with the following components:

1. **Frontend Service**: React application serving the user interface
2. **Backend Service**: Django REST API handling business logic
3. **Database Service**: PostgreSQL for data persistence
4. **Nginx Service**: Reverse proxy for routing requests

## 💻 Local Development Setup

### Prerequisites

- Docker and Docker Compose
- Git

### Installation Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/pharmacy-app.git
   cd pharmacy-app
   ```

2. Start the application with Docker Compose:

   ```bash
   docker-compose up
   ```

3. Access the application:
   - Frontend: [http://localhost:80](http://localhost:80)
   - Backend API: [http://localhost:80/api/](http://localhost:80/api/)
   - Admin panel: [http://localhost:80/admin/](http://localhost:80/admin/)

4. For first-time setup, create a superuser:

   ```bash
   docker-compose exec backend python manage.py createsuperuser
   ```

## 🌐 Kubernetes Deployment

The application is configured to be deployed to a Kubernetes cluster. Configuration files are in the `kubernetes/` directory.

### Deployment Steps

1. Apply configuration and secrets:

   ```bash
   kubectl apply -f kubernetes/config.yaml
   ```

2. Deploy PostgreSQL:

   ```bash
   kubectl apply -f kubernetes/postgres.yaml
   ```

3. Deploy Backend, Frontend, and Nginx:

   ```bash
   kubectl apply -f kubernetes/backend.yaml
   kubectl apply -f kubernetes/frontend.yaml
   kubectl apply -f kubernetes/nginx.yaml
   ```

4. Access the application via the LoadBalancer IP:

   ```bash
   kubectl get svc nginx
   ```

## 🔄 CI/CD Pipeline

The project includes a GitHub Actions workflow that:

1. Builds and tests both frontend and backend code
2. Builds Docker images
3. Pushes images to Docker Hub
4. (Optional) Deploys to a Kubernetes cluster