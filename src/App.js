import {BrowserRouter, Routes, Route} from 'react-router-dom'
import NotFound from './components/NotFound'
import './App.css'
import Header from './components/Header'
import Home from './components/Home'
import About from './components/About'

const App = () => (
  <div className="app-container">
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path='*' element={<NotFound/>} />
      </Routes>
    </BrowserRouter>
  </div>
)

export default App
