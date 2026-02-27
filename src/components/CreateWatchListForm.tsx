import React, { useState } from 'react';
import { useStockStore } from '../store/useStockStore';

export function CreateWatchListForm() {
  const [title, setTitle] = useState('');
  const createWatchList = useStockStore(function (s) {
    return s.createWatchList;
  });

  function handleSubmit(e: React.ChangeEvent) {
    e.preventDefault();
    if (title.trim().length > 0) {
      createWatchList(title);
      setTitle(''); 
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 flex gap-3">
      <input
        type="text"
        placeholder="New Watchlist Name"
        value={title}
        onChange={function (e) { setTitle(e.target.value); }}
        className="p-2 border border-blue-200 rounded-lg flex-1 outline-none focus:border-blue-500 transition-colors shadow-sm"
      />
      <button type="submit" className="p-2 px-6 bg-blue-600 text-white font-bold rounded-lg cursor-pointer hover:bg-blue-700 transition-colors border-none shadow-sm">
        Create List
      </button>
    </form>
  );
}

