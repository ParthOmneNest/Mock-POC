import { useStockStore } from "../store/useStockStore";

export function WatchlistDisplay() {
   const { watchLists, renameWatchList, deleteWatchList } = useStockStore();

  return (
    <div style={{ marginTop: '40px', padding: '20px', borderTop: '2px solid #eee' }}>
      <h2>Your Watchlists</h2>
      
      {watchLists.map(function(list) {
        return (
          <div key={list.id} style={{ marginBottom: '30px' }}>
            <h3 style={{ color: '#2563eb' }}>{list.name} ({list.stocks.length} stocks)</h3>
            
                       <div>
                                <button onClick={function() {
                                    const newName = prompt("Enter new name:", list.name);
                                    if (newName) renameWatchList(list.id, newName);
                                }}>Rename</button>
                                
                                <button onClick={function() {
                                    if (confirm("Delete this watchlist?")) deleteWatchList(list.id);
                                }} style={{ color: 'red', marginLeft: '10px' }}>Delete</button>
                            </div>

            {list.stocks.length === 0 ? (
              <p style={{ color: '#666' }}>No stocks in this list yet.</p>
            ) : (
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {list.stocks.map(function(stock) {
                  return (
                    <div key={stock.id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '4px' }}>
                      <strong>{stock.symbol}</strong> - ${stock.price.toFixed(2)}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
