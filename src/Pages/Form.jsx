import React, { useState } from 'react'

import { ThContext } from './ThemeContext';
import { useContext } from 'react';

const Form = () => {
    const Theme = useContext(ThContext);
    console.log(Theme);
    
    const [data, setData] = useState({
        name: "",
        city: "",
        Highestqualification: "",
        branch: "",
        state: "",
        country: "",
        fatherName: "",
        motherName: "",
        email: "",
        phone: "",
    });

    const handleChange = (a) => {
        setData({ ...data, [a.target.name]: a.target.value })
    }
    const handleSubmit = (e) => {
        e.preventDefault();
    }
    console.log(data);

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="Name">Enter Your Name : </label>
            <input type="text" name='name' id='Name' onChange={handleChange} />
            <br />
            <br />
            <label htmlFor="City">Enter Your City : </label>
            <input type="text" name='city' id='City' onChange={handleChange} />
            <br /><br />
            <label htmlFor="highestqualification">Enter Your Highest Qualification : </label>
            <input type="text" name='Highestqualification' id='highestqualification' onChange={handleChange} />
            <br /><br />
            <label htmlFor="Branch">Enter Your Branch : </label>
            <input type="text" name='branch' id='Branch' onChange={handleChange} />
            <br /><br />
            <label htmlFor="State">Enter Your state : </label>
            <input type="text" name='state' id='State' onChange={handleChange} />
            <br /><br />
            <label htmlFor="Country">Enter Your Country : </label>
            <input type="text" name='country' id='Country' onChange={handleChange} />
            <br /><br />
            <label htmlFor="FatherName">Enter Your FatherName : </label>
            <input type="text" name='fatherName' id='FatherName' onChange={handleChange} />
            <br /><br />
            <label htmlFor="MotherName">Enter Your MotherName: </label>
            <input type="text" name='motherName' id='MotherName' onChange={handleChange} />
            <br /><br />
            <label htmlFor="Email">Enter Your Branch : </label>
            <input type="text" name='email' id='Email' onChange={handleChange} />
            <br /><br />
            <label htmlFor="Phone">Enter Your PhoneNo. : </label>
            <input type="number" name='phone' id='Phone' onChange={handleChange} />
            
            <input type="submit"   />
        </form>
    )
}

export default Form