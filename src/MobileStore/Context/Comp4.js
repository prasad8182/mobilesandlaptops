import React, { useContext } from 'react'
import { userData } from './MainComponent'

const Comp4 = () => {
    const [count,setCount] = useContext(userData)
    return (
        <div>
            <h2>Counter:{count}</h2>
            <button onClick={()=>setCount(count-1)} >Sub</button>
            <p>Comp4</p>
        </div>
    )
}

export default Comp4