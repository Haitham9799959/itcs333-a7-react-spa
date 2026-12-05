import { useState } from 'react';

function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    const itemName = name.trim();

    if (itemName === '') {
      return;
    }

    await onAdd(itemName);

    setName('');
  }

  return (
    <div>
      <h2>Add New Item</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="itemName">Name:</label>

        <input
          type="text"
          id="itemName"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter item name"
          required
        />

        <button type="submit">
          Add Item
        </button>
      </form>
    </div>
  );
}

export default AddItemForm;
