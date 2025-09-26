# CodeCard Component

A reusable React component for displaying code snippets with syntax highlighting, copy functionality, and a clean dark theme design.

## Features

- 🎨 **Syntax Highlighting**: Powered by react-syntax-highlighter with VS Code Dark Plus theme
- 📋 **Copy to Clipboard**: One-click copy functionality with visual feedback
- 🎯 **Language Support**: Supports all major programming languages
- 🎨 **Dark Theme**: Matches modern dark UI designs
- 📱 **Responsive**: Works on all screen sizes
- ⚡ **Lightweight**: Minimal dependencies

## Usage

```tsx
import CodeCard from '@/components/CodeCard';

function MyComponent() {
  const code = `function hello() {
  console.log('Hello, World!');
}`;

  return (
    <CodeCard
      code={code}
      language="javascript"
      title="Hello Function"
      description="A simple function that logs a greeting"
    />
  );
}
```

## Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `code` | `string` | ✅ | The code content to display |
| `language` | `string` | ✅ | Programming language for syntax highlighting |
| `title` | `string` | ❌ | Optional title displayed in the header |
| `description` | `text` | ❌ | Optional description below the header |
| `className` | `string` | ❌ | Additional CSS classes |

## Supported Languages

The component supports all languages supported by react-syntax-highlighter, including:

- `javascript` / `js`
- `typescript` / `ts`
- `jsx`
- `tsx`
- `python`
- `java`
- `css`
- `html`
- `json`
- `sql`
- `bash`
- `yaml`
- And many more...

## Examples

### Basic Usage
```tsx
<CodeCard
  code="const name = 'World';"
  language="javascript"
/>
```

### With Title and Description
```tsx
<CodeCard
  code={reactCode}
  language="jsx"
  title="React Component"
  description="A functional React component example"
/>
```

### Multiple Code Cards
```tsx
<div className="space-y-4">
  <CodeCard code={jsCode} language="javascript" />
  <CodeCard code={tsCode} language="typescript" />
  <CodeCard code={cssCode} language="css" />
</div>
```

## Styling

The component uses Tailwind CSS classes and can be customized with the `className` prop:

```tsx
<CodeCard
  code={code}
  language="javascript"
  className="my-4 shadow-lg"
/>
```

## Dependencies

- `react-syntax-highlighter`: For syntax highlighting
- `@types/react-syntax-highlighter`: TypeScript definitions
- `tailwindcss`: For styling (already in project)
