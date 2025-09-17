import axios from 'axios'
import React, { useState } from 'react'

const AddLoptop = () => {
  const [laptop, setLaptop] = useState({ name: '', brand: '', processor: '', ram: '', storage: '', graphics: '', os: '', display: '', offers: '', warranty: '', price: '', img: '', description: '' })

  const changeData = (e) => {
    // console.log(e.target.value);
    setLaptop({ ...laptop, [e.target.name]: e.target.value })
  }

  const submitHandler = (e) => {
    e.preventDefault()
    console.log(laptop);

    axios.post(`http://localhost:5000/laptops`,laptop)
      .then((res) => {
        alert('New Laptop Details Are Added')
      })
      .catch((err) => {
        console.log(err);
      })
  }


  return (
    <section className='container p-5'>
      <div className='col-6 shadow mx-auto text-center p-5'>
        <h1>Add Laptops Here</h1>
        <form onSubmit={submitHandler}>
          <input type='text' name='name' onChange={changeData} placeholder='Enter laptop Name' className='form-control mb-3' />
          <input type='text' name='brand' onChange={changeData} placeholder='Enter laptop Brand' className='form-control mb-3' />
          <input type='text' name='processor' onChange={changeData} placeholder='Enter laptop Processor' className='form-control mb-3' />
          <input type='text' name='ram' onChange={changeData} placeholder='Enter laptop Ram' className='form-control mb-3' />
          <input type='text' name='storage' onChange={changeData} placeholder='Enter laptop Storage' className='form-control mb-3' />
          <input type='text' name='graphics' onChange={changeData} placeholder='Enter laptop Graphics' className='form-control mb-3' />
          <input type='text' name='os' onChange={changeData} placeholder='Windows or OS' className='form-control mb-3' />
          <input type='text' name='display' onChange={changeData} placeholder='Enter laptop Display Size' className='form-control mb-3' />
          <input type='text' name='offers' onChange={changeData} placeholder='Offers' className='form-control mb-3' />
          <input type='text' name='warranty' onChange={changeData} placeholder='Warranty' className='form-control mb-3' />
          <input type='text' name='price' onChange={changeData} placeholder='Price' className='form-control mb-3' />
          <input type='text' name='img' onChange={changeData} placeholder='Laptop Image Path' className='form-control mb-3' />
          <textarea type='text' name='description' onChange={changeData} rows={6} cols={30} placeholder='Description' className='form-control mb-3' />
          <input type='submit' className='form-control btn btn-danger' />
        </form>
      </div>

    </section>
  )
}

export default AddLoptop