import React, { useState } from 'react'

const Mult_Input_from = () => {
    var[person,setPerson]=useState({uname:"",upass:"",uemail:"",uage:""});
    var [person,setPerson]=useState([]);
    var ChangeData=(event)=>{
      console.log(event.target.id);
      console.log(event.target.value);
      var key=event.target.id;
      var value=event.target.value;
      setPerson({...person,[key]:value})
    }
    var handleSubmit=(event)=>{
      event.preventDefault();
      if(person.uname&&person.upass&&person.uemail&&person.uage)
        {
       setPeople((p)=>{return[...p,person]})
     }
     setPerson({uname:"",upass:"",uemail:"",uage:""})
    
    }
  return (
    <div className='muti'>
      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input type='text' id='uname' onChange={ChangeData} value={uname}></input><br/>
        <label>UserPassword</label>
        <input type='Password' id='upass' onChange={ChangeData} value={upass}></input><br/>
        <label>Email</label>
        <input type='email' id='uemail' onChange={ChangeData} value={uemail} ></input><br/>
        <label>age</label>
        <input type='number' id='uage' onChange={ChangeData} value={uage} ></input><br/>
        <input type='submit' value="submit"></input>
      </form>
      <h3>{person.uname}--{person.upass}--{person.uemail}--{person.uage}</h3>
      {Pepole.map((person)=>{
        return(<div>
          <h2>{person.uname}--{person.upass}--{person.uemail}--{person.uage}</h2>
          </div>)
      })}
    </div>
  )
}

export default Mult_Input_from
