import React, { useState, useRef, useEffect } from "react";
import "./App.css";
import clickSound from "./assets/click.mp3";

function Calculator() {
  const [result, setResult] = useState("");
  const [display, setDisplay] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio(clickSound);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", isDarkMode);
  }, [isDarkMode]);

  const playSound = () => {
    if (isPlaying && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };

  const handleClick = (e) => {
    playSound();
    const value = e.target.value;

    if (value === "C") {
      setResult("");
      setDisplay("");
    } 
    else if (value === "x") {
      setResult(result.slice(0, -1));
    } 
    else if (value === "√") {
      if (result) {
        setDisplay(`√${result}`);
        setResult(Math.sqrt(Number(result)).toString());
      }
    } 
    else if (value === "%") {
      setResult((Number(result) / 100).toString());
    } 
    else if (value === "=") {
      try {
        const answer = eval(result);
        setDisplay(result + " =");
        setResult(answer.toString());
      } catch {
        setResult("Error");
      }
    } 
    else {
      setResult(result + value);
    }
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const toggleSound = () => setIsPlaying(!isPlaying);

  return (
    <div className={`app ${isDarkMode ? "dark" : "light"}`}>
      <div className="calculator">

        <div className="header">
          <h1>Calculator</h1>
          <div className="header-controls">
            <button className="sound-toggle" onClick={toggleSound}>
              {isPlaying ? "🔊" : "🔇"}
            </button>
            <button className="theme-toggle" onClick={toggleTheme}>
              {isDarkMode ? "☀️" : "🌙"}
            </button>
          </div>
        </div>

        <div className="calc-display">
          <div className="expression">{display}</div>
          <div className="result">{result || "0"}</div>
        </div>

        <div className="buttons">
          <button onClick={handleClick} value="C">AC</button>
          <button onClick={handleClick} value="√">√x</button>
          <button onClick={handleClick} value="%">%</button>
          <button onClick={handleClick} value="/">÷</button>

          <button onClick={handleClick} value="7">7</button>
          <button onClick={handleClick} value="8">8</button>
          <button onClick={handleClick} value="9">9</button>
          <button onClick={handleClick} value="*">×</button>

          <button onClick={handleClick} value="4">4</button>
          <button onClick={handleClick} value="5">5</button>
          <button onClick={handleClick} value="6">6</button>
          <button onClick={handleClick} value="-">−</button>

          <button onClick={handleClick} value="1">1</button>
          <button onClick={handleClick} value="2">2</button>
          <button onClick={handleClick} value="3">3</button>
          <button onClick={handleClick} value="+">+</button>

          <button onClick={handleClick} value="x">⌫</button>
          <button onClick={handleClick} value="0">0</button>
          <button onClick={handleClick} value=".">.</button>
          <button onClick={handleClick} value="=">=</button> 
        </div>

      </div>
    </div>
  );
}

export default Calculator;
