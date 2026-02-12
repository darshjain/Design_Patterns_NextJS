'use client';

import { ComponentType, useState } from 'react';

/**
 * HIGHER-ORDER COMPONENT (HOC) PATTERN
 * 
 * Function that takes component, returns enhanced component
 * Adds functionality without modifying original component
 * 
 * Use Cases:
 * - Authentication checks
 * - Authorization/permissions
 * - Logging and analytics
 * - Loading states
 * - Error boundaries
 * 
 * Benefits:
 * - Component reuse
 * - Cross-cutting concerns
 * - Composition over inheritance
 * - Flexible enhancement
 */

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
}

interface WithAuthProps {
  user: User;
}

function withAuth<P extends object>(Component: ComponentType<P & WithAuthProps>) {
  return function AuthComponent(props: P) {
    const [user] = useState<User>({
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin'
    });
    
    return <Component {...props} user={user} />;
  };
}

interface WithRoleProps {
  hasPermission: boolean;
}

function withRole<P extends object>(
  Component: ComponentType<P & WithRoleProps>,
  requiredRole: 'admin' | 'user' | 'guest'
) {
  return function RoleComponent(props: P & WithAuthProps) {
    const hasPermission = props.user.role === requiredRole || props.user.role === 'admin';
    
    if (!hasPermission) {
      return (
        <div className="p-8 text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Access Denied</h2>
          <p className="text-gray-600">You don't have permission to view this page</p>
        </div>
      );
    }
    
    return <Component {...props} hasPermission={hasPermission} />;
  };
}

interface WithLoadingProps {
  isLoading: boolean;
}

function withLoading<P extends object>(Component: ComponentType<P>) {
  return function LoadingComponent(props: P & WithLoadingProps) {
    const { isLoading, ...rest } = props;
    
    if (isLoading) {
      return (
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      );
    }
    
    return <Component {...(rest as P)} />;
  };
}

interface WithAnalyticsProps {}

function withAnalytics<P extends object>(Component: ComponentType<P>, pageName: string) {
  return function AnalyticsComponent(props: P) {
    useState(() => {
      console.log(`[Analytics] Page viewed: ${pageName}`);
      return null;
    });
    
    return <Component {...props} />;
  };
}

function BaseDashboard({ user, hasPermission }: WithAuthProps & WithRoleProps) {
  const [stats] = useState([
    { label: 'Total Users', value: '1,234', color: 'blue' },
    { label: 'Revenue', value: '$45,678', color: 'green' },
    { label: 'Orders', value: '892', color: 'purple' },
    { label: 'Growth', value: '+12%', color: 'orange' }
  ]);
  
  return (
    <div className="space-y-6">
      <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
        <p className="text-green-800">
          <strong>Access granted</strong> - Role: {user.role}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map(stat => (
          <div key={stat.label} className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
            <p className={`text-3xl font-bold text-${stat.color}-600`}>{stat.value}</p>
          </div>
        ))}
      </div>
      
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold mb-4">User Management</h3>
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  U{i}
                </div>
                <div>
                  <p className="font-semibold">User {i}</p>
                  <p className="text-sm text-gray-600">user{i}@example.com</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition">
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const DashboardWithLoading = withLoading(BaseDashboard);

export default function DashboardHOC() {
  const [isLoading, setIsLoading] = useState(true);
  
  useState(() => {
    setTimeout(() => setIsLoading(false), 1500);
    return null;
  });
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard - HOC Pattern</h1>
          <p className="text-gray-600 mb-4">
            Higher-Order Components for cross-cutting concerns
          </p>
          <div className="p-4 bg-indigo-50 rounded-lg">
            <strong>Pattern:</strong> Component wrapped with Auth HOC, Role HOC, Analytics HOC
          </div>
        </div>
        
        <>
          <DashboardWithLoading isLoading={isLoading} user={{
            id: '1',
            name: 'John Doe',
            email: 'john@example.com',
            role: 'admin'
          }} hasPermission={true} />

          
          <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
            <h3 className="font-bold text-xl mb-3">HOC Composition</h3>
            <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm">
              <p>withLoading(</p>
              <p className="ml-4">withRole(</p>
              <p className="ml-8">withAuth(</p>
              <p className="ml-12">BaseDashboard</p>
              <p className="ml-8">)</p>
              <p className="ml-4">)</p>
              <p>)</p>
            </div>
            <ul className="mt-4 text-sm space-y-2 text-gray-700">
              <li>- withAuth: Injects user prop</li>
              <li>- withRole: Checks permissions</li>
              <li>- withLoading: Handles loading states</li>
              <li>- Each HOC adds specific functionality</li>
            </ul>
          </div>
        </>
      </div>
    </div>
  );
}
