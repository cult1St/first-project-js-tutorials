import React from 'react'

const Categories = () => {
    return (
        <section className="container mt-5 pt-5">
            <h2 className="text-center mb-4">Shop by Categories</h2>
            <div className="row g-4">
                <div className="col-md-3 col-6">
                    <div className="category-card">
                        <img src="https://cdn-icons-png.flaticon.com/512/809/809957.png" />
                        <h5>Smartphones</h5>
                    </div>
                </div>
                <div className="col-md-3 col-6">
                    <div className="category-card">
                        <img src="https://cdn-icons-png.flaticon.com/512/1048/1048953.png" />
                        <h5>Laptops</h5>
                    </div>
                </div>
                <div className="col-md-3 col-6">
                    <div className="category-card">
                        <img src="https://cdn-icons-png.flaticon.com/512/3179/3179068.png" />
                        <h5>Accessories</h5>
                    </div>
                </div>
                <div className="col-md-3 col-6">
                    <div className="category-card">
                        <img src="https://cdn-icons-png.flaticon.com/512/2913/2913465.png" />
                        <h5>Gaming</h5>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Categories