import React from 'react';
import ProductTableRow from './ProductTableRow';

const ProductTable = ({products, deleteProduct}) => {
  return (
    <table className='table table-bordered table-striped'>
        <thead>
            <tr>
                <th>S/N</th>
                <th>Product Name</th>
                <th>Product Amount</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {
                products.map((product, index) => <ProductTableRow index={index} product={product} deleteProduct={deleteProduct} />)
            }
        </tbody>
    </table>
  )
}

export default ProductTable;