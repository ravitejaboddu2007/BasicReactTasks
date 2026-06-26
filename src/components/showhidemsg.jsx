import { useState } from "react";
export function ShowHideMsg() {
  const [msg, setMsg] = useState("Show message");
  const [text, setText] = useState("HELLO");
  return (
    <>
      <button
        onClick={() => {
          const variable =
            msg === "Show message" ? "Hide message" : "Show message";
          setMsg(variable);
          setText(text === "HELLO" ? "" : "HELLO");
        }}
      >
        {msg}
      </button>
      <p>{text}</p>
    </>
  );
}
