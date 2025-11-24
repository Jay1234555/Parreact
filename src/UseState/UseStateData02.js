import React, { useState } from 'react'

export const UseStateData02 = () => {
    var[ Number,setValue] = useState(0)
    function AddNumber(){
        setValue(Number+1)
    }
    function SubNumber(){
        setValue(Number-1)
    }
  return (
    <div>
        <h1>{Number}</h1>
      <button onClick={AddNumber}>Add / Change Value</button>
       <button onClick={SubNumber}>Sub / Change Value</button>
    </div>
  )
}


