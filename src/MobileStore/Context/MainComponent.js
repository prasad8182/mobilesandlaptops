import React, { createContext, useCallback, useState } from 'react'
import Comp1 from './Comp1'

export const userData = createContext()

const MainComponent = () => {
    const [count, setCount] = useState(0)
    return (
        <div className='container p-5'>
            <userData.Provider value={[count,setCount]}>
                <h2>Counter:{count} </h2>
                <button  onClick={()=>setCount(count+1)}>Add</button>
                <p>Main Component</p>
                <Comp1 />
            </userData.Provider>
        </div>
    )
}

export default MainComponent