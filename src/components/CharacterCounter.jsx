import { useState } from "react";
export function CharacterCounter() {
  const [input, setInput] = useState("");
  return (
    <>
      <input
        onChange={(event) => {
          setInput(event.target.value);
        }}
      ></input>
      <p>Length of Input is {input.length}</p>
    </>
  );
}
