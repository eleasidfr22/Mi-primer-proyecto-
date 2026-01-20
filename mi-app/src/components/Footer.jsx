function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">
            © {currentYear} Mi Sistema POS. Todos los derechos reservados.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="text-sm hover:text-blue-400 transition">
              Términos
            </a>
            <a href="#" className="text-sm hover:text-blue-400 transition">
              Privacidad
            </a>
            <a href="#" className="text-sm hover:text-blue-400 transition">
              Contacto
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;