import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';

// Main App component with routing
function App() {
  return (
    <Router>
      <Routes>
        {/* Products listing page */}
        <Route path="/" element={<ProductsPage />} />
        
        {/* Product details page */}
        <Route path="/product/:id" element={<ProductDetailsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
