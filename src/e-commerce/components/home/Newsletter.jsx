import React from 'react'

const Newsletter = () => {
  return (
    <section className="newsletter container">
        <h2>Stay Updated</h2>
        <p>Join our newsletter to get the latest tech deals and updates.</p>
        <div className="input-group mt-3">
          <input
            type="email"
            className="form-control p-3"
            placeholder="Enter your email"
          />
          <button className="btn btn-tech">Subscribe</button>
        </div>
      </section>
  )
}

export default Newsletter