import React, { useReducer } from 'react'

export const ReducerCounter = () => {
var reducer=(count,action)=>{
  console.log("count:",count);
  console.log("action:",action);
  switch(action){
    case "Add":
      return count+1;
    case "Sub":
      return count-1;
    case "multi":
      return count*2;
    case "divided":
      return count/2;
    default:
      return 0;
  }
}
 
    var[count,dispatchCount]= useReducer(reducer,0);
    console.log(useReducer);
    
  return (
    <div>
      <h3>{count}</h3>
       <button onClick={()=>{dispatchCount("Add")}}>+</button> 
        <button onClick={()=>{dispatchCount("Sub")}}>-</button>
        <button onClick={()=>{dispatchCount("multi")}}>*</button>
        <button onClick={()=>{dispatchCount("divided")}}>/</button>
    </div>
  )
}

export default ReducerCounter
