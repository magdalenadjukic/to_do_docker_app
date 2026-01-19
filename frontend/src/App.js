import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

function App() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState('');

  useEffect(() => {
    axios.get('http://localhost:3001/items')
      .then(response => setItems(response.data))
      .catch(error => console.error('Error fetching items:', error));
  }, []);

  const addItem = (e) => {
    e.preventDefault();
    axios.post('http://localhost:3001/items', { text: newItem })
      .then(response => setItems([...items, response.data]))
      .catch(error => console.error('Error adding item:', error));
    setNewItem('');
  };

  const deleteItem = (id) => {
    axios.delete(`http://localhost:3001/items/${id}`)
      .then(() => setItems(items.filter(item => item._id !== id)))
      .catch(error => console.error('Error deleting item:', error));
  };

  const markAsBought = (id) => {
    setItems(items.map(item => 
      item._id === id ? { ...item, bought: !item.bought } : item
    ));
  };

  return (
    <div className="container">
      <header>To-do lista</header>
      <form onSubmit={addItem}>
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button type="submit">Dodaj obavezu</button>
      </form>
      <ul>
        {items.map(item => (
          <li key={item._id} className="item-item">
            <span className={item.bought ? 'bought' : ''}>{item.text}</span>
            <div className="buttons">
              <button onClick={() => deleteItem(item._id)}>Obriši</button>
              <button onClick={() => markAsBought(item._id)}>Završeno</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
