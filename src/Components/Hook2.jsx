import React, { useMemo, useState } from 'react'

function Hook2() {

    const [count,setCount]=useState(0);

                const guru=useMemo(()=>
                {
                        return count*1000;
                },[count])
  return (
    <div>
        <h1>UseState Hook</h1>
        <h1>Count-{count}</h1>

        <button onClick={()=>{setCount(count+1)}}>Click</button>
        <button >Click Me -{guru}</button>

    </div>
  )
}

export default Hook2