import React from 'react'

const ProductTableRow = ({index, product, deleteProduct}) => {
  return (
    <tr index={index}>
        <td>{product.id}</td>
        <td>{product.name}</td>
        <td>{product.amount}</td>
        <td>
            <button className='btn btn-sm btn-info mb-2'>Edit</button>
            <button onClick={() => {deleteProduct(product.id)}} className='btn btn-sm btn-danger mb-2'>Delete</button>
        </td>
    </tr>
  )
}

export default ProductTableRow