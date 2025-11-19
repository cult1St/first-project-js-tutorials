import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import ProductTable from './components/ProductTable';
import AddProductForm from './components/AddProductForm';


function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Samsung Z Fold",
      amount: 1000000
    },
    {
      id: 2,
      name: "Iphone XR",
      amount: 250000
    },
  ]);
  const addProduct = ({name, amount}) => {
    const lastProduct = products[products.length - 1];
    const newId = Number(lastProduct.id || 0) + 1;
    setProducts([...products, {id:newId, name, amount}]);
  }
  const deleteProduct = (id) => {
    const newProducts = products.filter((product) => product.id !== id);
    setProducts(newProducts);
  }
  return (
    <div className='container'>
      <div className='row mb-2 p-5'>
        <div className='col'>
          <ProductTable products={products} deleteProduct={deleteProduct} />
        </div>
      </div>
      <div className='row mb-2 p-5'>
        <div className='col'>
          <AddProductForm createProduct={addProduct} />
        </div>
      </div>
    </div>
  );
}

export default App;
