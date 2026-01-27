import React from 'react'
import { useState } from 'react'

const person = {
    name:"Vijay",
    age:"20"
}

const Home = () => {
    const {name , age} = person;
    console.log(name ,age);
    
    const [form ,setForm] = useState(0);
    
  return (
    <>
    <button onClick={()=>setForm(form+1)}>Click</button>
    <h1>{form}</h1>
    </>
  )
}

export default Home