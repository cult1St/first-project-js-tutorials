import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import React from 'react';
import { BrowserRouter as Router, Routes,Route } from 'react-router-dom';
import Home from './e-commerce/Home';
import Product from './e-commerce/Product';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products/:id' element={Product} />
      </Routes>
    </Router>
  );
}

export default App;
