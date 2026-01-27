import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const UseEffect = () => {
    const [data , setData] = useState(0);
    const [d, setD] = useState(0);

    useEffect(()=>{
        console.log('');
        
    })  //componentDidUpdate  (🔹 Run on every render)

     useEffect(()=>{
        console.log('');
        
    },[]) // Run only once (componentDidMount)

    useEffect(()=>{
        console.log('hello');
    },[data]) //componentDidUpdate    (Run on dependency change)
    
  return (
    <>
    <button onClick={()=>{setData(data+1)}}>Count {data+1}</button>
    <button onClick={()=>{setD(d+1)}}>Count {d+1}</button>

    </>
  )
}

export default UseEffect