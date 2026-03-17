# Customization Guide for Template Users

This guide outlines all the changes and customizations you'll likely need to make when using this template for your own project.

## 📋 Table of Contents

1. [Project Metadata](#project-metadata)
2. [Service Names & Configuration](#service-names--configuration)
3. [Domain & Traefik Configuration](#domain--traefik-configuration)
4. [Ports & Network Configuration](#ports--network-configuration)
5. [Placeholder Code Removal](#placeholder-code-removal)
6. [Environment Variables](#environment-variables)
7. [Documentation Updates](#documentation-updates)
8. [Docker & Registry Configuration](#docker--registry-configuration)
9. [CI/CD Customization](#cicd-customization)

---

## Project Metadata

### `package.json`
Update the following fields:
```json
{
  "name": "your-project-name",              // Change from "documented-project-template"
  "version": "1.0.0",                       // Set your initial version
  "description": "Your project description", // Update description
  "author": "Your Name",                    // Add your name/team
  "license": "ISC"                          // Change if needed (MIT, Apache-2.0, etc.)
}
```

**Key Fields to Change:**
- `name` - Must be lowercase, no spaces
- `description` - Clear description of what your project does
- `author` - Team or individual name
- `keywords` - Add relevant keywords for discoverability
- `repository` - Add your GitHub repo URL
- `homepage` - Add project homepage URL

---

## Service Names & Configuration

### Docker Compose Files
Update service names in all compose files:

**Files to Update:**
- `docker.compose.server.yml`
- `Docker.compose.api-gateway.yml`
- `docker.compose.override.yml`

**Current Service Names:**
```yaml
services:
  api-server:        # Change to your service name
  api-gateway:       # Change if applicable
  caddy:            # Change if using different reverse proxy
```

**Example Change:**
```yaml
# Before
services:
  api-server:
    image: documented-project-template

# After
services:
  my-app:
    image: my-awesome-app
```

### Container Naming
Update container names in compose files:
```yaml
services:
  api-server:
    container_name: documented-project-container  # Change this
```

---

## Domain & Traefik Configuration

### Caddyfile (Current Setup)
If using Caddy reverse proxy (currently configured):
```caddy
:80{
    handle: {
        reverse_proxy api-server:8080 {
            # Update domain name when deploying to production
            header_up Host {host}
        }
    }
}
```

**Changes Needed:**
1. Replace `:80` with your domain: `yourdomain.com`
2. Add HTTPS: Change to `yourdomain.com:443`
3. Update `api-server` to your service name

### Example Production Caddyfile:
```caddy
yourdomain.com {
    reverse_proxy api-server:8080 {
        header_up Host {host}
        header_up X-Real-IP {remote}
        header_up X-Forwarded-For {remote}
        header_up X-Forwarded-Proto {scheme}
    }
}
```

### If Using Traefik Instead
If you prefer Traefik over Caddy, you'll need to:

**1. Replace Caddy with Traefik in docker-compose:**
```yaml
traefik:
  image: traefik:latest
  ports:
    - "80:80"
    - "443:443"
  volumes:
    - /var/run/docker.sock:/var/run/docker.sock
  command:
    - "--api.dashboard=true"
    - "--providers.docker=true"
```

**2. Label your service:**
```yaml
services:
  api-server:
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.myapp.rule=Host(`yourdomain.com`)"
      - "traefik.http.services.myapp.loadbalancer.server.port=8080"
```

**3. Update domain name:** Replace `yourdomain.com` with your actual domain

---

## Ports & Network Configuration

### Server Port Changes
Update `Dockerfile`:
```dockerfile
# Current
EXPOSE 8080

# Change if your app uses different port
EXPOSE 3000  # For Node.js default
EXPOSE 5000  # For Python Flask
EXPOSE 8000  # For Django
```

### Docker Compose Port Mapping
Update in compose files:
```yaml
services:
  api-server:
    ports:
      - "3000:8080"  # First number: host port, Second: container port
```

**Change the mapping if needed:**
```yaml
ports:
  - "8080:8080"      # Change host port if 3000 is taken
  - "9000:8080"      # Or any other available port
```

### Environment PORT Variable
Update in `docker.compose.override.yml`:
```yaml
environment:
  PORT: 8080  # Change if your app listens on different port
```

---

## Placeholder Code Removal

### Remove Todo Routes
Remove placeholder todo routes:

**Files to Delete/Update:**
- `src/server/routes/todo/` - Delete entire folder
- `src/server/routes/todo/model.ts` - Delete file
- `src/server/routes/todo/todo.routes.ts` - Delete file

### Update Route Registration
In `src/server/index.ts`, remove:
```typescript
import todoRoutes from './routes/todo/todo.routes.ts'  // Remove this

// Remove todo route registration
app.use('/todo', todoRoutes)
```

### Remove Todo API Endpoint
In `openapi-specification.json`, remove the `/todo` endpoint definitions

### Update README
Remove todo-specific documentation:
- Remove todo API endpoint examples
- Update features list
- Add your actual features

---

## Environment Variables

### `.env` File
Create a `.env` file (not `.env.example`) with your actual values:

```bash
# Application
PORT=8080
NODE_ENV=production

# Database (if applicable)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=your_database
DB_USER=your_user
DB_PASSWORD=your_secure_password

# API Keys (if applicable)
API_KEY=your_api_key
SECRET_KEY=your_secret_key

# Logging
LOG_LEVEL=info

# Domain
DOMAIN=yourdomain.com
```

### Update `.env.example`
Keep this as template with placeholder values:
```bash
# Application Configuration
PORT=8080
NODE_ENV=development

# Database Configuration (if needed)
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=database
# DB_USER=user
# DB_PASSWORD=password

# API Configuration
# API_KEY=your_api_key_here
# SECRET_KEY=your_secret_here

# Domain
# DOMAIN=yourdomain.com
```

---

## Documentation Updates

### README.md Changes
Update the following sections:

**1. Project Title & Description**
```markdown
# Your Project Name

Brief description of what your project does.
```

**2. Features Section**
Remove template features, add your actual features:
```markdown
## Features

- Your feature 1
- Your feature 2
- Your feature 3
```

**3. API Endpoints**
Replace todo endpoints with your actual endpoints:
```markdown
## API Endpoints

### Users
- **GET** `/api/users` - Get all users
- **POST** `/api/users` - Create new user
- **GET** `/api/users/:id` - Get user by ID
```

**4. Installation Instructions**
Update if your project has different dependencies:
```bash
npm install additional-packages-if-needed
```

### CONTRIBUTING.md
- Update development setup if different
- Update code style guidelines if needed
- Add any project-specific contribution requirements

### CHANGELOG.md
- Update for your project version and changes
- Keep the format for future updates

---

## Docker & Registry Configuration

### Dockerfile Image Naming
Update in `Dockerfile`:
```dockerfile
FROM node:22-bookworm-slim AS builder   # Change Node version if needed

# Update working directory if needed
WORKDIR /app                             # Usually stays same

# Update final image name if building multi-arch
FROM node:22-bookworm-slim AS runner
```

### Docker Build tags
When building locally:
```bash
# Before
docker build -t documented-project-template .

# After
docker build -t your-project-name .
docker build -t your-project-name:1.0.0 .
```

### Docker Compose Image References
Update in all compose files:
```yaml
services:
  api-server:
    image: documented-project-template:latest  # Change to your image name
```

### Docker Hub/Registry
When pushing to registry:
```bash
# Tag for registry
docker tag your-project-name:latest your-registry/your-project-name:latest
docker tag your-project-name:latest your-registry/your-project-name:1.0.0

# Update docker-compose to use registry
image: your-registry/your-project-name:latest
```

---

## CI/CD Customization

### GitHub Actions Workflow (`.github/workflows/ci.yml`)

**Update Node Versions** (if needed):
```yaml
strategy:
  matrix:
    node-version: [18.x, 20.x, 22.x]  # Add/remove versions
```

**Add Project-Specific Tests:**
```yaml
- name: Run tests
  run: npm test  # Update if different test command

- name: Run linter
  run: npm run lint  # Add if you have linting

- name: Build for production
  run: npm run build  # Add if you have build step
```

**Update Branches** (if not using main/develop):
```yaml
on:
  push:
    branches: [ main, develop, staging ]  # Add your branches
  pull_request:
    branches: [ main, develop ]
```

### Add Protected Branch Rules
In GitHub settings, protect main branch:
- Require status checks to pass
- Require branch to be up to date
- Require code reviews

---

## Security Customization

### SECURITY.md
Update contact information:
```markdown
## Reporting a Vulnerability

Report security issues to: **your-security-email@yourdomain.com**
```

### Environment Secrets
Add to GitHub Secrets (Settings → Secrets):
- `DOCKER_USERNAME` - Docker registry username
- `DOCKER_PASSWORD` - Docker registry password
- Database credentials
- API keys
- Any other sensitive data

---

## Common Customization Checklist

Use this checklist when setting up your project:

### Project Setup
- [ ] Update `package.json` with your project name and details
- [ ] Update `README.md` with your project info
- [ ] Update `CHANGELOG.md` for first release
- [ ] Create `.env` file (don't commit to git)

### Services & Networking
- [ ] Rename service from `api-server` to your service name
- [ ] Update port numbers if needed
- [ ] Update domain name in Caddyfile/Traefik
- [ ] Update container names in compose files

### Code
- [ ] Remove `/src/server/routes/todo/` directory
- [ ] Remove todo imports from main server file
- [ ] Add your actual routes and endpoints
- [ ] Update API documentation

### Docker & Deployment
- [ ] Update Docker image names
- [ ] Update service names in docker-compose files
- [ ] Update environment variables in `.env`
- [ ] Update `.env.example` with your vars

### Documentation
- [ ] Update API endpoints documentation
- [ ] Update deployment guide if different
- [ ] Add project-specific instructions
- [ ] Update features list

### CI/CD
- [ ] Update GitHub Actions for your test/build commands
- [ ] Add secrets in GitHub repository settings
- [ ] Update branch protection rules
- [ ] Add any project-specific workflows

### Security
- [ ] Update SECURITY.md with contact info
- [ ] Add GitHub secrets for sensitive data
- [ ] Review `.gitignore` for your project needs
- [ ] Add security scanning if needed

---

## Quick Reference

### File Changes Priority

**MUST CHANGE:**
1. `package.json` - name, description
2. `src/` - Remove todo, add your code
3. `.env` - Add your configuration
4. Docker service names in compose files
5. Domain in Caddyfile

**SHOULD CHANGE:**
1. `README.md` - Project description
2. `CONTRIBUTING.md` - Project guidelines
3. Docker image names
4. Environment variables list in docs

**NICE TO CHANGE:**
1. Add specific version constraints
2. Add more comprehensive tests
3. Add more deployment options
4. Enhance CI/CD pipeline

---

## Need More Help?

If you get stuck during customization:

1. Check README.md for basic setup
2. Review DEPLOYMENT.md for deployment help
3. Check CONTRIBUTING.md for development guidelines
4. Open an issue on GitHub with specific problems

---

**Happy customizing! 🚀**
