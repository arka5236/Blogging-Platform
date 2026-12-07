'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Dashboard() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // 1. Check for the token in localStorage
    const token = localStorage.getItem('token');
    
    // 2. If no token exists, instantly redirect to the login page
    if (!token) {
      router.push('/login');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  // Prevent the page from flashing its contents before the redirect happens
  if (!isAuthenticated) return null; 

  return (
    <main className="max-w-4xl mx-auto py-12 px-4">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Author Dashboard</h1>
        
        <button 
          onClick={() => {
            localStorage.removeItem('token');
            router.push('/login');
          }}
          className="text-red-600 font-medium hover:underline"
        >
          Log Out
        </button>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <Link 
          href="/dashboard/create" 
          className="inline-block bg-blue-600 text-white font-medium px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
        >
          Write a New Post
        </Link>
      </div>
    </main>
  );
}