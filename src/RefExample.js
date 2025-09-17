import React, { useRef } from 'react'

const RefExample = () => {
    const qtyref = useRef(0)
    const increment= ()=>{
        qtyref.current.value++
    }
  return (
    <div className='container p-5'>
        <h1>Ref RefExample</h1>
        <input placeholder='No Of items' ref={qtyref} className='w-25' type='number'/>
        <button onClick={increment}>+</button>

    </div>
  )
}

export default RefExample