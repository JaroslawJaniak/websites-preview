import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import IndexUpload from "./components/indexUpload";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <IndexUpload></IndexUpload>
    </>
  );
}

export default App
