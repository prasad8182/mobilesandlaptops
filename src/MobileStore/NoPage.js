import React from 'react'
import errorImg from "./assests/404-Error-Animation-4.gif"

const NoPage = () => {
  return (
    <div className='container text-center'>
        <img src={errorImg} className='w-50' />
    </div>
  )
}

export default NoPage