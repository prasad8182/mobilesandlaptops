import axios from "axios";
import React, { use, useEffect, useState } from "react";
import { Link } from "react-router-dom";
const Mobiles = () => {
    const [data, setData] = useState([])
    const [filteredData, setFiltered] = useState([])
    const [sort, setSort] = useState([])
    useEffect(() => {
        axios.get(`http://localhost:5000/mobiles`)
            .then((res) => {
                let sample;
                if (filteredData === '') {
                    sample = res.data;
                }
                else {
                    sample = res.data.filter((mobile) => {
                        return mobile.brand === filteredData
                    });
                }

                if (sort === 'low-high') {
                    sample = sample.sort((low, high) => low.price - high.price)
                }
                else if(sort === 'high-low'){
                    sample=sample.sort((low,high)=>high.price - low.price)
                }
                else if(sort === 'newest'){
                    sample=sample.sort((old,latest)=>latest.id-old.id)
                }
                setData(sample)
                // if (filteredData === '') {
                //     setData(res.data)
                // }
                // else {
                //    const sample = res.data.filter((mobile) => {
                //         return mobile.brand === filteredData
                //     })
                //     setData(sample)
                // }
                
            })

            .catch((err) => {
                console.log(err.message);
            })
    })

    return (
        <section className="container my-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="mb-0">Explore Our Mobiles</h2>
                <div className="d-flex gap-3">
                    <select className="form-select" onChange={(e) => setFiltered(e.target.value)}>
                        <option value="">All Brands</option>
                        <option value="Samsung">Samsung</option>
                        <option value="Apple">Apple</option>
                        <option value="OnePlus">OnePlus</option>
                        <option value="Realme">Realme</option>
                        <option value="Poco">Poco</option>
                        <option value="Oppo">Oppo</option>
                        <option value="Motorola">Motorola</option>
                        <option value="Nothing">Nothing</option>
                    </select>
                    <select className="form-select" onChange={(e) => setSort(e.target.value)}>
                        <option value="">Sort by</option>
                        <option value="low-high">Price: Low to High</option>
                        <option value="high-low">Price: High to Low</option>
                        <option value="newest">Newest First</option>
                    </select>
                </div>
            </div>

            <div className="row g-4">
                {data.map((mobile, index) => {
                    return (
                        <div className="col-md-4 col-lg-3" key={index}>
                            <div className="card h-100 shadow-sm">
                                <img src={mobile.img} className="card-img-top" alt={mobile.name} />
                                <div className="card-body">
                                    <h5 className="card-title">{mobile.name}</h5>
                                    <p className="card-text text-muted">{mobile.specs}</p>
                                    <p className="fw-bold">{mobile.price}</p>
                                    <p>{mobile.description}</p>
                                    <Link to={`/mobileDetails/${mobile.id}`} className="btn btn-outline-primary w-100">View Details</Link>
                                </div>
                            </div>
                        </div>
                    )
                })
                }
            </div>
        </section>
    );
};

export default Mobiles;