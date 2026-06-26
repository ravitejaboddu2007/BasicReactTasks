import { useState } from "react";
export function Counter() {
  const [count, setCount] = useState(0);
  const [totalclicks, setTotalclicks] = useState(0);

  return (
    <>
      <button
        onClick={() => {
          setCount(count + 1);
          setTotalclicks(totalclicks + 1);
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          setCount(count - 1);
          setTotalclicks(totalclicks + 1);
        }}
      >
        Decrement
      </button>
      <button
        onClick={() => {
          setCount(0);
          setTotalclicks(0);
        }}
      >
        Reset
      </button>
      <p>{count}</p>
      <p>total clicks:{totalclicks}</p>
      <p>
        {count > 0
          ? "counter is positive"
          : count < 0
            ? "counter is negative"
            : "counter is zero"}
      </p>
      <p>{count % 2 === 0 ? "counter is even" : "counter is odd"}</p>
    </>
  );
}
