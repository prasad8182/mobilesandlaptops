import React,{useEffect, useState, useStates} from 'react'

const StateExample = () => {
    const [count,setCount] = useState(0)

    useEffect(()=>{
        document.title=`you clicled ${count} times`
    })

  return (
    <div className='container p-5'>
        <h1>Counter : {count} </h1>
        <button onClick={()=>setCount(count + 1)}>Add</button>
        <button onClick={()=>setCount(count - 1)}>Sub</button>
        <button onClick={()=>setCount(0)}>Reset</button>
    </div>
  )
}

export default StateExample