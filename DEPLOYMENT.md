# Deployment Guide

This guide covers deploying the Documented Project Template to various environments.

## Local Development

### Prerequisites
- Node.js 22+
- npm or yarn

### Setup
```bash
npm install
npm start
```

Server runs on `http://localhost:3000`

## Docker Container Deployment

### Build Docker Image
```bash
docker build -t documented-project-template:latest .
```

### Run Container
```bash
# Basic run
docker run -p 3000:8080 documented-project-template:latest

# With environment variables
docker run -p 3000:8080 \
  -e NODE_ENV=production \
  -e PORT=8080 \
  documented-project-template:latest

# In background
docker run -d -p 3000:8080 \
  --name api-server \
  documented-project-template:latest
```

### View Logs
```bash
docker logs -f api-server
```

## Docker Compose Deployment

### Single Service (Server)
```bash
docker-compose -f docker.compose.server.yml up -d
```

### Full Stack (API Gateway + Server)
```bash
docker-compose -f docker.compose.api-gateway.yml up -d
```

### Manage Services
```bash
# View status
docker-compose ps

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Remove volumes
docker-compose down -v
```

## Environment Variables

### Development
```bash
PORT=3000
NODE_ENV=development
```

### Production
```bash
PORT=8080
NODE_ENV=production
```

Create `.env` file in root directory:
```bash
PORT=8080
NODE_ENV=production
```

## Registry Deployment (Docker Hub)

### Login
```bash
docker login
```

### Tag Image
```bash
docker tag documented-project-template:latest <username>/documented-project-template:latest
docker tag documented-project-template:latest <username>/documented-project-template:1.0.0
```

### Push to Registry
```bash
docker push <username>/documented-project-template:latest
docker push <username>/documented-project-template:1.0.0
```

### Run from Registry
```bash
docker run -p 3000:8080 <username>/documented-project-template:latest
```

## Cloud Platforms

### AWS (ECS)
1. Push to AWS ECR
2. Create ECS task definition
3. Create ECS service
4. Configure load balancer

### Google Cloud (Cloud Run)
```bash
gcloud run deploy documented-project-template \
  --image gcr.io/PROJECT_ID/documented-project-template \
  --platform managed \
  --region us-central1
```

### Azure (Container Instances)
```bash
az container create \
  --resource-group myresourcegroup \
  --name documented-project-template \
  --image documented-project-template:latest \
  --ports 80 8080
```

### Heroku
```bash
heroku login
heroku create documented-project-template
heroku container:push web
heroku container:release web
```

## Kubernetes Deployment

### Docker Image
Ensure image is in a registry accessible to Kubernetes cluster.

### Deployment Manifest
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: documented-project-template
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api-server
  template:
    metadata:
      labels:
        app: api-server
    spec:
      containers:
      - name: api-server
        image: documented-project-template:latest
        ports:
        - containerPort: 8080
        env:
        - name: NODE_ENV
          value: "production"
        - name: PORT
          value: "8080"
        resources:
          requests:
            memory: "128Mi"
            cpu: "100m"
          limits:
            memory: "512Mi"
            cpu: "500m"
---
apiVersion: v1
kind: Service
metadata:
  name: api-server-service
spec:
  selector:
    app: api-server
  type: LoadBalancer
  ports:
  - protocol: TCP
    port: 80
    targetPort: 8080
```

### Deploy
```bash
kubectl apply -f deployment.yaml
kubectl get pods
kubectl logs -f deployment/documented-project-template
```

## Reverse Proxy Setup (Caddy)

The included Caddyfile configures Caddy as a reverse proxy:

```bash
# Build image with Caddy
docker-compose -f docker.compose.api-gateway.yml up -d
```

Caddy runs on port 80 and forwards to the API server on port 8080.

## Health Checks

### Manual Check
```bash
curl http://localhost:3000/
# Response: {"message":"Hello, World!"}
```

### Docker Health Check
Add to Dockerfile:
```dockerfile
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:8080/', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"
```

## Monitoring and Logs

### Docker Logs
```bash
docker logs -f container-name
docker logs --tail 100 container-name
```

### Docker Compose Logs
```bash
docker-compose logs -f
docker-compose logs --tail 50 service-name
```

## Scaling

### Docker Compose - Scale Service
```bash
docker-compose up -d --scale api-server=3
```

### Kubernetes - Scale Deployment
```bash
kubectl scale deployment documented-project-template --replicas=5
```

## Zero-Downtime Deployment

### Strategy: Blue-Green
1. Deploy new version (green)
2. Test green deployment
3. Switch traffic from blue to green
4. Keep blue for rollback

### Update Service
```bash
docker-compose -f docker.compose.api-gateway.yml up -d --no-deps --build api-server
```

## Rollback

### Docker
```bash
docker run -p 3000:8080 documented-project-template:previous-tag
```

### Kubernetes
```bash
kubectl rollout history deployment/documented-project-template
kubectl rollout undo deployment/documented-project-template
```

## Performance Tuning

### Node.js
```bash
NODE_OPTIONS="--max-old-space-size=512" npm start
```

### Docker Resources
```command
docker run -m 512m --cpus 0.5 documented-project-template:latest
```

## Security Considerations

1. **Environment Variables** - Don't commit secrets
2. **Image Scanning** - Regularly scan for vulnerabilities
3. **Private Registry** - Use private registries for internal images
4. **HTTPS** - Use SSL/TLS in production
5. **Access Control** - Implement proper authentication and authorization

## Troubleshooting

### Container won't start
```bash
docker logs container-name
```

### Port already in use
```bash
# Linux/Mac
lsof -i :8080

# Windows
netstat -ano | findstr :8080
```

### Out of memory
```bash
docker stats  # Monitor resource usage
```

### Network issues
```bash
docker exec container-name ping 8.8.8.8
```

## Cleanup

### Remove containers
```bash
docker-compose down
```

### Remove images
```bash
docker rmi documented-project-template:latest
```

### Remove unused resources
```bash
docker system prune
```

---

For additional help, check the main README.md or open an issue.
