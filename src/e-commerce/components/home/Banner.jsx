import React from 'react'

const Banner = () => {
  return (
    <section className="container deal-banner">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2>🔥 Mega Deal of the Week</h2>
            <p>
              Get up to <strong style={{ color: "#00aaff" }}>50% OFF</strong> on
              selected headphones &amp; accessories. Limited time only.
            </p>
            <a href="#" className="btn btn-tech">
              Grab Deal
            </a>
          </div>
          <div className="col-md-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
              width="70%"
            />
          </div>
        </div>
      </section>
  )
}

export default Banner