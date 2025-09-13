# Stage 1: Build stage
FROM python:3.10-slim AS build

WORKDIR /app

# Copy only requirements first to leverage Docker cache
COPY requirements.txt .
RUN pip install --user --no-cache-dir -r requirements.txt

# Copy the rest of the app
COPY . .

# Stage 2: Runtime stage
FROM python:3.10-slim AS runtime

WORKDIR /app

# Copy installed packages from build stage
COPY --from=build /root/.local /root/.local
COPY --from=build /app /app

# Set PATH to include local python packages
ENV PATH=/root/.local/bin:$PATH
ENV PYTHONUNBUFFERED=1

# Expose FastAPI port
EXPOSE 8000

# Run the application
CMD ["uvicorn", "Inventory.main:app", "--host", "0.0.0.0", "--port", "8000"]

