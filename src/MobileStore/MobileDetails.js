import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import SendEnquiryForm from './SendEnquiryForm'

const MobileDetails = () => {
    const [details, setDetails] = useState({})

    const { id } = useParams()

    useEffect(() => {
        axios.get(`http://localhost:5000/mobiles/${id}`)
            .then((res) => {
                setDetails(res.data)
            })
            .catch((err) => {
                console.log(err);

            })
    })
    return (
        <div className='container p-5'>
            <div className='row'>
                <div className='col-lg-6 p-5'>
                    <div className='card'>
                        <div className='card-body'>
                            <div className='row'>
                                <div className='col-6'>
                                    <img src={details.path} />
                                </div>
                                <div className='col-6'>
                                    <h3>{details.name}</h3>
                                    <p>{details.brand}</p>
                                    <h5>{details.specs} </h5>
                                    <button className='btn btn-primary'>Get it for &#8377;{details.price}</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='col-lg-6 '>
                    <h2>Enquiry Now</h2>
                    <SendEnquiryForm />
                </div>
            </div>
            <div>
                <p>{details.description}</p>
            </div>
        </div>
    )
}

export default MobileDetails