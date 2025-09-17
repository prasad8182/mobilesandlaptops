import React, { useContext, useEffect } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { loginStatus } from '../../App'

const Dashboard = () => {
    const [login, setLogin] = useContext(loginStatus)
    const navigate = useNavigate()
    useEffect(() => {
        if (login === false) {
            navigate('/admin')
        }
    })
    return (
        <section className='container-fluid p-5 h-100'>

            <div className='row'>
                <aside className='col-lg-3'>
                    <Link to={''}>
                        <h3>Admin Dashboard</h3>
                    </Link>
                    <Link to={'addmobile'}>
                        <button>Add Mobile</button>
                    </Link>
                    <Link to={'viewmobiles'}>
                        <button>View Mobiles</button>
                    </Link>
                    <Link to={'addlaptop'}>
                        <button>Add Laptop</button>
                    </Link>
                    <Link to={'viewlaptops'}>
                        <button>View Loptops</button>
                    </Link>
                    <Link to={'viewenquiries'}>
                        <button>View Enquiries</button>
                    </Link>
                    <button onClick={()=>setLogin(false)}>LogOut</button>
                </aside>
                <div className='col-lg-9'>
                    <Outlet />
                </div>

            </div>
        </section>
    )
}

export default Dashboard