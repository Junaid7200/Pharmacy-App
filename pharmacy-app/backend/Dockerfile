FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

# Make entrypoint script executable
COPY entrypoint.sh .
RUN chmod +x entrypoint.sh

EXPOSE 8000

# For development
CMD ["./entrypoint.sh"]

# For production
# CMD ["gunicorn", "--bind", "0.0.0.0:8000", "pharmacy_project.wsgi:application"]
