import React from 'react'

const Testimonials = () => {
  return (
    <section className="container mt-5">
        <h2 className="text-center mb-4">What Customers Say</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="testimonial-card text-center">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" />
              <p>
                “Fast delivery and top-quality products. I love their customer
                support!”
              </p>
              <h6>Michael O.</h6>
            </div>
          </div>
          <div className="col-md-4">
            <div className="testimonial-card text-center">
              <img src="https://randomuser.me/api/portraits/women/45.jpg" />
              <p>“Best tech store I’ve ever used. Affordable and reliable.”</p>
              <h6>Sandra K.</h6>
            </div>
          </div>
          <div className="col-md-4">
            <div className="testimonial-card text-center">
              <img src="https://randomuser.me/api/portraits/men/78.jpg" />
              <p>“My gaming PC arrived in perfect condition. Highly recommend!”</p>
              <h6>Kelvin T.</h6>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Testimonials