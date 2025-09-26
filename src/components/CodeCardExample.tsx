import CodeCard from './CodeCard';

export default function CodeCardExample() {
  const reactExample = `import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`;

  const typescriptExample = `interface User {
  id: number;
  name: string;
  email: string;
}

const users: User[] = [
  { id: 1, name: 'John', email: 'john@example.com' },
  { id: 2, name: 'Jane', email: 'jane@example.com' }
];`;

  const cssExample = `.code-card {
  background: #1a1a1a;
  border-radius: 8px;
  padding: 1rem;
  border: 1px solid #333;
}

.code-card:hover {
  border-color: #555;
  transition: border-color 0.2s ease;
}`;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white mb-4">CodeCard Examples</h2>
      
      {/* React Example */}
      <CodeCard
        code={reactExample}
        language="jsx"
        title="React Counter Component"
        description="A simple React counter using useState hook"
      />

      {/* TypeScript Example */}
      <CodeCard
        code={typescriptExample}
        language="typescript"
        title="TypeScript Interface"
        description="Defining user interface and array with TypeScript"
      />

      {/* CSS Example */}
      <CodeCard
        code={cssExample}
        language="css"
        title="CSS Styling"
        description="Custom CSS for the code card component"
      />

      {/* Simple Code Block */}
      <CodeCard
        code="console.log('Hello, World!');"
        language="javascript"
      />
    </div>
  );
}
