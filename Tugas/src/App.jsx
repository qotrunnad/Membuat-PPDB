import { useState } from 'react'
import LandingPage from './component/LandingPage'
import { Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Routes>
      <Route path="/" element={<LandingPage/>}></Route>
     </Routes>
    </>
  )
}

export default App
