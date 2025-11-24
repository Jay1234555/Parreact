import React, { useEffect, useState } from 'react'

export const UseEffectData = () => {
    var [name,setName]=useState("Jayesh");
    var changeName=()=>{
        setName("Chirag");
    }
    useEffect(()=>{alert("Hello New changes In It's")},[])
  return (
    <div className='myJs'>
      <h3>{name}</h3>
      <button onClick={changeName}>Changes in name </button>
      <h2>This is Use Effect Comopnemt</h2>
    </div>
  )
}

export default UseEffectData
