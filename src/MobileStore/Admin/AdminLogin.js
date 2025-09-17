import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginStatus } from '../../App'

const AdminLogin = () => {
    const [details, setDetails] = useState({ email: '', password: '' })
    const navigate = useNavigate()
    const [login ,setLogin] = useContext(loginStatus)
    const changeDetails = (e) => {
        const { name, value } = e.target


        setDetails({ ...details, [name]: value })
    }
    const submitHandler = (e) => {
        e.preventDefault()
        const { email, password } = details

        if (email === 'admin@nsp.com' && password === 'prasad') {
            setLogin(true)
            alert(`Login Succcessful`)
            navigate('/dashboard')

            
        }
        else {
            alert('Invalid Details')
        }

    }
    return (
        <section className='container p-5'>
            <div className='col-6 shadow p-5 mx-auto text-center'>
                <h2>Admin Login</h2>
                <form onSubmit={submitHandler}>
                    <input className='form-control mb-3' name='email' onChange={changeDetails} type='text' placeholder='Enter Id/email' />
                    <input className='form-control mb-3' name='password' onChange={changeDetails} type='password' placeholder='Enter Password' />
                    <input className='form-control btn btn-primary' type='submit' />
                </form>
            </div>
        </section>
    )
}

export default AdminLogin