import React from 'react'
import { useMemo , useState} from 'react'

function Hook() {

    const [count,setCount]=useState(0);


    const double = useMemo(()=>
    {
        return count*6;
    },[count]) 



  return (
    <div>

        <p>Count: {count}</p>
      <p>Double Count: {double}</p>

      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>


      <button onClick={() => setCount(count - 1)}>
        Decrease Count
      </button>
      <button onClick={() => setCount(0)}>Click me for Reset</button>
    </div>
  )
}

export default Hook