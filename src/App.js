// src/App.js
import React, { useState } from 'react';
import './App.css';

function App() {
  const [result, setResult] = useState(0);
  const [input, setInput] = useState('');

  const handleNumber = (e) => {
    setInput(input + e.target.innerText);
  };

  const add = () => {
    setResult(result + Number(input));
    setInput('');
  };

  const subtract = () => {
    setResult(result - Number(input));
    setInput('');
  };

  const multiply = () => {
    setResult(result * Number(input || 1)); // if input empty, multiply by 1
    setInput('');
  };

  const divide = () => {
    if (Number(input) === 0) {
      alert("Error: Division by zero is not allowed!");
      setInput('');
      return;
    }
    setResult(result / Number(input));
    setInput('');
  };

  const resetInput = () => {
    setInput('');
  };

  const resetResult = () => {
    setResult(0);
    setInput('');
  };

  return (
    <div className="App">
      <div className="calculator">
        <h1 style={{ color: 'white', textAlign: 'center', marginBottom: '10px' }}>
          React Calculator
        </h1>

        <div className="result">{result}</div>

        <input
          type="text"
          value={input}
          placeholder="Enter a number"
          className="input-field"
          readOnly
        />

        <div className="buttons">
          <button className="reset ac" onClick={resetResult}>
            AC
          </button>
          <button className="reset" onClick={resetInput}>
            C
          </button>
          <button className="operator" onClick={divide}>
            ÷
          </button>

          <button className="number" onClick={handleNumber}>7</button>
          <button className="number" onClick={handleNumber}>8</button>
          <button className="number" onClick={handleNumber}>9</button>
          <button className="operator" onClick={multiply}>
            ×
          </button>

          <button className="number" onClick={handleNumber}>4</button>
          <button className="number" onClick={handleNumber}>5</button>
          <button className="number" onClick={handleNumber}>6</button>
          <button className="operator" onClick={subtract}>
            −
          </button>

          <button className="number" onClick={handleNumber}>1</button>
          <button className="number" onClick={handleNumber}>2</button>
          <button className="number" onClick={handleNumber}>3</button>
          <button className="operator" onClick={add}>
            +
          </button>

          <button className="number" style={{ gridColumn: 'span 2' }} onClick={handleNumber}>
            0
          </button>
          <button className="number" onClick={handleNumber}>.</button>
          <button className="equals" onClick={add}>
            =
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;