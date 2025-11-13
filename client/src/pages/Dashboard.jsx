import React, { useEffect, useState } from 'react';
import { getLogsByDate } from '../services/logs';

export default function Dashboard(){
  const [date,setDate]=useState(new Date().toISOString().slice(0,10));
  const [totals,setTotals]=useState(null);
  const [logs,setLogs]=useState([]);

  useEffect(()=>{
    const load = async () => {
      const token = localStorage.getItem('ct_token');
      if (!token) return;
      const res = await getLogsByDate(date, token);
      setTotals(res.totals);
      setLogs(res.logs);
    };
    load();
  }, [date]);

  return (
    <div>
      <h2>Dashboard</h2>
      <label>Date</label>
      <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
      <div className="card">
        <h3>Totals</h3>
        <p>Calories: {totals ? totals.totalCalories : 0}</p>
        <p>Protein: {totals ? totals.totalProtein : 0}</p>
        <p>Carbs: {totals ? totals.totalCarbs : 0}</p>
        <p>Fat: {totals ? totals.totalFat : 0}</p>
      </div>
      <div className="card">
        <h3>Logs</h3>
        {logs.length===0 && <p>No logs for this date</p>}
        <ul>
          {logs.map(l=> (
            <li key={l._id}>
              {l.quantity} — {l.foodId?.name || 'food'} = {l.totalCalories} kcal
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
