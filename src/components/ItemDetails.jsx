function ItemDetails({ item, onBack }) {
  return (
    <div>
      <h2>Item Details</h2>

      <p>Name: {item.name}</p>

      <p>Price: ${item.price}</p>

      <button type="button" onClick={onBack}>
        Back to List
      </button>
    </div>
  );
}

export default ItemDetails;
