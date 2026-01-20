function App() {
  return (
    <div className="App">
      <h1>Mi Primera Página Web con React</h1>
      <p>¡Bienvenido a mi proyecto!</p>
    </div>
  )
}

import { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, X, Package } from 'lucide-react';
import ProductService from '../services/ProductService';
import { showSuccessMessage, showErrorMessage, showConfirmMessage } from '../utils/messages';

function Productos() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    stock: '',
    category: '',
    description: ''
  });

  // Cargar productos del localStorage al iniciar
  // Cargar productos de la API al iniciar
useEffect(() => {
  loadProducts();
}, []);

const loadProducts = async () => {
  try {
    const data = await ProductService.getAllProducts();
    setProducts(data);
  } catch (error) {
    showErrorMessage('Error al cargar productos');
    // Fallback a localStorage si falla la API
    const savedProducts = ProductService.getProductsFromLocalStorage();
    if (savedProducts.length > 0) {
      setProducts(savedProducts);
    }
  }
};

  // Guardar productos en localStorage cuando cambien
  useEffect(() => {
    if (products.length > 0) {
      ProductService.saveProductsToLocalStorage(products);
    }
  }, [products]);

  // Filtrar productos por búsqueda
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Abrir modal para agregar producto
  const handleAddNew = () => {
    setEditingProduct(null);
    setFormData({ name: '', price: '', stock: '', category: '', description: '' });
    setShowModal(true);
  };

  // Abrir modal para editar producto
  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      stock: product.stock,
      category: product.category,
      description: product.description || ''
    });
    setShowModal(true);
  };

  // Guardar producto (agregar o editar)
  const handleSubmit = async () => {
  if (!formData.name || !formData.price || !formData.stock || !formData.category) {
    showErrorMessage('Por favor completa todos los campos requeridos');
    return;
  }
  
  try {
    if (editingProduct) {
      // Editar producto existente
      await ProductService.updateProduct(editingProduct.id, formData);
      showSuccessMessage('Producto actualizado correctamente');
    } else {
      // Agregar nuevo producto
      await ProductService.createProduct(formData);
      showSuccessMessage('Producto agregado correctamente');
    }
    
    // Recargar productos
    await loadProducts();
    setShowModal(false);
    setFormData({ name: '', price: '', stock: '', category: '', description: '' });
  } catch (error) {
    showErrorMessage('Error al guardar el producto');
  }
};

  // Eliminar producto
const handleDelete = async (id) => {
  if (showConfirmMessage('¿Estás seguro de eliminar este producto?')) {
    try {
      await ProductService.deleteProduct(id);
      showSuccessMessage('Producto eliminado correctamente');
      await loadProducts();
    } catch (error) {
      showErrorMessage('Error al eliminar el producto');
    }
  }
};

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Package size={32} />
              <h1 className="text-3xl font-bold">Catálogo de Productos</h1>
            </div>
            <button
              onClick={handleAddNew}
              className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition flex items-center gap-2"
            >
              <Plus size={20} />
              Nuevo Producto
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Barra de búsqueda */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar por nombre o categoría..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <p className="text-gray-600 text-sm">Total Productos</p>
            <p className="text-2xl font-bold text-blue-600">{products.length}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <p className="text-gray-600 text-sm">Stock Total</p>
            <p className="text-2xl font-bold text-green-600">
              {products.reduce((sum, p) => sum + p.stock, 0)}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <p className="text-gray-600 text-sm">Valor Inventario</p>
            <p className="text-2xl font-bold text-purple-600">
              ${products.reduce((sum, p) => sum + (p.price * p.stock), 0).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Lista de productos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <Package size={64} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg">No se encontraron productos</p>
            </div>
          ) : (
            filteredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mt-1">
                      {product.category}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(product)}
                      className="text-blue-600 hover:bg-blue-50 p-2 rounded"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="text-red-600 hover:bg-red-50 p-2 rounded"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                
                {product.description && (
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                )}
                
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-2xl font-bold text-green-600">${product.price.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">Stock: {product.stock} unidades</p>
                  </div>
                  <div className={`px-3 py-1 rounded ${product.stock > 10 ? 'bg-green-100 text-green-800' : product.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                    {product.stock > 10 ? 'Disponible' : product.stock > 0 ? 'Poco stock' : 'Agotado'}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal para agregar/editar producto */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-2xl font-bold">
                {editingProduct ? 'Editar Producto' : 'Nuevo Producto'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre del producto *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Precio *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Stock *
                  </label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Categoría *
                </label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Ej: Electrónica, Ropa, Alimentos"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="Descripción opcional del producto"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  {editingProduct ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Productos;
