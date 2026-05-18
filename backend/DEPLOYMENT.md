# Deployment Guide

Guide to deploy your BrainAnalyze backend to production environments.

## Local Deployment (Development)

### Start Backend
```bash
cd backend
source venv/bin/activate  # macOS/Linux
# or
venv\Scripts\activate  # Windows

python app.py
```

Backend runs on `http://localhost:5000`

## Docker Deployment

### 1. Create Dockerfile

```dockerfile
FROM python:3.10-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application
COPY . .

# Your model should be at models/emotion_model.h5
# You can add it to the image or mount as volume

EXPOSE 5000

CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

### 2. Build Image

```bash
docker build -t brainanalyze-backend:latest .
```

### 3. Run Container

```bash
# Without model mounted
docker run -p 5000:5000 brainanalyze-backend:latest

# With model volume (recommended for development)
docker run -p 5000:5000 \
  -v $(pwd)/models:/app/models \
  brainanalyze-backend:latest

# With custom port
docker run -p 8000:5000 brainanalyze-backend:latest
```

### 4. Docker Compose (Full Stack)

```yaml
# docker-compose.yml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    volumes:
      - ./backend/models:/app/models
      - ./backend/uploads:/app/uploads
    environment:
      FLASK_DEBUG: "False"
    networks:
      - brainanalyze

  frontend:
    image: node:18-alpine
    working_dir: /app
    command: npm run dev
    ports:
      - "3000:3000"
    volumes:
      - ./:/app
    networks:
      - brainanalyze

networks:
  brainanalyze:
    driver: bridge
```

Start with:
```bash
docker-compose up
```

## Cloud Deployment

### AWS EC2

1. **Launch EC2 Instance** (Ubuntu 20.04 LTS)
2. **SSH into instance**
3. **Install Python**
   ```bash
   sudo apt update
   sudo apt install python3.10 python3-pip
   ```
4. **Clone/Upload Project**
   ```bash
   git clone <your-repo> brainanalyze
   cd brainanalyze/backend
   ```
5. **Install & Configure**
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```
6. **Add Model**
   ```bash
   mkdir -p models
   # Upload emotion_model.h5
   ```
7. **Run with Gunicorn**
   ```bash
   gunicorn -w 4 -b 0.0.0.0:5000 app:app
   ```
8. **Use Supervisor for Auto-restart**
   ```ini
   # /etc/supervisor/conf.d/brainanalyze.conf
   [program:brainanalyze]
   directory=/home/ubuntu/brainanalyze/backend
   command=/home/ubuntu/brainanalyze/backend/venv/bin/gunicorn -w 4 -b 0.0.0.0:5000 app:app
   autostart=true
   autorestart=true
   ```

### Heroku

1. **Create app**
   ```bash
   heroku create brainanalyze-backend
   ```

2. **Add Procfile**
   ```
   web: gunicorn app:app
   ```

3. **Set environment variables**
   ```bash
   heroku config:set FLASK_DEBUG=False
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

5. **Upload model**
   ```bash
   # Add to git (if small) or use S3
   git add backend/models/emotion_model.h5
   git commit -m "Add model"
   git push heroku main
   ```

### Google Cloud Run

1. **Create app.yaml**
   ```yaml
   runtime: python310
   entrypoint: gunicorn -w 4 -b 0.0.0.0:$PORT app:app
   ```

2. **Deploy**
   ```bash
   gcloud app deploy
   ```

### DigitalOcean App Platform

1. Create from GitHub
2. Set buildpack to Python
3. Set HTTP port to 5000
4. Set command: `gunicorn -w 4 -b 0.0.0.0:5000 app:app`

## Production Configuration

### 1. Environment Variables

Create `.env` file:
```env
FLASK_DEBUG=False
FLASK_ENV=production
MODEL_PATH=/app/models/emotion_model.h5
MAX_UPLOAD_SIZE=50000000
```

Or set via:
```bash
export FLASK_DEBUG=False
export FLASK_ENV=production
```

### 2. Gunicorn Configuration

```bash
gunicorn \
  -w 4 \
  -b 0.0.0.0:5000 \
  --timeout 120 \
  --access-logfile - \
  --error-logfile - \
  app:app
```

### 3. Nginx Reverse Proxy

```nginx
upstream brainanalyze_backend {
    server 127.0.0.1:5000;
}

