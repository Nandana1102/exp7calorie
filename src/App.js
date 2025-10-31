import React, { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [breakfast, setBreakfast] = useState('');
  const [lunch, setLunch] = useState('');
  const [dinner, setDinner] = useState('');
  const [snacks, setSnacks] = useState('');
  const [total, setTotal] = useState(null);
  const [remaining, setRemaining] = useState(null);

  const handleCalculate = () => {
    if (!name || !goal || !breakfast || !lunch || !dinner || !snacks) {
      alert('Please fill in all fields!');
      return;
    }

    const goalVal = parseFloat(goal);
    const b = parseFloat(breakfast);
    const l = parseFloat(lunch);
    const d = parseFloat(dinner);
    const s = parseFloat(snacks);

    if ([goalVal, b, l, d, s].some(v => isNaN(v) || v < 0)) {
      alert('All calorie values must be positive numbers!');
      return;
    }

    const totalCalories = b + l + d + s;
    const remainingCalories = goalVal - totalCalories;

    setTotal(totalCalories);
    setRemaining(remainingCalories);
  };

  return (
    <div className="container">
      <h1>Calorie Tracker App</h1>

      <input type="text" placeholder="Name" value={name}
        onChange={(e) => setName(e.target.value)} />

      <input type="number" placeholder="Daily Calorie Goal" value={goal}
        onChange={(e) => setGoal(e.target.value)} />

      <input type="number" placeholder="Breakfast Calories" value={breakfast}
        onChange={(e) => setBreakfast(e.target.value)} />

      <input type="number" placeholder="Lunch Calories" value={lunch}
        onChange={(e) => setLunch(e.target.value)} />

      <input type="number" placeholder="Dinner Calories" value={dinner}
        onChange={(e) => setDinner(e.target.value)} />

      <input type="number" placeholder="Snacks Calories" value={snacks}
        onChange={(e) => setSnacks(e.target.value)} />

      <button onClick={handleCalculate}>Calculate Calories</button>

      {total !== null && (
        <div className="results">
          <h3>Results</h3>
          <p><b>Name:</b> {name}</p>
          <p><b>Daily Goal:</b> {goal}</p>
          <p><b>Total Consumed:</b> {total}</p>
          <p>
            <b>Remaining:</b> {remaining}{' '}
            {remaining < 0 ? (
              <span className="warning">You exceeded your daily goal!</span>
            ) : (
              <span className="success">You are within your goal!</span>
            )}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
