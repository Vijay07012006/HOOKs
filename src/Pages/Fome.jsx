import React from 'react'
import { useState } from 'react'

const Fome = () => {
    const [data, setData] = useState({
        name: "",
        branch: "",
        role: "",
    });
    const handleChange = (j) => {
        setData({...data, [j.target.name]:j.target.value})
    }
    
    const handleSubmit =(e)=>{
        e.preventDafault();
    }
    console.log(data);
    
    return (
        <>
            <form  onSubmit={handleSubmit}>
                <input type="text" name='name' onChange={handleChange} />
                <br />
                <input type="text" name='branch' onChange={handleChange} />
                <br />
                <input type="text" name='role' onChange={handleChange} />
                <br />
                <input type="submit"  />
            </form>
        </>
    )
}

export default Fome