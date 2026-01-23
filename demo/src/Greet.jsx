import React, { use } from 'react'
import { useState } from 'react'


const Greet = () => {

    const[message , setMessage] = useState("")

    const[name , setName] = useState("")

    function showMessage()
    {
        setMessage("Hello Student....")
    }

  return (
    <div>
            <h1> Welcome To React</h1>
            <button onClick={showMessage}>Click Me</button>
            <p>{message}</p>



            <input 
            type="text" 
            value={name} 
            onChange={(e)=> setName(e.target.value)} 
            placeholder='Enter your name'
            />

            <p> Hello {name}</p>
    </div>
  )
}

export default Greet
