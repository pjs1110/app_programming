import { useState } from "react";
import Display from "./components/Display";
import Keypad from "./components/Keypad";
import History from "./components/History";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
      return;
    }
    if (value === "=") {
      try {
        // eslint-disable-next-line no-eval
        const result = eval(input).toString();
        setInput(result);
        setHistory((prev) => [`${input} = ${result}`, ...prev].slice(0, 5));
      } catch {
        setInput("Error");
      }
      return;
    }
    setInput((prev) => prev + value);
  };

  const clearHistory = () => setHistory([]);

  return (
    <div className="container">
      <h1>React 계산기</h1>
      <Display value={input || "0"} />
      {input === "Error" && (
        <p style={{ color: "red", marginTop: 4 }}>잘못된 수식입니다.</p>
      )}
      <Keypad onKey={handleClick} />
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:16}}>
        <h2 style={{ margin: 0 }}>계산 기록</h2>
        <button
          onClick={clearHistory}
          className="btn"
          style={{ width: "auto", padding: "0 12px", height: 36 }}
          aria-label="clear history"
          title="기록 초기화"
        >
          기록 초기화
        </button>
      </div>
      <History records={history} />
    </div>
  );
}

export default App;
