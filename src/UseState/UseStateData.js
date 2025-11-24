import React from 'react'

export const UseStateData = () => {
    var name="jayesh";
    var ChangeName=()=>{
        console.log(name);
        name="Trishla"
        console.log(name);
    }
  return (
    <div className='h3' >
      <h3>{name}</h3>
      <button onClick={ChangeName}>Change Name</button>
    </div>
  )
}

