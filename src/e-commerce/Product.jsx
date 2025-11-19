import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import './Product.css'

const Product = () => {
    return (
        <>

            <Header />
            <div className="container mt-5 mb-5">
                <div className="row g-5">
                    {/* LEFT: PRODUCT IMAGES */}
                    <div className="col-lg-6">
                        <img
                            id="mainProductImage"
                            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
                            className="img-fluid main-img mb-3"
                            alt="Product"
                        />
                        <div className="d-flex gap-3">
                            <img
                                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
                                className="thumb-img"
                                onclick="changeImage(this.src)"
                                alt='Text'
                            />
                            <img
                                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
                                className="thumb-img"
                                onclick="changeImage(this.src)"
                                alt='Text'
                            />
                            <img
                                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
                                className="thumb-img"
                                onclick="changeImage(this.src)"
                                alt='Text'
                            />
                            <img
                                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
                                className="thumb-img"
                                onclick="changeImage(this.src)"
                                alt='Text'
                            />
                        </div>
                    </div>
                    {/* RIGHT: PRODUCT CONTENT */}
                    <div className="col-lg-6 mt-5 px-2">
                        <h2 className="product-title mt-5">
                            Premium Wireless Noise Cancelling Headset
                        </h2>
                        <div className="rating mt-2 mb-3">
                            <i className="bi bi-star-fill" />
                            <i className="bi bi-star-fill" />
                            <i className="bi bi-star-fill" />
                            <i className="bi bi-star-fill" />
                            <i className="bi bi-star-half" />
                            <span className="ms-2 text-secondary">(412 reviews)</span>
                        </div>
                        <h3 className="product-price">$249.99</h3>
                        <p className="mt-3 text-secondary">
                            Experience clarity, comfort, and premium sound. Perfect for gaming,
                            work, videos, calls and music. Built with AI-enhanced noise
                            cancellation.
                        </p>
                        <div className="mt-4">
                            <button className="btn btn-tech">Add to Cart</button>
                            <button className="btn btn-outline-light ms-2 px-4 py-2">
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>
                {/* SPECIFICATIONS */}
                <div className="spec-box mt-5">
                    <h4 className="fw-bold mb-3 text-white">Specifications</h4>
                    <ul className="list-unstyled text-secondary">
                        <li>• Bluetooth 5.3</li>
                        <li>• Battery Life: 30 hours</li>
                        <li>• AI Noise Cancellation</li>
                        <li>• USB-C Fast Charging</li>
                        <li>• Comfortable Memory Foam Cushions</li>
                    </ul>
                </div>
                {/* REVIEWS SECTION */}
                <h3 className="fw-bold mt-5">Customer Reviews</h3>
                <div className="review-box mt-3">
                    <h6 className="fw-bold text-white">Temidayo Ogunjimi</h6>
                    <p className="text-secondary mb-1">
                        “Amazing quality. Noise cancellation is on another level!”
                    </p>
                </div>
                <div className="review-box mt-3">
                    <h6 className="fw-bold text-white">James Alex</h6>
                    <p className="text-secondary mb-1">
                        “Battery lasted the whole week. Highly recommended.”
                    </p>
                </div>
            </div>

            <Footer />
        </>
    )
}

export default Product