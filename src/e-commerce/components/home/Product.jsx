import React from 'react'

const Product = ({ key, product }) => {
    return (
        <div key={key} className="col-md-3 col-6">
            <div className="product-card">
                <img src={product?.thumbnail} alt={product?.title} />
                <h5>{product?.title}</h5>
                <p className="price">${product?.price}</p>
                <button className="btn btn-primary">Add to Cart</button>
            </div>
        </div>
    )
}

export default Product