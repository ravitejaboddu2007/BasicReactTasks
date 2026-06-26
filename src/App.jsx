import { useState } from "react";
import { Counter } from "./components/counter";
import { ShowHideMsg } from "./components/showhidemsg";
import { CharacterCounter } from "./components/CharacterCounter";
import { BackgroundColor } from "./components/backgroundcolor";
import "./App.css";
export function App() {
  const [color, setColor] = useState("white");
  return (
    <div className="app" style={{ backgroundColor: color }}>
      <div className="task">
        <h2>Counter</h2>
        <Counter />
      </div>

      <div className="task">
        <h2>Show / Hide Message</h2>
        <ShowHideMsg />
      </div>

      <div className="task">
        <h2>Character Counter</h2>
        <CharacterCounter />
      </div>

      <div className="task">
        <h2>Background Color Changer</h2>
        <BackgroundColor onColorChange={setColor} />
      </div>
    </div>
  );
}
