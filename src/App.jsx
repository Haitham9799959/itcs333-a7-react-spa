import { useState, useEffect } from 'react';
import ItemList from './components/ItemList';
import ItemDetails from './components/ItemDetails';
import AddItemForm from './components/AddItemForm';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  // Fetch items from the API
  async function getItems() {
    try {
      setLoading(true);
      setError('');

      const response = await fetch('/api/items');

      if (response.status !== 200) {
        throw new Error('Failed to load items');
      }

      const data = await response.json();
      setItems(data);

    } catch (error) {
      setError('Error loading items. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  // Load items when the component starts
  useEffect(() => {
    getItems();
  }, []);

  // Add a new item
  async function addItem(name) {
    try {
      setError('');

      const response = await fetch('/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: name })
      });

      if (!response.ok) {
        throw new Error('Failed to add item');
      }

      const newItem = await response.json();

      // Refresh the list
      const listResponse = await fetch('/api/items');

      if (!listResponse.ok) {
        throw new Error('Failed to refresh items');
      }

      const updatedItems = await listResponse.json();

      // Include the new item if it is not already in the list
      const exists = updatedItems.some(
        item => item.id === newItem.id
      );

      if (!exists) {
        updatedItems.push(newItem);
      }

      setItems(updatedItems);

    } catch (error) {
      setError('Error adding item. Please try again.');
    }
  }

  return (
    <div>
      <h1>Items</h1>

      {loading && <p role="status">Loading items...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <>
          {selectedItem ? (
            <ItemDetails
              item={selectedItem}
              onBack={() => setSelectedItem(null)}
            />
          ) : (
            <>
              <ItemList
                items={items}
                onSelect={setSelectedItem}
              />

              <AddItemForm onAdd={addItem} />
            </>
          )}
        </>
      )}
    </div>
  );
}

export default App;
