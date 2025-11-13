import React, { useEffect, useState } from 'react';
import { getFoods } from '../services/foods';
import { addLog, getLogsByDate } from '../services/logs';
// import React from "react";
import { useAuth } from "../context/AuthContext";

export default function LogFood() {
  const [foods, setFoods] = useState([]);
  const [selected, setSelected] = useState('');
  const [quantity, setQuantity] = useState(100);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [logs, setLogs] = useState([]);
  const [totals, setTotals] = useState({ totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0 });
  const { user, logout } = useAuth();


  const token = localStorage.getItem('ct_token');

  useEffect(() => {
    if (!token) return;
    const loadFoods = async () => {
      const f = await getFoods(token);
      setFoods(f);
      if (f[0]) setSelected(f[0]._id);
    };
    loadFoods();
  }, [token]);

  useEffect(() => {
    if (!token) return;
    const loadLogs = async () => {
      const res = await getLogsByDate(date, token);
      setLogs(res.logs);
      setTotals(res.totals);
    };
    loadLogs();
  }, [date, token]);

  const handleAddLog = async () => {
    if (!token) return alert('Login first');
    try {
      await addLog({ foodId: selected, date, quantity }, token);
      const res = await getLogsByDate(date, token);
      setLogs(res.logs);
      setTotals(res.totals);
      setQuantity(100);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const handleDelete = async (logId) => {
    if (!token) return;
    try {
      await fetch(`http://localhost:5000/api/logs/${logId}`, {
        method: 'DELETE',
        headers: { Authorization: 'Bearer ' + token }
      });
      const res = await getLogsByDate(date, token);
      setLogs(res.logs);
      setTotals(res.totals);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = async (logId, newQty) => {
    if (!token) return;
    try {
      await fetch(`http://localhost:5000/api/logs/${logId}`, {
        method: 'PUT',
        headers: {
          Authorization: 'Bearer ' + token,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ quantity: newQty })
      });
      const res = await getLogsByDate(date, token);
      setLogs(res.logs);
      setTotals(res.totals);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <header style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Welcome, {user?.name || user?.email}</h2>
        <button onClick={logout}>Logout</button>
      </header>
      <h2>Log Food</h2>
      <div className="card">
        <label>Date:</label>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        <label>Food:</label>
        <select value={selected} onChange={e => setSelected(e.target.value)}>
          {foods.map(f => (
            <option key={f._id} value={f._id}>
              {f.name} — {f.baseQuantity}
              {f.unit}
            </option>
          ))}
        </select>
        <label>Quantity:</label>
        <input type="number" value={quantity} onChange={e => setQuantity(Number(e.target.value))} />
        <button onClick={handleAddLog}>Add to Log</button>
      </div>

      <h3>Today's Logs</h3>
      <table border={1} cellPadding={5} style={{ marginTop: 12, borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Food</th>
            <th>Quantity</th>
            <th>Calories</th>
            <th>Protein</th>
            <th>Carbs</th>
            <th>Fat</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {logs.map(log => (
            <tr key={log._id}>
              <td>{log.foodId.name}</td>
              <td>
                <input
                  type="number"
                  value={log.quantity}
                  style={{
                    width: '70px',
                    textAlign: 'center',
                    padding: '4px',
                    boxSizing: 'border-box'
                  }}
                  onChange={e => handleEdit(log._id, Number(e.target.value))}
                />
              </td>
              <td>{log.totalCalories}</td>
              <td>{log.totalProtein}</td>
              <td>{log.totalCarbs}</td>
              <td>{log.totalFat}</td>
              <td>
                <button onClick={() => handleDelete(log._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Daily Totals</h3>
      <p>Calories: {totals.totalCalories}</p>
      <p>Protein: {totals.totalProtein}</p>
      <p>Carbs: {totals.totalCarbs}</p>
      <p>Fat: {totals.totalFat}</p>
    </div>
  );
}
