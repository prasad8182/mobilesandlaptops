import React, { use } from 'react'
import useCallApi from './useCallApi'

const Welcome = () => {
  const mobiles = useCallApi(`http://localhost:5000/mobiles`)
  const laptops = useCallApi(`http://localhost:5000/laptops`)
  const enquiries =useCallApi(`http://localhost:5000/enquiries`)
  return (
    <div className="container d-flex flex-column justify-content-center align-items-center vh-100">
      <h2 className="text-center mb-5">Welcome to Admin Dashboard</h2>
      <div className="d-flex justify-content-center align-items-center gap-4 flex-wrap">
        <div className="card shadow-sm text-center" style={{ width: "12rem" }}>
          <div className="card-body">
            <h1 className="card-title text-primary">{mobiles.length}+</h1>
            <p className="card-text">Mobiles</p>
          </div>
        </div>
        <div className="card shadow-sm text-center" style={{ width: "12rem" }}>
          <div className="card-body">
            <h1 className="card-title text-success">{laptops.length}+</h1>
            <p className="card-text">Laptops</p>
          </div>
        </div>
        <div className="card shadow-sm text-center" style={{ width: "12rem" }}>
          <div className="card-body">
            <h1 className="card-title text-danger">{enquiries.length}+</h1>
            <p className="card-text">Enquires</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Welcome