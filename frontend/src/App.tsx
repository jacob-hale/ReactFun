import './App.css';
import { useState } from 'react';

function GoButton() {
  const [goLevel, updateGo] = useState(1); // React Hook
  return (
    <>
      <button onClick={() => updateGo(goLevel * 2)}>GO!!!</button>
      <br />
      <br />
      <label>Amount of Go: {goLevel}</label>
    </>
  );
}

function App() {
  return (
    <>
      <GoButton />
    </>
  );
}

export default App;
