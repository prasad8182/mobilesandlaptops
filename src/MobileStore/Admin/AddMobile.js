import axios from 'axios'
import React, { useState } from 'react'

const AddMobile = () => {
    const [mobile, setMobile] = useState({ name: '', brand: '', specs: '', price: '', image: '' ,description:'' })
    const changeData = (e) =>{
        // console.log(e.target.value); 
        setMobile({...mobile , [e.target.name]:e.target.value})  
    }
    const submitHandler=(e)=>{
        e.preventDefault()
        console.log(mobile); 
        
        axios.post(`http://localhost:5000/mobiles` , mobile)
        .then((res)=>{
            alert(`New Mobile Details are Added`)
        })
        .catch((err)=>{
            console.log(err);
            
        })
    }

    return (
        <div className='container p-5'>
            <div className='col-lg-6 p-5 mx-auto shadow text-center'>
                <h1 className='text-center'>Add Mobiles</h1>
                <form onSubmit={submitHandler}>
                    <input type='text' name='name' onChange={changeData} placeholder='Mobile Name' className='form-control mb-3' />
                    <input type='text' name='brand' onChange={changeData} placeholder='Mobile Brand' className='form-control mb-3' />
                    <input type='text' name='specs' onChange={changeData} placeholder='Mobile Ram | Storage | Specification' className='form-control mb-3' />
                    <input type='number' name='price' onChange={changeData} placeholder='Mobile Price' className='form-control mb-3' />
                    <input type='path' name='image' onChange={changeData} placeholder='Mobile Image Path' className='form-control mb-3' />
                    <textarea rows={5} cols={30} name='description' onChange={changeData} placeholder='Mobile Description' className='form-control mb-3'></textarea>
                    <input type='submit' className='form-control btn btn-danger' />
                </form>
            </div>

        </div>
    )
}

export default AddMobile