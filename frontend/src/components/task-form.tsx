'use client';

import React, { useState } from 'react';

// Hook ke bajaye hum dashboard se function mangwa rahe hain
interface TaskFormProps {
  onAddTask: (title: string) => Promise<void>;
  loading?: boolean;
}

export function TaskForm({ onAddTask, loading }: TaskFormProps) {
  const [description, setDescription] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    await onAddTask(description);
    setDescription(''); // Input clear kar dega
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-grow p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
        disabled={loading}
      />
      <button
        type="submit"
        className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        disabled={loading}
      >
        {loading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
}