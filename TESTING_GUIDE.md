# Unit Testing Guide - Todo App

This project demonstrates comprehensive unit testing in React using the checklist approach.

## Testing Checklist Coverage

This Todo app illustrates how to test all aspects of a React component based on the following checklist:

### ✅ 1. Render Testing - No crash, correct UI
- **Location**: All test files
- **Examples**: 
  - Components render without crashing
  - UI elements display correctly
  - Text content is correct

### ✅ 2. Props Testing - Required, optional, defaults
- **Location**: `TodoItem.test.tsx`, `TodoInput.test.tsx`, `TodoFilter.test.tsx`
- **Examples**:
  - Required props are passed correctly
  - Optional props work with defaults
  - Custom props override defaults

### ✅ 3. Interactivity Testing - Clicks, inputs, state changes
- **Location**: `TodoItem.test.tsx`, `TodoInput.test.tsx`, `TodoFilter.test.tsx`, `TodoApp.test.tsx`
- **Examples**:
  - Button clicks trigger callbacks
  - Input changes update state
  - Checkbox toggles work correctly

### ✅ 4. Conditional UI Testing - Loading, error, empty states
- **Location**: `TodoList.test.tsx`, `TodoInput.test.tsx`, `TodoApp.test.tsx`
- **Examples**:
  - Empty state displays when no todos
  - Error messages show for validation
  - Filtered empty states display correctly

### ✅ 5. Navigation/State Changes - Filter changes
- **Location**: `TodoFilter.test.tsx`, `TodoList.test.tsx`
- **Examples**:
  - Filter buttons change state
  - Todos filter correctly based on state

### ✅ 6. Styling Testing - Correct classes
- **Location**: `TodoItem.test.tsx`, `TodoInput.test.tsx`, `TodoFilter.test.tsx`
- **Examples**:
  - Completed todos have different styling
  - Error states apply correct classes
  - Active filters are highlighted

### ✅ 7. Accessibility Testing - Roles, labels, ARIA
- **Location**: All test files
- **Examples**:
  - ARIA labels are present and correct
  - Roles are properly assigned
  - `aria-live` regions for dynamic content
  - `aria-invalid` for error states

### ✅ 8. Error Handling Testing - Fallback UI
- **Location**: `TodoInput.test.tsx`
- **Examples**:
  - Error messages display for invalid input
  - Error styling is applied
  - Errors clear when input is corrected

### ✅ 9. Data Testing - Pass via props (don't test fetch)
- **Location**: All test files
- **Examples**:
  - Todos passed via props render correctly
  - Data transformations work (filtering, mapping)
  - No mocking of API calls

## Project Structure

```
src/
├── components/
│   ├── TodoApp.tsx          # Main app component
│   ├── TodoItem.tsx         # Individual todo item
│   ├── TodoInput.tsx        # Input form with validation
│   ├── TodoList.tsx         # List with filtering
│   ├── TodoFilter.tsx       # Filter buttons
│   └── __tests__/
│       ├── TodoApp.test.tsx
│       ├── TodoItem.test.tsx
│       ├── TodoInput.test.tsx
│       ├── TodoList.test.tsx
│       └── TodoFilter.test.tsx
└── types/
    └── todo.ts              # TypeScript types
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Test Results

```
Test Suites: 5 passed, 5 total
Tests:       77 passed, 77 total
```

## Key Testing Patterns

### 1. Test Isolation
Each test is independent and doesn't rely on other tests:
```typescript
beforeEach(() => {
  jest.clearAllMocks();
});
```

### 2. User-Centric Testing
Uses `@testing-library/user-event` for realistic user interactions:
```typescript
const user = userEvent.setup();
await user.type(input, 'New todo');
await user.click(button);
```

### 3. Accessibility First
Tests check for proper ARIA attributes:
```typescript
expect(input).toHaveAttribute('aria-label', 'New todo input');
expect(errorMessage).toHaveAttribute('role', 'alert');
```

### 4. No API Mocking
Tests focus on component logic, not external dependencies:
```typescript
// ✅ Good: Pass data via props
<TodoList todos={mockTodos} />

// ❌ Bad: Mock fetch/axios
jest.mock('axios')
```

### 5. Descriptive Test Names
Tests clearly describe what they're testing:
```typescript
it('shows error when submitting empty input', async () => {
  // ...
});
```

## Best Practices Demonstrated

1. **Data Attributes for Testing**: Uses `data-testid` for reliable element selection
2. **Comprehensive Coverage**: Tests cover all aspects from the checklist
3. **Realistic User Flows**: Tests simulate actual user interactions
4. **Accessibility Testing**: ARIA attributes are verified
5. **Error Boundary Testing**: Error states and fallback UI are tested
6. **TypeScript Types**: Proper typing prevents bugs at compile time

## Example Test Breakdown

```typescript
describe('TodoItem Component', () => {
  // ✅ Render Testing
  it('renders without crashing', () => { /* ... */ });
  
  // ✅ Props Testing
  it('uses default testId when optional prop is not provided', () => { /* ... */ });
  
  // ✅ Interactivity Testing
  it('calls onToggle when checkbox is clicked', () => { /* ... */ });
  
  // ✅ Styling Testing
  it('applies correct classes for completed todo', () => { /* ... */ });
  
  // ✅ Accessibility Testing
  it('has correct ARIA label on checkbox', () => { /* ... */ });
  
  // ✅ Data Testing
  it('renders todo data passed via props', () => { /* ... */ });
});
```

## Running the App

```bash
# Start development server
npm run dev

# Build for production
npm run build
npm start
```

## Technologies Used

- **React 19** - UI library
- **Next.js 16** - Framework
- **TypeScript** - Type safety
- **Jest** - Test runner
- **React Testing Library** - Component testing
- **@testing-library/user-event** - User interaction testing
- **Tailwind CSS** - Styling

## Learning Resources

- [React Testing Library Documentation](https://testing-library.com/react)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

