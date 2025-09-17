import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Mobiles from './Mobiles'
import Contact from './Contact'
import AdminLogin from './Admin/AdminLogin'
import Dashboard from './Admin/Dashboard'
import Welcome from './Admin/Welcome'
import AddMobile from './Admin/AddMobile'
import ViewMobiles from './Admin/ViewMobiles'
import AddLoptop from './Admin/AddLoptop'
import ViewLaptops from './Admin/ViewLaptops'
import ViewEnquiries from './Admin/ViewEnquiries'
import NoPage from './NoPage'
import MobileDetails from './MobileDetails'
import Laptops from './Laptops'



const Routing = () => {
  return (
    <Routes>
      <Route path='/' Component={Home} />
      <Route path='/about' Component={About} />
      <Route path='/mobiles' Component={Mobiles} />
      <Route path='/mobileDetails/:id' Component={MobileDetails} />
      <Route path='/laptops' Component={Laptops} />
      <Route path='/contact' Component={Contact} />
      <Route path='/admin' Component={AdminLogin} />
      <Route path='/dashboard' Component={Dashboard}>
        <Route path='' Component={Welcome} />
        <Route path='addmobile' Component={AddMobile} />
        <Route path='viewmobiles' Component={ViewMobiles} />
        <Route path='addlaptop' Component={AddLoptop} />
        <Route path='viewlaptops' Component={ViewLaptops} />
        <Route path='viewenquiries' Component={ViewEnquiries} />
      </Route>
      <Route path='*' Component={NoPage} />
    </Routes>

  )
}

export default Routing