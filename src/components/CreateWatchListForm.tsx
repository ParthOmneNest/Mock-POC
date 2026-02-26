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
    <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
      <input
        type="text"
        placeholder="New Watchlist Name"
        value={title}
        onChange={function (e) { setTitle(e.target.value); }}
        style={{ padding: '8px', border: '1px solid black' }}
      />
      <button type="submit" style={{ padding: '8px', marginLeft: '10px' }}>
        Create List
      </button>
    </form>
  );
}
