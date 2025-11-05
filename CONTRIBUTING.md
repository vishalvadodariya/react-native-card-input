# Contributing to React Native Card Input

Thank you for your interest in contributing to React Native Card Input! We welcome contributions from the community and appreciate your help in making this project better.

## 🤝 How to Contribute

### Reporting Issues

Before creating an issue, please:

1. **Search existing issues** to avoid duplicates
2. **Check if it's already fixed** in the latest version
3. **Use the issue template** when creating a new issue

When reporting bugs, please include:

- **React Native version**
- **Platform** (iOS/Android)
- **Device/Simulator details**
- **Steps to reproduce**
- **Expected vs actual behavior**
- **Code example** (if applicable)
- **Screenshots** (if UI-related)

### Suggesting Features

We love feature suggestions! Please:

1. **Check existing feature requests** first
2. **Describe the use case** clearly
3. **Explain the benefits** to users
4. **Consider implementation complexity**

## 🛠️ Development Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- React Native development environment
- iOS Simulator (for iOS testing)
- Android Emulator (for Android testing)

### Getting Started

1. **Fork the repository**

   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone your fork**

   ```bash
   git clone https://github.com/YOUR_USERNAME/react-native-card-input.git
   cd react-native-card-input
   ```

3. **Install dependencies**

   ```bash
   npm install
   ```

4. **Create a development branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

### Development Workflow

1. **Make your changes**
   - Write clean, readable code
   - Follow the existing code style
   - Add tests for new features
   - Update documentation if needed

2. **Run quality checks**

   ```bash
   # Run linting
   npm run lint

   # Run type checking
   npm run quality

   # Run tests
   npm test

   # Build the project
   npm run build
   ```

3. **Test your changes**

   ```bash
   # Test on iOS
   npx react-native run-ios

   # Test on Android
   npx react-native run-android
   ```

4. **Commit your changes**

   ```bash
   git add .
   git commit -m "feat: add new feature"
   # or
   git commit -m "fix: resolve issue with validation"
   ```

5. **Push to your fork**

   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Go to your fork on GitHub
   - Click "New Pull Request"
   - Fill out the PR template
   - Request review from maintainers

## 📝 Code Style Guidelines

### TypeScript

- Use **TypeScript** for all new code
- Define proper interfaces and types
- Use strict type checking
- Avoid `any` type unless absolutely necessary

### React Native

- Follow **React Native best practices**
- Use **functional components** with hooks
- Implement proper **accessibility** features
- Ensure **cross-platform compatibility**

### Code Formatting

- Use **Prettier** for code formatting
- Follow **ESLint** rules
- Use **meaningful variable names**
- Add **JSDoc comments** for complex functions

### Example Code Style

```tsx
/**
 * Validates a credit card number using the Luhn algorithm
 * @param cardNumber - The card number to validate
 * @returns True if the card number is valid, false otherwise
 */
export const validateCardNumber = (cardNumber: string): boolean => {
  // Implementation here
};

// Component example
interface CreditCardInputProps {
  value: CreditCardData;
  onChange: (data: CreditCardData) => void;
  onValid?: (isValid: boolean) => void;
}

export const CreditCardInput: React.FC<CreditCardInputProps> = ({
  value,
  onChange,
  onValid,
}) => {
  // Component implementation
};
```

## 🧪 Testing Guidelines

### Writing Tests

- Write **unit tests** for utility functions
- Write **component tests** for React components
- Write **integration tests** for complex features
- Aim for **high test coverage**

### Test Structure

```tsx
// Example test file
import { render, fireEvent } from '@testing-library/react-native';
import { CreditCardInput } from '../src/components/CreditCardInput';

describe('CreditCardInput', () => {
  it('should render correctly', () => {
    const mockOnChange = jest.fn();
    const { getByTestId } = render(
      <CreditCardInput
        value={{ number: '', expiry: '', cvc: '', name: '', zipCode: '' }}
        onChange={mockOnChange}
        testID='credit-card-input'
      />
    );

    expect(getByTestId('credit-card-input')).toBeTruthy();
  });

  it('should call onChange when card number changes', () => {
    const mockOnChange = jest.fn();
    const { getByTestId } = render(
      <CreditCardInput
        value={{ number: '', expiry: '', cvc: '', name: '', zipCode: '' }}
        onChange={mockOnChange}
        testID='credit-card-input'
      />
    );

    const cardInput = getByTestId('credit-card-input-number');
    fireEvent.changeText(cardInput, '4111111111111111');

    expect(mockOnChange).toHaveBeenCalledWith(
      expect.objectContaining({
        number: '4111111111111111',
      })
    );
  });
});
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📚 Documentation Guidelines

### Code Documentation

- Add **JSDoc comments** for public APIs
- Document **complex algorithms** and business logic
- Include **usage examples** in comments
- Update **README.md** for new features

### Example Documentation

````tsx
/**
 * Credit card input component with real-time validation
 *
 * @example
 * ```tsx
 * <CreditCardInput
 *   value={cardData}
 *   onChange={setCardData}
 *   onValid={(isValid) => console.log('Valid:', isValid)}
 * />
 * ```
 */
export const CreditCardInput: React.FC<CreditCardInputProps> = (
  {
    // Props
  }
) => {
  // Implementation
};
````

## 🐛 Bug Fixes

### Before Fixing

1. **Reproduce the bug** locally
2. **Identify the root cause**
3. **Write a test** that reproduces the issue
4. **Fix the bug**
5. **Verify the fix** with tests

### Bug Fix Process

```bash
# Create a bug fix branch
git checkout -b fix/issue-description

# Make your changes
# ... fix the bug ...

# Add tests
# ... write tests ...

# Run tests
npm test

# Commit with descriptive message
git commit -m "fix: resolve validation issue with Amex cards"
```

## ✨ New Features

### Before Adding

1. **Discuss the feature** in an issue first
2. **Get approval** from maintainers
3. **Plan the implementation**
4. **Consider breaking changes**

### Feature Development

```bash
# Create a feature branch
git checkout -b feature/new-feature-name

# Implement the feature
# ... write code ...

# Add tests
# ... write tests ...

# Update documentation
# ... update README, API docs ...

# Commit with descriptive message
git commit -m "feat: add dark theme support"
```

## 🔄 Pull Request Process

### Before Submitting

- [ ] **Code follows** the style guidelines
- [ ] **Tests pass** locally
- [ ] **Documentation updated** if needed
- [ ] **No breaking changes** (or clearly documented)
- [ ] **Commit messages** are descriptive

### PR Template

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing

- [ ] Tests pass locally
- [ ] Tested on iOS
- [ ] Tested on Android

## Checklist

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes
```

## 🏷️ Commit Message Guidelines

### Format

```
type(scope): description

[optional body]

[optional footer]
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```bash
feat(validation): add support for Diners Club cards
fix(input): resolve focus issue on Android
docs(api): update CreditCardInput props documentation
test(validation): add tests for card type detection
```

## 🚀 Release Process

### Version Bumping

- **Patch** (0.1.0 → 0.1.1): Bug fixes
- **Minor** (0.1.0 → 0.2.0): New features
- **Major** (0.1.0 → 1.0.0): Breaking changes

### Release Checklist

- [ ] **All tests pass**
- [ ] **Documentation updated**
- [ ] **CHANGELOG.md updated**
- [ ] **Version bumped** in package.json
- [ ] **Release notes** prepared

## 🤔 Questions?

If you have questions about contributing:

- **Open an issue** for general questions
- **Start a discussion** for feature ideas
- **Contact maintainers** for urgent issues

## 📄 License

By contributing to this project, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to React Native Card Input! 🎉
