import '../css/NavBar.css'
import { Link } from 'react-router-dom'
import CartWidgetIcons from './CartWidgetIcons'

const NavBar = () => {
  const categories = [
    { name: 'Serigrafía', path: 'serigrafia' },
    { name: 'Bordado', path: 'bordado' },
    { name: 'Grabado láser', path: 'grabado laser' }
  ]

  return (
    <nav className="navbar navbar-expand custom-navbar">
      <div className="container">
        {/* Logo */}
        <Link to="/" className="navbar-brand">
          <img className="logo-nav" src="./public/identika_w.png" alt="Identika Logo" />
        </Link>

        {/* Enlaces de navegación */}
        <div className="navbar-nav mx-auto">
          <Link className="nav-link" to="/">Todos los productos</Link>
          {categories.map((category) => (
            <Link 
              key={category.path} 
              className="nav-link" 
              to={`/category/${category.path}`}
            >
              {category.name}
            </Link>
          ))}
        </div>

        {/* Carrito */}
        <div className="navbar-nav">
          <CartWidgetIcons />
        </div>
      </div>
    </nav>
  )
}

export default NavBar