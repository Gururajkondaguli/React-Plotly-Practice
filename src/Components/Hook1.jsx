import React from 'react'

import { useState,useMemo,useCallback } from 'react'

function Hook1() {
        const [count,setCount]=useState(0);

         const [callCount, setCallCount] = useState(0);

        function HitMe()
        {
            setCount(count+1)
        }





        const Memo = useMemo(()=>
        {
            return count*100;
        },[count])



            const Call = useCallback(() =>
            {
                setCallCount( (prev) =>
                {   
                    alert("You Hitted Bro")
                    return prev + 1;
                });

            })

  return (
    <div>

        <h1>UseCallback - {count}</h1>

        <h1>Click Me for multiply of 100 time- {Memo}</h1>
        <button onClick={HitMe}>Click Me</button>

        <button onClick={Call}>Click Me</button>


    </div>
  )
}

export default Hook1