server {
    listen 80;
    server_name brainanalyze.com;

    location / {
        proxy_pass http://brainanalyze_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # For large file uploads
        client_max_body_size 50M;
    }
}
```

### 4. SSL Certificate (Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d brainanalyze.com
```

## Monitoring & Logging

### Application Logging

Enable detailed logging:
```python
# In app.py, after creating Flask app:
import logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
```

### Monitoring Tools

**Prometheus + Grafana**
```python
from prometheus_client import Counter, Histogram, generate_latest

request_count = Counter('requests_total', 'Total requests')
request_duration = Histogram('request_duration_seconds', 'Request duration')

@app.before_request
def before_request():
    request.start_time = time.time()

@app.after_request
def after_request(response):
    duration = time.time() - request.start_time
    request_duration.observe(duration)
    request_count.inc()
    return response
```

### Error Tracking (Sentry)

```bash
pip install sentry-sdk
```

```python
import sentry_sdk
from sentry_sdk.integrations.flask import FlaskIntegration

sentry_sdk.init(
    "YOUR_SENTRY_DSN",
    integrations=[FlaskIntegration()]
)
```

## Performance Optimization

### 1. Model Optimization

**TensorFlow Lite**
```python
# Convert model for mobile/edge
import tensorflow as tf

converter = tf.lite.TFLiteConverter.from_saved_model('saved_model')
tflite_model = converter.convert()

with open('model.tflite', 'wb') as f:
    f.write(tflite_model)
```

### 2. Caching

```python
from flask_caching import Cache

cache = Cache(app, config={'CACHE_TYPE': 'simple'})

@app.route('/model-info')
@cache.cached(timeout=3600)
def model_info():
    # Expensive operation
    return jsonify(info)
```

### 3. Async Processing

```python
from celery import Celery

celery = Celery(app.name, broker='redis://localhost:6379')

@celery.task
def analyze_eeg_async(eeg_path, eye_path):
    # Long-running analysis
    return results

# In route:
task = analyze_eeg_async.delay(eeg_path, eye_path)
```

## Database Integration

Add results storage:

```python
from flask_sqlalchemy import SQLAlchemy

app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://user:password@localhost/brainanalyze'
db = SQLAlchemy(app)

class AnalysisResult(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.String(255))
    trials = db.Column(db.JSON)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# Save results
result = AnalysisResult(user_id=user_id, trials=trials)
db.session.add(result)
db.session.commit()
```

## Security Checklist

- [ ] Set `FLASK_DEBUG = False`
- [ ] Use HTTPS/SSL certificate
- [ ] Validate file uploads
- [ ] Add authentication to API
- [ ] Implement rate limiting
- [ ] Add input validation
- [ ] Use environment variables for secrets
- [ ] Enable CORS only for known domains
- [ ] Add API key or JWT authentication
- [ ] Monitor for suspicious activity

## Backup & Recovery

### Backup Model File

```bash
# Automated daily backup
0 2 * * * tar -czf /backup/model_$(date +\%Y\%m\%d).tar.gz /app/models/
```

### Database Backups

```bash
# PostgreSQL backup
pg_dump brainanalyze > backup.sql

# MongoDB backup
mongodump --db brainanalyze
```

## Scaling

### Horizontal Scaling

1. **Load Balancer** (AWS ELB, Nginx)
2. **Multiple Instances** running backend
3. **Shared Storage** for models (S3, EBS)
4. **Message Queue** for async tasks (Redis, RabbitMQ)

### Vertical Scaling

1. **Larger machine** with more CPU/RAM
2. **GPU acceleration** for model inference
3. **More worker processes** (increase Gunicorn `-w`)

## Deployment Checklist

- [ ] Model file uploaded (`backend/models/emotion_model.h5`)
- [ ] Dependencies installed (`pip install -r requirements.txt`)
- [ ] Environment variables configured
- [ ] Database initialized (if using)
- [ ] SSL/HTTPS configured
- [ ] Monitoring set up
- [ ] Backups scheduled
- [ ] Error tracking enabled
- [ ] Rate limiting configured
- [ ] Health checks configured

## Support

For deployment issues, check:
1. Application logs
2. Server logs (if using Nginx)
3. Docker logs (if using Docker)
4. Database logs (if using database)

```bash
# View logs
tail -f /var/log/brainanalyze/app.log
docker logs <container-id>
journalctl -u brainanalyze -f
```

---

Your BrainAnalyze backend is ready for production deployment! 🚀
