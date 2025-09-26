export interface Technology {
  id: string;
  title: string;
  description: string;
  category: string;
  route: string;
}

export const REACT_STATE_MANAGEMENT_TECHNOLOGIES: Technology[] = [
  {
    id: 'redux',
    title: 'Redux',
    description: 'Predictable state container for JavaScript apps. Learn the fundamentals of immutable state updates and time-travel debugging.',
    category: 'Core Library',
    route: '/redux'
  },
  {
    id: 'redux-toolkit',
    title: 'Redux Toolkit',
    description: 'The official, opinionated, batteries-included toolset for efficient Redux development with less boilerplate.',
    category: 'Redux Ecosystem',
    route: '/redux-toolkit'
  },
  {
    id: 'rtk-query',
    title: 'RTK Query',
    description: 'Powerful data fetching and caching solution built on top of Redux Toolkit for seamless API integration.',
    category: 'Data Fetching',
    route: '/rtk-query'
  },
  {
    id: 'zustand',
    title: 'Zustand',
    description: 'Small, fast and scalable state management solution with a simple API and minimal boilerplate.',
    category: 'Lightweight',
    route: '/zustand'
  },
  {
    id: 'react-query',
    title: 'React Query',
    description: 'Powerful data synchronization for React with caching, background updates, and optimistic updates.',
    category: 'Data Synchronization',
    route: '/react-query'
  },
  {
    id: 'context-api',
    title: 'Context API',
    description: 'Built-in React solution for sharing state across components without prop drilling. Perfect for global app state.',
    category: 'React Native',
    route: '/context-api'
  },
  {
    id: 'jotai',
    title: 'Jotai',
    description: 'Primitive atoms for state management, inspired by Recoil. Very simple and intuitive approach to state management.',
    category: 'Atomic',
    route: '/jotai'
  },
  {
    id: 'recoil',
    title: 'Recoil',
    description: 'Experimental state management library by Facebook with fine-grained atom-based state and data flow.',
    category: 'Experimental',
    route: '/recoil'
  },
  {
    id: 'mobx',
    title: 'MobX',
    description: 'Observable-based reactive state management that makes state changes automatically update your UI components.',
    category: 'Reactive',
    route: '/mobx'
  },
  {
    id: 'apollo-client',
    title: 'Apollo Client',
    description: 'Comprehensive state management solution for GraphQL with powerful caching, local state support, and data synchronization.',
    category: 'GraphQL',
    route: '/apollo-client'
  }
];
