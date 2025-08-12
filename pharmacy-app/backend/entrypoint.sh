#!/bin/bash

# Wait for database to be ready
echo "Waiting for PostgreSQL..."
sleep 10

# Make migrations
echo "Making migrations..."
python manage.py makemigrations pharmacy_app

# Run migrations
echo "Running migrations..."
python manage.py migrate

# Create superuser
echo "Creating superuser..."
python manage.py shell -c "
from django.contrib.auth.models import User;
User.objects.filter(username='admin').exists() or \
User.objects.create_superuser('admin', 'admin@example.com', 'adminpassword')
"

# Run server
echo "Starting server..."
python manage.py runserver 0.0.0.0:8000
