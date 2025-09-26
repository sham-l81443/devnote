'use client';

import { useState } from 'react';
import CodeCard from '@/components/CodeCard';
import SectionCard from '@/components/SectionCard';

export default function ZustandPage() {
  const [activeTab, setActiveTab] = useState<'howto' | 'protips'>('howto');
  const createStoreExample = `import { create } from 'zustand';

// Create a store with state and actions
const useStore = create((set, get) => ({
  // State
  count: 0,
  name: 'John',
  todos: [],
  
  // Actions
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  setName: (name) => set({ name }),
  addTodo: (todo) => set((state) => ({ 
    todos: [...state.todos, todo] 
  })),
  reset: () => set({ count: 0, name: 'John', todos: [] })
}));`;

  const useStoreValueExample = `import { useStore } from './store';

function Counter() {
  // Get specific values from store
  const count = useStore((state) => state.count);
  const name = useStore((state) => state.name);
  
  return (
    <div>
      <h1>Hello {name}!</h1>
      <p>Count: {count}</p>
    </div>
  );
}

// Or get multiple values at once
function CounterMultiple() {
  const { count, name, todos } = useStore();
  
  return (
    <div>
      <h1>{name} has {count} items</h1>
      <ul>
        {todos.map(todo => <li key={todo.id}>{todo.text}</li>)}
      </ul>
    </div>
  );
}`;

  const updateStoreExample = `import { useStore } from './store';

function TodoApp() {
  const { todos, addTodo, increment } = useStore();
  
  const handleAddTodo = () => {
    // Update store with new todo
    addTodo({
      id: Date.now(),
      text: 'New todo',
      completed: false
    });
  };
  
  const handleIncrement = () => {
    // Update count
    increment();
  };
  
  return (
    <div>
      <button onClick={handleAddTodo}>Add Todo</button>
      <button onClick={handleIncrement}>Increment</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  );
}`;

  const advancedStoreExample = `import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

const useAdvancedStore = create(
  devtools(
    persist(
      (set, get) => ({
        // State
        user: null,
        theme: 'dark',
        settings: {
          notifications: true,
          language: 'en'
        },
        
        // Actions
        setUser: (user) => set({ user }),
        toggleTheme: () => set((state) => ({ 
          theme: state.theme === 'dark' ? 'light' : 'dark' 
        })),
        updateSettings: (newSettings) => set((state) => ({
          settings: { ...state.settings, ...newSettings }
        })),
        
        // Async actions
        fetchUser: async (id) => {
          const user = await fetch(\`/api/users/\${id}\`).then(r => r.json());
          set({ user });
        }
      }),
      { name: 'app-storage' } // persist to localStorage
    )
  )
);`;

  const immerStoreExample = `import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

const useImmerStore = create(
  immer((set) => ({
    // Complex nested state
    todos: [
      { id: 1, text: 'Learn Zustand', completed: false },
      { id: 2, text: 'Use Immer', completed: false }
    ],
    filters: {
      showCompleted: true,
      category: 'all'
    },
    
    // Actions with Immer - no need for spread operators!
    addTodo: (text) => set((state) => {
      state.todos.push({
        id: Date.now(),
        text,
        completed: false
      });
    }),
    
    toggleTodo: (id) => set((state) => {
      const todo = state.todos.find(t => t.id === id);
      if (todo) {
        todo.completed = !todo.completed;
      }
    }),
    
    updateTodo: (id, updates) => set((state) => {
      const todo = state.todos.find(t => t.id === id);
      if (todo) {
        Object.assign(todo, updates);
      }
    }),
    
    deleteTodo: (id) => set((state) => {
      state.todos = state.todos.filter(t => t.id !== id);
    }),
    
    updateFilter: (key, value) => set((state) => {
      state.filters[key] = value;
    }),
    
    // Complex nested updates
    bulkUpdateTodos: (updates) => set((state) => {
      updates.forEach(({ id, changes }) => {
        const todo = state.todos.find(t => t.id === id);
        if (todo) {
          Object.assign(todo, changes);
        }
      });
    })
  }))
);`;

  const immerWithDevtoolsExample = `import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools, persist } from 'zustand/middleware';

const useComplexStore = create(
  devtools(
    persist(
      immer((set, get) => ({
        // Complex state structure
        user: {
          profile: {
            name: '',
            email: '',
            preferences: {
              theme: 'dark',
              notifications: {
                email: true,
                push: false,
                sms: false
              }
            }
          },
          settings: {
            privacy: {
              profileVisibility: 'public',
              dataSharing: false
            }
          }
        },
        
        // Immer makes complex updates simple
        updateUserProfile: (updates) => set((state) => {
          Object.assign(state.user.profile, updates);
        }),
        
        updatePreferences: (prefs) => set((state) => {
          Object.assign(state.user.profile.preferences, prefs);
        }),
        
        toggleNotification: (type) => set((state) => {
          state.user.profile.preferences.notifications[type] = 
            !state.user.profile.preferences.notifications[type];
        }),
        
        updatePrivacySettings: (settings) => set((state) => {
          Object.assign(state.user.settings.privacy, settings);
        }),
        
        // Reset function
        resetUser: () => set((state) => {
          state.user = {
            profile: {
              name: '',
              email: '',
              preferences: {
                theme: 'dark',
                notifications: {
                  email: true,
                  push: false,
                  sms: false
                }
              }
            },
            settings: {
              privacy: {
                profileVisibility: 'public',
                dataSharing: false
              }
            }
          };
        })
      })),
      { name: 'user-store' }
    ),
    { name: 'ComplexStore' }
  )
);`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-[#2a1a2a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16 animate-fade-in fixed top-0 left-0 p-5">
          <h1 className="text-2xl font-bold text-white mb-4">Zustand</h1>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-zinc-800/50 rounded-xl p-1 border border-zinc-700 flex gap-1">
            <button
              onClick={() => setActiveTab('howto')}
              className={`px-8 py-3 rounded-lg font-medium cursor-pointer transition-all duration-200 ${activeTab === 'howto'
                  ? 'bg-purple-950/70 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-zinc-700/50'
                }`}
            >
              How To
            </button>
            <button
              onClick={() => setActiveTab('protips')}
              className={`px-8 py-3 rounded-lg font-medium cursor-pointer transition-all duration-200 ${activeTab === 'protips'
                  ? 'bg-purple-950/70 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-zinc-700/50'
                }`}
            >
              Pro Tips
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'howto' && (
          <div className="space-y-16">
            {/* Introduction Section */}
            {/* <SectionCard
              title="Introduction"
              icon="📚"
              iconBg="bg-purple-600"
              description="Zustand is a small, fast, and scalable state management library for React applications. Unlike Redux or Context API, Zustand requires minimal boilerplate and no providers."
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-zinc-800/50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">✨ Key Features</h3>
                  <ul className="space-y-2 text-sm">
                    <li>• No providers or boilerplate</li>
                    <li>• TypeScript support out of the box</li>
                    <li>• DevTools integration</li>
                    <li>• Persist middleware</li>
                    <li>• Only 2.5kb gzipped</li>
                  </ul>
                </div>
                <div className="bg-zinc-800/50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">🎯 When to Use</h3>
                  <ul className="space-y-2 text-sm">
                    <li>• Global state management</li>
                    <li>• Server state caching</li>
                    <li>• Form state management</li>
                    <li>• Theme and settings</li>
                    <li>• User authentication state</li>
                  </ul>
                </div>
              </div>
            </SectionCard> */}

            {/* How It Works Section */}
            {/* <SectionCard
            title="How It Works Under the Hood"
            icon="⚙️"
            iconBg="bg-blue-600"
            description="Zustand uses a simple subscription model where components subscribe to specific parts of the store. When state changes, only subscribed components re-render."
          >
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-zinc-800/50 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">1</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Create Store</h3>
                <p className="text-sm">Define your state and actions in a single function</p>
              </div>
              
              <div className="bg-zinc-800/50 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">2</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Subscribe</h3>
                <p className="text-sm">Components subscribe to specific state slices</p>
              </div>
              
              <div className="bg-zinc-800/50 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">3</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Update</h3>
                <p className="text-sm">Actions update state and trigger re-renders</p>
              </div>
            </div>
          </SectionCard> */}

            {/* Create Store Section */}
            <SectionCard
              title="Creating a Store"

            >
              <CodeCard
                code={createStoreExample}
                showHeader={false}
                language="javascript"
                showLanguage={false}
              />
            </SectionCard>

            {/* Use Store Values Section */}
            <SectionCard
              title="Using Store Values"

            // description="Access store values using selectors to prevent unnecessary re-renders. Only subscribe to the specific state you need in each component."
            >
              {/* <div className="bg-amber-900/20 border border-amber-700 rounded-lg p-4 mb-6">
              <div className="flex items-start">
                <span className="text-amber-400 mr-3">💡</span>
                <div>
                  <h4 className="text-amber-300 font-semibold mb-2">Pro Tip: Use Selectors</h4>
                  <p className="text-amber-100 text-sm">
                    Always use selectors to extract only the state you need. This prevents components 
                    from re-rendering when unrelated state changes.
                  </p>
                </div>
              </div>
            </div> */}

              <CodeCard
                code={useStoreValueExample}
                language="javascript"
                showHeader={false}
                showLanguage={false}
                title="Accessing Store Values"
              // description="Using selectors to get specific values and prevent unnecessary re-renders"
              />
            </SectionCard>

            {/* Update Store Section */}
            <SectionCard
              title="Updating Store"
            >
              <CodeCard
                code={updateStoreExample}
                language="javascript"
                showHeader={false}
                showLanguage={false}
                title="Updating Store State"
              // description="Calling store actions to update state from components"
              />
            </SectionCard>

             {/* Advanced Usage Section */}
             {/* <SectionCard
               title="Advanced Usage"
               description="Zustand supports middleware for persistence, devtools, and more. You can also create async actions and complex state updates."
             >
               <CodeCard
                 code={advancedStoreExample}
                 language="javascript"
                 showLanguage={false}
                 title="Store with persistence, devtools, and async actions"
               />
             </SectionCard> */}

             {/* Immer with Middleware Section */}
             {/* <SectionCard
               title="Immer with Middleware"
               icon="🧬"
               iconBg="bg-indigo-600"
               description={
                 <>
                   Combine <code className="bg-zinc-800 px-2 py-1 rounded text-purple-300">Immer</code> with{' '}
                   <code className="bg-zinc-800 px-2 py-1 rounded text-purple-300">DevTools</code> and{' '}
                   <code className="bg-zinc-800 px-2 py-1 rounded text-purple-300">Persist</code> for powerful state management.
                 </>
               }
             >
               <div className="space-y-6">
                 <div className="bg-indigo-900/20 border border-indigo-700 rounded-lg p-4">
                   <div className="flex items-start">
                     <span className="text-indigo-400 mr-3">💡</span>
                     <div>
                       <h4 className="text-indigo-300 font-semibold mb-2">Middleware Stack</h4>
                       <p className="text-indigo-100 text-sm">
                         Layer multiple middleware for debugging, persistence, and clean state updates.
                       </p>
                     </div>
                   </div>
                 </div>

                 <CodeCard
                   code={immerWithDevtoolsExample}
                   language="javascript"
                   showLanguage={false}
                   title="Complete Immer Store with DevTools and Persist"
                 />

                 <div className="grid md:grid-cols-3 gap-4">
                   <div className="bg-zinc-800/50 rounded-lg p-4 text-center">
                     <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                       <span className="text-xl">🧬</span>
                     </div>
                     <h4 className="text-white font-semibold mb-2">Immer</h4>
                     <p className="text-xs text-gray-400">Mutable-style immutable updates</p>
                   </div>
                   
                   <div className="bg-zinc-800/50 rounded-lg p-4 text-center">
                     <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                       <span className="text-xl">🛠️</span>
                     </div>
                     <h4 className="text-white font-semibold mb-2">DevTools</h4>
                     <p className="text-xs text-gray-400">Debug state changes</p>
                   </div>
                   
                   <div className="bg-zinc-800/50 rounded-lg p-4 text-center">
                     <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                       <span className="text-xl">💾</span>
                     </div>
                     <h4 className="text-white font-semibold mb-2">Persist</h4>
                     <p className="text-xs text-gray-400">Save to localStorage</p>
                   </div>
                 </div>
               </div>
             </SectionCard> */}
          </div>
        )}

        {activeTab === 'protips' && (
          <div className="space-y-16">
            {/* Performance Tips */}
            <SectionCard
              title="Performance Optimization"
              icon="⚡"
              iconBg="bg-green-600"
              description={
                <>
                  Optimize your Zustand stores for better performance with these{' '}
                  <span className="text-yellow-400 font-semibold">proven techniques</span>.
                  Focus on <code className="bg-zinc-800 px-2 py-1 rounded text-purple-300">selectors</code> and{' '}
                  <code className="bg-zinc-800 px-2 py-1 rounded text-purple-300">shallow comparisons</code>.
                </>
              }
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-zinc-800/50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">🎯 Use Selectors</h3>
                  <p className="text-sm text-gray-300 mb-4">
                    Always use selectors to subscribe to specific state slices. This prevents unnecessary re-renders.
                  </p>
                  <CodeCard
                    code={`// ❌ Bad - subscribes to entire store
const { count, name, todos } = useStore();

// ✅ Good - only subscribes to count
const count = useStore(state => state.count);`}
                    language="javascript"
                    title="Selector Best Practice"
                  />
                </div>

                <div className="bg-zinc-800/50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">🔧 Shallow Comparison</h3>
                  <p className="text-sm text-gray-300 mb-4">
                    Use shallow comparison for object updates to prevent unnecessary re-renders.
                  </p>
                  <CodeCard
                    code={`// ✅ Good - shallow update
set(state => ({ 
  ...state, 
  user: { ...state.user, name: newName } 
}));`}
                    language="javascript"
                    title="Shallow Update"
                  />
                </div>
              </div>
            </SectionCard>

            {/* Store Architecture */}
            <SectionCard
              title="Store Architecture"
              icon="🏗️"
              iconBg="bg-blue-600"
              description="Structure your stores for maintainability and scalability."
            >
              <CodeCard
                code={`// Store with proper separation of concerns
const useAppStore = create((set, get) => ({
  // State
  user: null,
  theme: 'dark',
  isLoading: false,
  
  // Computed values
  isAuthenticated: () => get().user !== null,
  
  // Actions
  setUser: (user) => set({ user }),
  setTheme: (theme) => set({ theme }),
  setLoading: (loading) => set({ isLoading: loading }),
  
  // Complex actions
  login: async (credentials) => {
    set({ isLoading: true });
    try {
      const user = await authService.login(credentials);
      set({ user, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  
  logout: () => set({ user: null })
}));`}
                language="javascript"
                title="Well-Structured Store"
                description="Example of a properly organized store with clear separation of concerns"
              />
            </SectionCard>

            {/* Middleware Patterns */}
            <SectionCard
              title="Middleware Patterns"
              icon="🔌"
              iconBg="bg-purple-600"
              description="Leverage middleware for powerful features like persistence, devtools, and logging."
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-zinc-800/50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">💾 Persistence</h3>
                  <CodeCard
                    code={`import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      theme: 'dark',
      setTheme: (theme) => set({ theme })
    }),
    { name: 'theme-storage' }
  )
);`}
                    language="javascript"
                    title="Persistent Store"
                  />
                </div>

                <div className="bg-zinc-800/50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">🛠️ DevTools</h3>
                  <CodeCard
                    code={`import { devtools } from 'zustand/middleware';

const useStore = create(
  devtools(
    (set) => ({
      count: 0,
      increment: () => set(state => ({ count: state.count + 1 }))
    }),
    { name: 'counter-store' }
  )
);`}
                    language="javascript"
                    title="DevTools Integration"
                  />
                </div>
              </div>
            </SectionCard>

            {/* Testing Patterns */}
            <section className="bg-zinc-900/50 rounded-2xl p-8 border border-zinc-800">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">🧪</span>
                </div>
                <h2 className="text-3xl font-bold text-white">Testing Strategies</h2>
              </div>
              <div className="space-y-6">
                <p className="text-lg text-gray-300 leading-relaxed">
                  Test your Zustand stores effectively with these patterns.
                </p>

                <CodeCard
                  code={`// Test store actions
import { renderHook, act } from '@testing-library/react';
import { useStore } from './store';

test('should increment count', () => {
  const { result } = renderHook(() => useStore());
  
  act(() => {
    result.current.increment();
  });
  
  expect(result.current.count).toBe(1);
});

// Test with initial state
test('should handle async actions', async () => {
  const { result } = renderHook(() => useStore());
  
  await act(async () => {
    await result.current.fetchUser('123');
  });
  
  expect(result.current.user).toBeDefined();
});`}
                  language="javascript"
                  title="Store Testing"
                  description="Testing Zustand stores with React Testing Library"
                />
              </div>
            </section>

            {/* Immer Integration */}
            <SectionCard
              title="Immer Integration"
              icon="🧬"
              iconBg="bg-indigo-600"
              description={
                <>
                  Use <code className="bg-zinc-800 px-2 py-1 rounded text-purple-300">Immer</code> with Zustand for{' '}
                  <span className="text-green-400 font-semibold">mutable-style</span> updates that are{' '}
                  <span className="text-blue-400 font-semibold">immutable</span> under the hood.
                </>
              }
            >
              <div className="space-y-6">
                <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4">
                  <div className="flex items-start">
                    <span className="text-blue-400 mr-3">💡</span>
                    <div>
                      <h4 className="text-blue-300 font-semibold mb-2">Why Use Immer with Zustand?</h4>
                      <ul className="text-blue-100 text-sm space-y-1">
                        <li>• Write mutable-style code that's actually immutable</li>
                        <li>• No more spread operators for nested updates</li>
                        <li>• Better performance with structural sharing</li>
                        <li>• Cleaner, more readable state updates</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-zinc-800/50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-white mb-3">📦 Basic Immer Setup</h3>
                    <p className="text-sm text-gray-300 mb-4">
                      Simple todo store with Immer for clean state updates.
                    </p>
                    <CodeCard
                      code={immerStoreExample}
                      language="javascript"
                      title="Immer Todo Store"
                      showHeader={false}
                      showLanguage={false}
                    />
                  </div>
                  
                  <div className="bg-zinc-800/50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-white mb-3">🔧 Advanced Immer Patterns</h3>
                    <p className="text-sm text-gray-300 mb-4">
                      Complex nested state with multiple middleware layers.
                    </p>
                    <CodeCard
                      code={immerWithDevtoolsExample}
                      language="javascript"
                      title="Complex Immer Store"
                      showHeader={false}
                      showLanguage={false}
                    />
                  </div>
                </div>

                <div className="bg-amber-900/20 border border-amber-700 rounded-lg p-4">
                  <h4 className="text-amber-300 font-semibold mb-2">⚡ Performance Benefits</h4>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h5 className="text-amber-200 font-medium mb-2">Without Immer:</h5>
                      <CodeCard
                        code={`// Complex nested updates
updateUserProfile: (updates) => set((state) => ({
  ...state,
  user: {
    ...state.user,
    profile: {
      ...state.user.profile,
      ...updates
    }
  }
}));`}
                        language="javascript"
                        title="Without Immer"
                        showHeader={false}
                        showLanguage={false}
                      />
                    </div>
                    <div>
                      <h5 className="text-amber-200 font-medium mb-2">With Immer:</h5>
                      <CodeCard
                        code={`// Clean mutable-style updates
updateUserProfile: (updates) => set((state) => {
  Object.assign(state.user.profile, updates);
});`}
                        language="javascript"
                        title="With Immer"
                        showHeader={false}
                        showLanguage={false}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* Common Pitfalls */}
            <section className="bg-zinc-900/50 rounded-2xl p-8 border border-zinc-800">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">⚠️</span>
                </div>
                <h2 className="text-3xl font-bold text-white">Common Pitfalls</h2>
              </div>
              <div className="space-y-6">
                <p className="text-lg text-gray-300 leading-relaxed">
                  Avoid these common mistakes when using Zustand.
                </p>

                <div className="space-y-4">
                  <div className="bg-red-900/20 border border-red-700 rounded-lg p-4">
                    <h4 className="text-red-300 font-semibold mb-2">❌ Don't Mutate State Directly</h4>
                    <CodeCard
                      code={`// ❌ Wrong - direct mutation
const updateUser = (newData) => {
  state.user.name = newData.name; // Don't do this!
};

// ✅ Correct - immutable update
const updateUser = (newData) => set(state => ({
  user: { ...state.user, ...newData }
}));`}
                      language="javascript"
                      title="Immutable Updates"
                    />
                  </div>

                  <div className="bg-amber-900/20 border border-amber-700 rounded-lg p-4">
                    <h4 className="text-amber-300 font-semibold mb-2">⚠️ Avoid Over-Subscription</h4>
                    <CodeCard
                      code={`// ❌ Wrong - subscribes to everything
const { user, theme, settings, notifications } = useStore();

// ✅ Better - subscribe only to what you need
const user = useStore(state => state.user);
const theme = useStore(state => state.theme);`}
                      language="javascript"
                      title="Selective Subscription"
                    />
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
