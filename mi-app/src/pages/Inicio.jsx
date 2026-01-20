import { Link } from 'react-router-dom';
import { Package, TrendingUp, Users, DollarSign } from 'lucide-react';

function Inicio() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Bienvenido a tu Sistema POS
        </h1>
        <p className="text-lg text-gray-600">
          Gestiona tu inventario y ventas de forma simple y eficiente
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <Package className="text-blue-600 mb-4" size={48} />
          <h3 className="text-xl font-bold mb-2">Productos</h3>
          <p className="text-gray-600 mb-4">Gestiona tu catálogo de productos</p>
          <Link to="/productos" className="text-blue-600 hover:underline">
            Ver productos →
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <TrendingUp className="text-green-600 mb-4" size={48} />
          <h3 className="text-xl font-bold mb-2">Ventas</h3>
          <p className="text-gray-600 mb-4">Próximamente disponible</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <Users className="text-purple-600 mb-4" size={48} />
          <h3 className="text-xl font-bold mb-2">Clientes</h3>
          <p className="text-gray-600 mb-4">Próximamente disponible</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <DollarSign className="text-yellow-600 mb-4" size={48} />
          <h3 className="text-xl font-bold mb-2">Reportes</h3>
          <p className="text-gray-600 mb-4">Próximamente disponible</p>
        </div>
      </div>

      <div className="bg-blue-50 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Características principales</h2>
        <ul className="space-y-2 text-gray-700">
          <li>✅ Gestión completa de inventario</li>
          <li>✅ Búsqueda y filtros avanzados</li>
          <li>✅ Estadísticas en tiempo real</li>
          <li>✅ Interfaz intuitiva y moderna</li>
          <li>✅ Datos persistentes</li>
        </ul>
      </div>
    </div>
  );
}

export default Inicio;