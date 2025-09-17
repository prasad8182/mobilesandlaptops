import axios from 'axios'
import React, { useEffect, useState } from 'react'

const ViewMobile = () => {
    const [mobiles, setMobiles] = useState([])
    const [mobile, setMobile] = useState({ name: '', brand: '', specs: '', price: '', image: '', description: '' })

    useEffect(() => {
        axios.get(`http://localhost:5000/mobiles`)
            .then((res) => {
                setMobiles(res.data)
            })
            .catch((err) => {
                console.log(err);
            })
    })
    const deleteMobile = (mid) => {
        axios.delete(`http://localhost:5000/mobiles/${mid}`)
            .then(() => {
                alert(`mobile is Deleted`)
            })
            .catch((err) => {
                console.log(err);
            })
    }
    const getOneRecord = (mid) => {
        axios.get(`http://localhost:5000/mobiles/${mid}`)
            .then((res) => {
                setMobile(res.data);
                console.log(mobile);
            })
            .catch((err) => {
                console.log(err);
            })

    }
    const submitHandler = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:5000/mobiles/${mobile.id}`, mobile)
            .then(() => {
                alert(`Mobile Updated`)
                console.log(mobile);

            })
            .catch((err) => {
                console.log(err);
            })
    }
    const changeData = ((e) => {
        const { name, value } = e.target
        setMobile({ ...mobile, [name]: value })
    })
    const { name, brand, specs, price, path, description } = mobile
    return (
        <section className='container p-5'>
            <h1 className='text-center'>Mobiles</h1>
            <table className='table table-bordered'>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Brand</th>
                        <th>Specifications</th>
                        <th>Price</th>
                        <th>Image Path</th>
                        <th>Description</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        mobiles.map((mobile, index) => {
                            return (
                                <tr key={index}>
                                    <td>{mobile.name}</td>
                                    <td>{mobile.brand}</td>
                                    <td>{mobile.specs}</td>
                                    <td>{mobile.price}</td>
                                    <td>{mobile.img}</td>
                                    <td>{mobile.description}</td>
                                    <td className='deledit'>
                                        <button onClick={() => getOneRecord(mobile.id)} data-bs-target='#update' data-bs-toggle='modal' className='btn btn-primary'>
                                            <i className="bi bi-pencil-square"></i>
                                        </button>
                                        <button onClick={() => deleteMobile(mobile.id)} className='btn btn-danger'>
                                            <i className="bi bi-trash3-fill"></i>
                                        </button>
                                    </td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
            <div className="modal fade" id="update">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5">Update Mobile</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            <form onSubmit={submitHandler}>
                                <input onChange={changeData} value={name} type='text' name='name' placeholder='Mobile Name' className='form-control mb-3' />
                                <input onChange={changeData} value={brand} type='text' name='brand' placeholder='Mobile Brand' className='form-control mb-3' />
                                <input onChange={changeData} value={specs} type='text' name='specs' placeholder='Mobile Ram | Storage | Specification' className='form-control mb-3' />
                                <input onChange={changeData} value={price} type='number' name='price' placeholder='Mobile Price' className='form-control mb-3' />
                                <input onChange={changeData} value={path} type='path' name='image' placeholder='Mobile Image Path' className='form-control mb-3' />
                                <textarea onChange={changeData} value={description} rows={5} cols={30} name='description' placeholder='Mobile Description' className='form-control mb-3'></textarea>
                                <input type='submit' className='form-control btn btn-danger' />
                            </form>
                        </div>
                        {/* <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" className="btn btn-primary">Save changes</button>
                        </div> */}
                    </div>
                </div>
            </div>

        </section>

    )
}

export default ViewMobile