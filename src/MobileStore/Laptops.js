import axios from 'axios'
import React, { useEffect, useState } from 'react'
import laptopimg from "./assests/l1.webp"

import { Link } from 'react-router-dom'

const Laptops = () => {
    const [data, setData] = useState([])

    useEffect(() => {
        axios.get(`http://localhost:5000/laptops`)
            .then((res) => {
                setData(res.data)
            })
            .catch((err) => {
                console.log(err.message);

            })
    })
    return (
        <section className='container my-5'>
            <div className='d-flex justify-content-between align-items-center mb-4'>
                <h2 className='mb-0'>Explore Our Laptops</h2>
                <div className='d-flex gap-3'>
                    <select className='form-select'>
                        <option value=''>Filter by Brand</option>
                        <option value='HP'>HP</option>
                        <option value='Dell'>Dell</option>
                        <option value='Lenovo'>Lenovo</option>
                        <option value='Asuss'>Asuss</option>
                        <option value='Accer'>Accer</option>
                    </select>
                    <select className='form-select'>
                        <option value=''>Sort By</option>
                        <option value="low-high">Price: Low to High</option>
                        <option value="high-low">Price: High to Low</option>
                        <option value="newest">Newest First</option>
                    </select>
                </div>
            </div>
            <div className='row g-4'>
                {
                    data.map((laptop, index) => {
                        return (
                            <div className='col-md-4 col-lg-3' key={index}>
                                <div className='card h-100 shadow'>
                                    <img src={laptopimg}     />
                                    <div className='card-body'>
                                        <h5 className='card-title'>{laptop.name} | {laptop.brand} | {laptop.ram} | {laptop.processor} | {laptop.storage} |  </h5>
                                        {/* <p className='card-text'>-{laptop.os} </p>
                                        <p className='card-text'>-{laptop.graphics} </p>
                                        <p className='card-text'>-{laptop.display} </p>
                                        <p className='card-text text-muted'>-{laptop.warranty} </p> */}
                                        <p className='card-text text-bg-success'><i className="bi bi-fire text-danger"></i>{laptop.offers} </p>
                                        <button className='lapisbutton mb-4'>Get this for <i className="bi bi-currency-rupee"></i>{laptop.price} only/-</button>
                                        <Link className="btn btn-outline-primary w-100">View Details</Link>

                                    </div>
                                </div>
                            </div>
                        )
                    })
                }

            </div>

        </section>
    )
}

export default Laptops