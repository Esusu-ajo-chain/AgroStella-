# AgroStella Contributing Guidelines

## Welcome to AgroStella! 🌾

We're excited that you're interested in contributing to AgroStella. This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Welcome diverse perspectives
- Focus on what's best for the project
- Report inappropriate behavior to maintainers

## Getting Started

1. **Set up development environment** - Follow [INSTALLATION.md](./docs/INSTALLATION.md)
2. **Read the documentation** - Start with [GETTING_STARTED.md](./docs/GETTING_STARTED.md)
3. **Understand the architecture** - Review [SYSTEM_DESIGN.md](./docs/architecture/SYSTEM_DESIGN.md)

## Types of Contributions

### Bug Reports
- Describe the issue clearly
- Include steps to reproduce
- Provide expected vs actual behavior
- Attach relevant logs or screenshots

### Feature Requests
- Explain the use case
- Describe the proposed solution
- Consider backward compatibility
- Include example usage if applicable

### Code Contributions
- Fork the repository
- Create a feature branch: `git checkout -b feature/description`
- Follow coding standards for your language
- Write tests for new functionality
- Commit with descriptive messages
- Push and create a pull request

## Coding Standards

### Rust (Smart Contracts)
```bash
cargo fmt
cargo clippy
cargo test
```

### Go (Backend)
```bash
go fmt ./...
golangci-lint run
go test ./...
```

### TypeScript (Frontend/Mobile)
```bash
npm run lint
npm run type-check
npm run test
```

## Pull Request Process

1. **Before submitting:**
   - Ensure all tests pass
   - Update documentation
   - Rebase on latest main branch
   - Keep commits clean and logical

2. **PR Description should include:**
   - What problem does it solve?
   - How does it solve it?
   - Any breaking changes?
   - Testing done?

3. **Reviewers will check:**
   - Code quality and style
   - Test coverage
   - Documentation
   - Performance impact
   - Security implications

## Testing Requirements

- Minimum 80% code coverage
- All new features must have tests
- Run full test suite before submitting: `npm run test` (frontend) or `go test ./...` (backend)

## Documentation

- Update README.md for major features
- Add API documentation for new endpoints
- Include code comments for complex logic
- Update relevant docs in `/docs` folder

## Commit Message Guidelines

```
type(scope): subject

body

footer
```

- **type:** feat, fix, docs, style, refactor, test, chore
- **scope:** component affected
- **subject:** clear, present tense
- **body:** explain what and why
- **footer:** reference issues (fixes #123)

### Example:
```
feat(invoice): Add invoice tokenization

Implement smart contract for tokenizing harvest invoices as RWAs.
Includes validation and event emission.

fixes #45
```

## Review Process

- Code review by maintainers
- All tests must pass
- At least one approval required
- Squash and merge to main

## Questions?

- Check existing issues and discussions
- Open a new issue with `question` label
- Join our community

## Recognition

Contributors will be:
- Mentioned in CONTRIBUTORS.md
- Credited in release notes
- Recognized in community channels

Thank you for helping make AgroStella better! 🚀
