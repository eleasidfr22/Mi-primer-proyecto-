import API_CONFIG from '../config/apiConfig';

class ProductService {
  // Obtener todos los productos
  static async getAllProducts() {
    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PRODUCTS}`);
      
      if (!response.ok) {
        throw new Error('Error al obtener productos');
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error en getAllProducts:', error);
      throw error;
    }
  }

  // Crear producto
  static async createProduct(product) {
    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PRODUCTS}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });
      
      if (!response.ok) {
        throw new Error('Error al crear producto');
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error en createProduct:', error);
      throw error;
    }
  }

  // Actualizar producto
  static async updateProduct(id, product) {
    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PRODUCTS}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });
      
      if (!response.ok) {
        throw new Error('Error al actualizar producto');
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error en updateProduct:', error);
      throw error;
    }
  }

  // Eliminar producto
  static async deleteProduct(id) {
    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PRODUCTS}/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Error al eliminar producto');
      }
      
      return true;
    } catch (error) {
      console.error('Error en deleteProduct:', error);
      throw error;
    }
  }

  // Métodos para localStorage (mientras no tengas API real)
  static getProductsFromLocalStorage() {
    const products = localStorage.getItem('products');
    return products ? JSON.parse(products) : [];
  }

  static saveProductsToLocalStorage(products) {
    localStorage.setItem('products', JSON.stringify(products));
  }
}

export default ProductService;