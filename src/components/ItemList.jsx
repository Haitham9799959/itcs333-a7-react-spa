
function ItemList({ items, onSelect }) {
  return (
    <div>
      <h2>Items List</h2>

      {items.length === 0 ? (
        <p>No items found.</p>
      ) : (
        <ul>
          {items.map(item => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelect(item)}
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ItemList;
