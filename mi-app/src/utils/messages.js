// Utilidad para mostrar mensajes
export const showSuccessMessage = (message) => {
  alert(`✅ ${message}`);
};

export const showErrorMessage = (message) => {
  alert(`❌ Error: ${message}`);
};

export const showConfirmMessage = (message) => {
  return window.confirm(`⚠️ ${message}`);
};

// Para el futuro: puedes reemplazar alert() con librerías como:
// - react-toastify
// - react-hot-toast
// - sweetalert2