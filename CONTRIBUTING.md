# Contributing to Documented Project Template

We're excited that you want to contribute! This document provides guidelines and instructions for contributing to this project.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the code, not the person
- Help others learn and grow

## How to Contribute

### Reporting Issues

1. **Check existing issues** - Avoid duplicates
2. **Provide clear description** - What's the problem?
3. **Include reproduction steps** - How to reproduce the issue
4. **Specify environment** - Node version, OS, Docker version, etc.
5. **Attach logs/errors** - Help us debug faster

### Submitting Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/documented-project-template.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the existing code style
   - Add comments for complex logic
   - Keep commits atomic and descriptive

4. **Test your changes**
   ```bash
   npm install
   npm start
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request**
   - Provide a clear title and description
   - Reference any related issues (#123)
   - Explain what changed and why

## Development Workflow

### Setup
```bash
npm install
```

### Running Tests
```bash
npm test
```

### Code Quality
- No console errors or warnings
- Clean, readable code
- Proper error handling
- Comments for non-obvious logic

## Commit Message Guidelines

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, missing semicolons, etc.)
- **refactor**: Code refactoring without feature changes
- **test**: Adding or updating tests
- **chore**: Build process, dependencies, tooling

### Examples
```
feat(api): add authentication middleware

fix(docker): correct multi-stage build dependencies

docs(readme): update installation instructions

chore(deps): update express to 5.2.1
```

## Pull Request Checklist

- [ ] My code follows the project style
- [ ] I've tested my changes locally
- [ ] I've added/updated documentation
- [ ] I've added comments for complex code
- [ ] I've checked for breaking changes
- [ ] I've updated the README if needed

## Documentation

When adding features:
- Update README.md with usage examples
- Add code comments for complex logic
- Document environment variables in .env.example
- Include Docker usage if applicable

## Architecture Guidelines

### Project Structure
```
root/
├── index.js          # Application entry point
├── package.json      # Dependencies and scripts
├── Dockerfile        # Container configuration
└── [other files]
```

### Best Practices
1. **Modularization** - Split code into logical modules
2. **Error Handling** - Proper try-catch and error responses
3. **Environment Config** - Use environment variables
4. **Logging** - Add meaningful log messages
5. **Docker** - Keep images lean and optimized

## Getting Help

- **Questions?** - Open a discussion or issue
- **Stuck?** - Ask in comments of related issue
- **Feature Ideas?** - Create a feature request issue

## Recognition

Contributors will be:
- Listed in the CHANGELOG
- Mentioned in release notes
- Recognized in README (for major contributions)

Thank you for making this project better! 🚀
