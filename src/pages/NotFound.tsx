import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-600 mb-6">
          Stránka nebyla nalezena
        </h2>
        <p className="text-gray-500 mb-8">
          Omlouváme se, ale požadovaná stránka neexistuje.
        </p>
        <Link 
          to="/" 
          className="btn-primary px-6 py-3 text-lg"
        >
          ← Zpět na hlavní stránku
        </Link>
      </div>
    </div>
  );
};

export default NotFound; // ← export default