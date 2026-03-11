import './App.css';
import { useState } from 'react';
import GoButton from './GoButton';
import GoLabel from './GoLabel';

function App() {
  const [goLevel, updateGo] = useState(1); // React Hook
  const incrementGo = () => updateGo(goLevel * 2);

  return (
    <>
      <GoButton goButtonFunction={incrementGo} />
      <GoLabel numToDisplay={goLevel} />
    </>
  );
}

export default App;
