import React from 'react'
import './style.css'
const StyleExample = () => {
    const myStyle={
        color:'white',
        backgroundColor:'green'
    }
  return (
    <div>
        <h1 style={{color:'red'}} >StyleExample</h1>
        <h1 style={myStyle}>Internal Style</h1>
        <h1 className='success'>External Style</h1>
    </div>
  )
}

export default StyleExample