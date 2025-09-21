import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import ItemListContainer from './components/ItemListContainer'
import ItemDetailContainer from './components/ItemDetailContainer'
import NotFound from './components/NotFound'

function App() {
  return (
    <Router>
      <NavBar/>    
      <Routes>
        <Route path="/" element={<ItemListContainer mensaje="Bienvenidos a Identika" />} />
        <Route path="/category/:type" element={<ItemListContainer mensaje="Productos" />} />
        <Route path="/item/:id" element={<ItemDetailContainer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}

export default App
