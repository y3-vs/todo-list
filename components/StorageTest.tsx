'use client';

import { useState } from 'react';
import { Task } from '@/types';

/**
 * StorageTest Component
 * Provides testing capabilities for local storage functionality
 * Only shown in development mode
 */
export function StorageTest() {
  const [testResults, setTestResults] = useState<string[]>([]);

  const addTestResult = (result: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${result}`]);
  };

  const testStorageAvailability = () => {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      addTestResult('✅ Storage available');
    } catch {
      addTestResult('❌ Storage unavailable');
    }
  };

  const testDataPersistence = () => {
    try {
      const testTasks: Task[] = [
        { id: 'test-1', description: 'Test task 1', completed: false, createdAt: Date.now() },
        { id: 'test-2', description: 'Test task 2', completed: true, createdAt: Date.now() },
      ];
      localStorage.setItem('test_tasks', JSON.stringify(testTasks));

      const retrieved = localStorage.getItem('test_tasks');
      if (retrieved) {
        const parsed = JSON.parse(retrieved);
        if (Array.isArray(parsed) && parsed.length === 2) {
          addTestResult('✅ Data persistence works');
        } else {
          addTestResult('❌ Data structure corrupted');
        }
      }
      localStorage.removeItem('test_tasks');
    } catch (error) {
      addTestResult(`❌ Persistence test failed: ${error}`);
    }
  };

  const testQuotaLimit = () => {
    try {
      const largeData = 'x'.repeat(1024 * 1024 * 5); // 5MB string
      localStorage.setItem('test_quota', largeData);
      localStorage.removeItem('test_quota');
      addTestResult('✅ Quota limit not reached');
    } catch (error: any) {
      if (error.name === 'QuotaExceededError' || error.code === 22) {
        addTestResult('⚠️ Quota limit reached (expected)');
      } else {
        addTestResult(`❌ Unexpected quota error: ${error}`);
      }
    }
  };

  const testDataValidation = () => {
    try {
      // Test invalid data
      localStorage.setItem('test_validation', 'invalid json');
      const retrieved = localStorage.getItem('test_validation');
      if (retrieved) {
        JSON.parse(retrieved); // Should fail
        addTestResult('❌ Should have failed validation');
      }
      localStorage.removeItem('test_validation');
    } catch {
      addTestResult('✅ Data validation works');
    }
  };

  const clearTestResults = () => {
    setTestResults([]);
  };

  const clearLocalStorage = () => {
    try {
      localStorage.clear();
      addTestResult('✅ Local storage cleared');
      // Reload the page to reflect changes
      setTimeout(() => window.location.reload(), 1000);
    } catch (error) {
      addTestResult(`❌ Failed to clear storage: ${error}`);
    }
  };

  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-lg max-w-sm">
      <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">Storage Tests</h3>
      <div className="space-y-2 mb-3">
        <button
          onClick={testStorageAvailability}
          className="w-full px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
        >
          Test Availability
        </button>
        <button
          onClick={testDataPersistence}
          className="w-full px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
        >
          Test Persistence
        </button>
        <button
          onClick={testQuotaLimit}
          className="w-full px-3 py-1 bg-yellow-500 text-white rounded text-sm hover:bg-yellow-600"
        >
          Test Quota
        </button>
        <button
          onClick={testDataValidation}
          className="w-full px-3 py-1 bg-purple-500 text-white rounded text-sm hover:bg-purple-600"
        >
          Test Validation
        </button>
        <button
          onClick={clearLocalStorage}
          className="w-full px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
        >
          Clear Local Storage
        </button>
        <button
          onClick={clearTestResults}
          className="w-full px-3 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600"
        >
          Clear Test Results
        </button>
      </div>
      {testResults.length > 0 && (
        <div className="max-h-32 overflow-y-auto">
          <div className="text-xs font-mono space-y-1">
            {testResults.slice(-5).map((result, index) => (
              <div key={index} className="text-gray-600 dark:text-gray-400">
                {result}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}