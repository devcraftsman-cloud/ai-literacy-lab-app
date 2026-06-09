FROM python:3.11-slim
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
WORKDIR /app
RUN mkdir -p logs src
COPY src/ /app/src/
CMD ["python3", "src/sentinel_core.py"]
