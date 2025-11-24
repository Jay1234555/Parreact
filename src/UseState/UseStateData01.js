import React from 'react'
import { useState } from 'react';

export const UseStateData01 = () => {
    //  var name="jayesh";
    var[name,setName]=useState("jayesh");
    var ChangeName=()=>{
        setName("Trishla");
    }
  return (
    <div className='h3'>
      <h3>{name}</h3>
      <button onClick={ChangeName}>Change Name</button>
    </div>
  )
}


