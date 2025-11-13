import React, { useState, useEffect } from 'react';
import { createFood, getFoods } from '../services/foods';
import axios from 'axios';

export default function AddFood() {
  const [name, setName] = useState('');
  const [baseQuantity, setBaseQuantity] = useState(100);
  const [unit, setUnit] = useState('g');
  const [calories, setCalories] = useState(0);
  const [protein, setProtein] = useState(0);
  const [carbs, setCarbs] = useState(0);
  const [fat, setFat] = useState(0);

  const [foods, setFoods] = useState([]);
  const [editingFoodId, setEditingFoodId] = useState(null); // null = adding, otherwise editing

  const token = localStorage.getItem('ct_token');

  useEffect(() => {
    const loadFoods = async () => {
      if (!token) return;
      try {
        const data = await getFoods(token);
        setFoods(data);
      } catch (err) {
        console.error(err);
      }
    };
    loadFoods();
  }, [token]);

  const resetForm = () => {
    setName('');
    setBaseQuantity(100);
    setUnit('g');
    setCalories(0);
    setProtein(0);
    setCarbs(0);
    setFat(0);
    setEditingFoodId(null);
  };

  const handleSubmit = async () => {
    if (!token) return alert('Login first');

    const payload = { name, baseQuantity, unit, calories, protein, carbs, fat };

    try {
      if (editingFoodId) {
        const res = await axios.put(`http://localhost:5000/api/foods/${editingFoodId}`, payload, {
          headers: { Authorization: 'Bearer ' + token }
        });
        setFoods(foods.map(f => f._id === editingFoodId ? res.data : f));
        alert('Food updated');
      } else {
        const res = await createFood(payload, token);
        setFoods([...foods, res]);
        alert('Food added: ' + res.name);
      }
      resetForm();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const handleDelete = async (foodId) => {
    if (!token) return alert('Login first');
    if (!window.confirm('Are you sure you want to delete this food?')) return;

    try {
      await axios.delete(`http://localhost:5000/api/foods/${foodId}`, {
        headers: { Authorization: 'Bearer ' + token }
      });
      setFoods(foods.filter(f => f._id !== foodId));
      if (editingFoodId === foodId) resetForm();
      alert('Food deleted');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const handleEdit = (food) => {
    setEditingFoodId(food._id);
    setName(food.name);
    setBaseQuantity(food.baseQuantity);
    setUnit(food.unit);
    setCalories(food.calories);
    setProtein(food.protein);
    setCarbs(food.carbs);
    setFat(food.fat);
  };

  return (
    <div>
      <h2>{editingFoodId ? 'Edit Food' : 'Add Food'}</h2>
      <div className="card">
        <div>
          <label>Food Name:</label>
          <input value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div>
          <label>Base Quantity:</label>
          <input type="number" value={baseQuantity} onChange={e => setBaseQuantity(Number(e.target.value))} />
        </div>
        <div>
          <label>Unit:</label>
          <select value={unit} onChange={e => setUnit(e.target.value)}>
            <option value="g">g</option>
            <option value="ml">ml</option>
          </select>
        </div>
        <div>
          <label>Calories:</label>
          <input type="number" value={calories} onChange={e => setCalories(Number(e.target.value))} />
        </div>
        <div>
          <label>Protein (g):</label>
          <input type="number" value={protein} onChange={e => setProtein(Number(e.target.value))} />
        </div>
        <div>
          <label>Carbs (g):</label>
          <input type="number" value={carbs} onChange={e => setCarbs(Number(e.target.value))} />
        </div>
        <div>
          <label>Fat (g):</label>
          <input type="number" value={fat} onChange={e => setFat(Number(e.target.value))} />
        </div>
        <button onClick={handleSubmit}>{editingFoodId ? 'Update Food' : 'Save Food'}</button>
        {editingFoodId && <button onClick={resetForm} style={{ marginLeft: '5px' }}>Cancel</button>}
      </div>

      <h3>Existing Foods</h3>
      {foods.length === 0 && <p>No foods added yet.</p>}
      {foods.map(f => (
        <div key={f._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', margin: '5px 0', padding: '5px' }}>
          <div>
            <strong>{f.name}</strong> — {f.baseQuantity}{f.unit} — {f.calories} kcal — P:{f.protein} C:{f.carbs} F:{f.fat}
          </div>
          <div>
            <button onClick={() => handleEdit(f)} style={{ marginRight: '5px' }}>Edit</button>
            <button onClick={() => handleDelete(f._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
