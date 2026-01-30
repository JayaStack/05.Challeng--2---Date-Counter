import { useState } from "react";
import "./index.css";

function App() {
  return <Counter />;
}

export default App;

function Counter() {
  const [Step, SetStep] = useState(1);
  const [count, Setcount] = useState(0);
  const date = new Date();
  date.setDate(date.getDate() + count);
  return (
    <div>
      <div>
        <button onClick={() => SetStep((s) => s + 1)}> + </button>
        <span> Step :{Step}</span>
        <button onClick={() => SetStep((s) => s - 1)}> - </button>
      </div>
      <div>
        <button onClick={() => Setcount((c) => c + Step)}> + </button>
        <span> Count :{count}</span>
        <button onClick={() => Setcount((c) => c - Step)}> - </button>
      </div>
      <p>
        <span>
          {count === 0
            ? "Today is "
            : count > 0
            ? `${count} Days From Today is `
            : `${Math.abs(count)} Days ago was `}
        </span>
        <span>{date.toDateString()}</span>
      </p>
    </div>
  );
}
