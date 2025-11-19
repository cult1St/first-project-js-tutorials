import React, { useEffect, useState } from 'react'
import Product from './Product';

const Products = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('https://dummyjson.com/products')
            .then((response) => response.json())
            .then((data) => setProducts(data.products));
    }, []);
    return (
        <section className="container mt-5">
            <h2 className="text-center mb-4">Featured Products</h2>
            <div className="row g-4">
                {products.length > 0 ? products.map((product, key) => <Product key={key} product={product} />) : <div class="spinner-border" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>}
            </div>
        </section>
    )
}

export default Products