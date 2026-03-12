import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Hotel from './components/hotel'

function App() {
  return (
      <BrowserRouter>
      <Routes>
        <Route path="/hotel" element={<Hotel />}></Route>
      </Routes>      
      </BrowserRouter>
  )
}

export default App
