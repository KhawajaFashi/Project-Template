# Documented Project Template

A professional Node.js backend template with Express, Docker, and production-ready configurations. This template includes containerization, reverse proxy setup, and comprehensive documentation for easy deployment and development.

## Features

- **Express.js Framework** - Fast, unopinionated web application framework
- **Docker Support** - Multi-stage Dockerfile for optimized production builds
- **Caddy Reverse Proxy** - HTTPS-ready reverse proxy configuration
- **Docker Compose** - Orchestration for API Gateway and Server services
- **TypeScript Support** - Dev dependencies included for type checking
- **Production Ready** - Environment variables and proper configuration management

## Prerequisites

- Node.js 22+ (or use Docker)
- npm or yarn
- Docker & Docker Compose (optional, for containerized deployment)

## Getting Started

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd documented-project-template
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The server will run on `http://localhost:3000` by default.

### Environment Variables

Create a `.env` file in the root directory (optional):
```bash
PORT=3000
NODE_ENV=development
```

## Docker Deployment

### Build and Run with Docker

```bash
# Build the image
docker build -t documented-project-template .

# Run the container
docker run -p 3000:8080 documented-project-template
```

### Using Docker Compose

```bash
# Start the API Gateway and Server services
docker-compose -f docker.compose.server.yml up -d

# View logs
docker-compose -f docker.compose.server.yml logs -f

# Stop services
docker-compose -f docker.compose.server.yml down
```

## Project Structure

```
.
├── index.js                          # Main application entry point
├── package.json                      # Project dependencies and scripts
├── Dockerfile                        # Docker build configuration
├── Caddyfile                         # Caddy reverse proxy configuration
├── docker.compose.server.yml         # Docker Compose for server setup
├── Docker.compose.api-gateway.yml    # Docker Compose for API Gateway
├── deployment/                       # Deployment configurations
├── .gitignore                        # Git ignore rules
├── .env.example                      # Example environment variables
└── README.md                         # This file
```

## API Endpoints

### Health Check
- **GET** `/`
  - Response: `{ "message": "Hello, World!" }`

## Configuration

### Docker Configuration
The Dockerfile uses a multi-stage build:
1. **Builder Stage** - Installs production dependencies only
2. **Runner Stage** - Copies dependencies and application code for minimal image size

### Caddy Reverse Proxy
The Caddyfile configures a reverse proxy on port 80 that forwards requests to the API server with proper headers:
- `X-Real-IP` - Client's real IP
- `X-Forwarded-For` - Original IP chain
- `X-Forwarded-Proto` - Original protocol (http/https)

## Deployment

### Production Build
```bash
# Build optimized Docker image
docker build -t documented-project-template:latest .

# Push to registry (e.g., Docker Hub)
docker tag documented-project-template:latest <registry>/documented-project-template:latest
docker push <registry>/documented-project-template:latest
```

### Environment Configuration
Set the following environment variables in production:
- `NODE_ENV=production`
- `PORT=8080`

## Development Scripts

- `npm start` - Start the server
- `npm install` - Install dependencies

## Adding Dependencies

```bash
# Add production dependency
npm install <package-name>

# Add development dependency
npm install -D <package-name>
```

## Best Practices

1. **Never commit `.env` file** - Use `.env.example` as template
2. **Update `package.json`** - Always commit changes to dependencies
3. **Use environment variables** - For configuration across environments
4. **Test locally first** - Before pushing to production
5. **Keep Docker images lean** - Use multi-stage builds

## License

ISC

## Support

For issues, questions, or contributions, please open an issue or submit a pull request.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

Built with ❤️ for developers
