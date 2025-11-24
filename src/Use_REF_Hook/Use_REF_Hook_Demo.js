import React from 'react'
import { useRef } from 'react'

export const Use_REF_Hook_Demo = () => {
    var divContainer = useRef(null);
    var h1Container = useRef(null);
    var fromContainer= useRef(null);
    var ChangeH1=()=>{
        h1Container.current.style.color="blue";
        h1Container.current.style.backgroundColor="BLACK";
    }
    var ChangeDiv=()=>{
        divContainer.current.style.border="4px solid black" 
    }
    var loadData=()=>{
        fromContainer.current.children[0].value="ABC";
        fromContainer.current.children[1].value="XYZ";
        fromContainer.current.children[2].value="PQZ";
    }
  return (
    <div ref={divContainer} onClick={ChangeDiv}>
        <h1 ref={h1Container} onClick={ChangeH1}>Welcome to USe_REF Hook</h1>
      <from ref={fromContainer}>
        <input type='text' id='first'/>
        <input type='text' id='second'/>
        <input type='text' id='thrid'/>
      </from>
           <button onClick={loadData}>Load</button>
    </div>
  )
}

export default Use_REF_Hook_Demo
