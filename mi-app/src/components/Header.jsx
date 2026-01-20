import { Link } from 'react-router-dom';
import { Package, Home, ShoppingCart } from 'lucide-react';

function Header() {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <Package size={28} />
            <span className="text-xl font-bold">Mi Sistema POS</span>
          </Link>
          
          <nav className="flex gap-6">
            <Link 
              to="/" 
              className="flex items-center gap-2 hover:bg-blue-700 px-3 py-2 rounded transition"
            >
              <Home size={20} />
              <span>Inicio</span>
            </Link>
            <Link 
              to="/productos" 
              className="flex items-center gap-2 hover:bg-blue-700 px-3 py-2 rounded transition"
            >
              <ShoppingCart size={20} />
              <span>Productos</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;