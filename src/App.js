import { useState } from "react";
import User from "./user";

function App() {
  const [name, setName] = useState("Oumayma");
  const [age, setAge] = useState(22);

  return (
    <div>
      <h1>React Debug App</h1>
      <User name={name} age={age} />
      <button onClick={() => setAge(age + 1)}>
        زيد العمر
      </button>
    </div>
  );
}

export default App;
