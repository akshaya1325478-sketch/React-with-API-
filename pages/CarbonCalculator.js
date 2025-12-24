import React, { useState } from 'react';

function CarbonCalculator() {
  const [miles, setMiles] = useState('');
  const [result, setResult] = useState(null);

  const calculate = (e) => {
    e.preventDefault();
    const emission = parseFloat(miles) * 0.411; // Approximate kg CO2 per mile
    setResult(emission.toFixed(2));
  };

  return (
    <div className="page calculator calculator-bg">
      <div className="content-box">
        <h2>Carbon Footprint Calculator</h2>
        <form onSubmit={calculate}>
          <input
            type="number"
            placeholder="Miles traveled by car"
            value={miles}
            onChange={(e) => setMiles(e.target.value)}
            required
          />
          <button type="submit">Calculate</button>
        </form>
        {result && <p>Your carbon footprint: {result} kg CO₂</p>}
      </div>
    </div>
  );
}

export default CarbonCalculator;
