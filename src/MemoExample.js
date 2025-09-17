import React, { useCallback, useMemo, useState } from 'react'

const MemoExample = () => {
    const[count,setCount]=useState(0)
    const[number,setNumber] = useState(5)

    const add=useCallback(()=>{
        setCount(count+1)
    })

    const result = useMemo(()=>{
        return mul(number)
    },[number])
    
  return (
    <div className='container p-5'>
        <h1>Count : {count}</h1>
        <button className='btn btn-primary' onClick={add}>Add</button>
        {/* <button className='btn btn-primary' onClick={()=>setCount(count+1)}>Add</button> */}
        <h1>Number :{result}</h1>
        <button className='btn btn-danger' onClick={()=>setNumber(number+1)}>Increment</button>
    </div>
  )
}

const mul=(num)=>{
    console.log('function Called');
    
    return num*num;
}

export default MemoExample