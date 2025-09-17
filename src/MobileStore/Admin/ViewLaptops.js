import axios from 'axios'
import React, { useEffect, useState } from 'react'

const ViewLaptops = () => {
  const [laptops, setLaptops] = useState([])
  const [laptop, setLaptop] = useState({ name: '', brand: '', processor: '', ram: '', storage: '', graphics: '', os: '', display: '', offers: '', warranty: '', price: '', img: '', description: '' })
  useEffect(() => {
    axios.get(`http://localhost:5000/laptops`)
      .then((res) => {
        setLaptops(res.data)
      })
      .catch((err) => {
        console.log(err);
      })
  })

  const deleteLaptop = (lid) => {
    axios.delete(`http://localhost:5000/laptops/${lid}`)
      .then((res) => {
        alert(`Laptop is Deleted`)
      })
      .catch((err) => {
        console.log(err);

      })
  }
  const getOneRecord = (lid) => {
    axios.get(`http://localhost:5000/laptops/${lid}`)
      .then((res) => {
        setLaptop(res.data)
        console.log(res.data);
      })
      .catch((err) => {
        console.log(err);
      })
  }
  const changeData = (e) => {
    const { name, value } = e.target
    setLaptop({ ...laptop, [name]: value })
  }

  const submitHandler = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/laptops/${laptop.id}`)
      .then((res) => {
        alert(`Laptop is Updated`)
        console.log(laptop);
      })
      .catch((err) => {
        console.log(err);
      })
  }

  // const { name, brand, processor, ram, storage, graphics, os, display, offers, warranty, price, img, description } = laptop
  return (
    <section className='container p-2'>
      <h2 className='text-center'>Laptops</h2>
      <div style={{ maxHeight: "100vh", overflowY: "auto" }}>
        {
          laptops.map((laptop, index) => {
            return (
              <div className='row p-2' style={{ borderBottom: '1px solid gray' }} key={index}>
                <div className='col-lg-3 col-md-4 p-2'>
                  <img src={laptop.img} alt={laptop.name} className='img-fluid' />
                </div>
                <div className='col-lg-5 col-md-5 p-2 '>
                  <h6 className='card-title mb-3'>{laptop.name} | {laptop.brand} | {laptop.ram} | {laptop.processor} | {laptop.storage}  </h6>
                  <p className='card-text'>-{laptop.os} </p>
                  <p className='card-text'>-{laptop.graphics} </p>
                  <p className='card-text'>-{laptop.display} </p>
                  <p className='card-text text-muted'>-{laptop.warranty} </p>
                </div>
                <div className='col-lg-4 col-md-3'>
                  <h4><i className="bi bi-currency-rupee"></i>{laptop.price} only/-</h4>
                  <p className='card-text text-bg-warning'><i className="bi bi-fire text-danger"></i>{laptop.offers} </p>
                  <div className='lapDEbuttons mx-auto'>
                    <button className='mb-3' onClick={() => getOneRecord(laptop.id)} data-bs-toggle='modal' data-bs-target='#updateLaptop' >Edit</button>
                    <button onClick={() => deleteLaptop(laptop.id)}>Delete</button>
                  </div>
                </div>
              </div>
            )
          })
        }
      </div>
      <div className='modal fade p-3' data-bs-backdrop='static' id='updateLaptop'>
        <div className='modal-dialog'>
          <div className='modal-content'>
            <div className='modal-header'>
              <h2 className='modal-title'>Update Laptop</h2>
              <button className='btn-close' data-bs-dismiss='modal' type='button'></button>
            </div>
            <div className='modal-body'>
              <form onSubmit={submitHandler}>
                <input type='text' value={laptop.name} name='name' onChange={changeData} placeholder='Enter laptop Name' className='form-control mb-3' />
                <input type='text' value={laptop.brand} name='brand' onChange={changeData} placeholder='Enter laptop Brand' className='form-control mb-3' />
                <input type='text' value={laptop.processor} name='processor' onChange={changeData} placeholder='Enter laptop Processor' className='form-control mb-3' />
                <input type='text' value={laptop.ram} name='ram' onChange={changeData} placeholder='Enter laptop Ram' className='form-control mb-3' />
                <input type='text' value={laptop.storage} name='storage' onChange={changeData} placeholder='Enter laptop Storage' className='form-control mb-3' />
                <input type='text' value={laptop.graphics} name='graphics' onChange={changeData} placeholder='Enter laptop Graphics' className='form-control mb-3' />
                <input type='text' value={laptop.os} name='os' onChange={changeData} placeholder='Windows or OS' className='form-control mb-3' />
                <input type='text' value={laptop.display} name='display' onChange={changeData} placeholder='Enter laptop Display Size' className='form-control mb-3' />
                <input type='text' value={laptop.offers} name='offers' onChange={changeData} placeholder='Offers' className='form-control mb-3' />
                <input type='text' value={laptop.warranty} name='warranty' onChange={changeData} placeholder='Warranty' className='form-control mb-3' />
                <input type='text' value={laptop.price} name='price' onChange={changeData} placeholder='Price' className='form-control mb-3' />
                <input type='text' value={laptop.img} name='img' onChange={changeData} placeholder='Laptop Image Path' className='form-control mb-3' />
                <textarea type='text' value={laptop.description} name='description' onChange={changeData} rows={6} cols={30} placeholder='Description' className='form-control mb-3' />
                <input type='submit' className='form-control btn btn-primary' />
              </form>
            </div>
          </div>
        </div>
      </div>

    </section>

  )
}

export default ViewLaptops