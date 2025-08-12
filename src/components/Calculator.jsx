import React, { useState, useEffect } from "react";
import "./Calculator.css";
import { evaluate } from "mathjs"; // Safe expression evaluator

const Calculator = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);

  // Keyboard support
  useEffect(() => {
    const handleKey = (e) => {
      if (/[0-9+\-*/().]/.test(e.key)) {
        setInput((prev) => prev + e.key);
      } else if (e.key === "Enter") {
        e.preventDefault();
        handleEqual();
      } else if (e.key === "Backspace") {
        handleDelete();
      } else if (e.key === "Escape") {
        handleClear();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleClick = (val) => setInput((prev) => prev + val);
  const handleClear = () => setInput("");
  const handleDelete = () => setInput((prev) => prev.slice(0, -1));

  const handleEqual = () => {
    if (!input.trim()) return;
    try {
      const result = evaluate(input);
      setHistory((prev) => [...prev, `${input} = ${result}`]);
      setInput(String(result));
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calc-container d-flex justify-content-center align-items-center">
      <div className="calc-card shadow-lg p-4">
        <div className="calc-header">
          <h3>React Calculator</h3>
        </div>

        {/* Display */}
        <input
          className="form-control mb-3 text-end display-input"
          value={input}
          readOnly
          placeholder="0"
        />

        {/* Buttons */}
        <div className="button-grid">
          <button className="btn btn-danger" onClick={handleClear}>AC</button>
          <button className="btn btn-warning" onClick={handleDelete}>DEL</button>
          <button className="btn btn-primary" onClick={() => handleClick("(")}>(</button>
          <button className="btn btn-primary" onClick={() => handleClick(")")}>)</button>

          <button className="btn btn-light" onClick={() => handleClick("7")}>7</button>
          <button className="btn btn-light" onClick={() => handleClick("8")}>8</button>
          <button className="btn btn-light" onClick={() => handleClick("9")}>9</button>
          <button className="btn btn-primary" onClick={() => handleClick("/")}>÷</button>

          <button className="btn btn-light" onClick={() => handleClick("4")}>4</button>
          <button className="btn btn-light" onClick={() => handleClick("5")}>5</button>
          <button className="btn btn-light" onClick={() => handleClick("6")}>6</button>
          <button className="btn btn-primary" onClick={() => handleClick("*")}>×</button>

          <button className="btn btn-light" onClick={() => handleClick("1")}>1</button>
          <button className="btn btn-light" onClick={() => handleClick("2")}>2</button>
          <button className="btn btn-light" onClick={() => handleClick("3")}>3</button>
          <button className="btn btn-primary" onClick={() => handleClick("-")}>−</button>

          <button className="btn btn-light zero-btn" onClick={() => handleClick("0")}>0</button>
          <button className="btn btn-light" onClick={() => handleClick(".")}>.</button>
          <button className="btn btn-primary" onClick={() => handleClick("+")}>+</button>
          <button className="btn btn-success equal-btn" onClick={handleEqual}>=</button>
        </div>

        {/* History */}
        {history.length > 0 && (
          <div className="history">
            <h6>History</h6>
            <ul>
              {history.slice(-5).map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Calculator;
