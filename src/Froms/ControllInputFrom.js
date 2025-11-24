import React, { useState } from 'react'

export const ControllInputFrom = () => {
    var [uname,setUname]=useState("");
    var [uemail,setUemail]=useState("");
    var[uage,setUage]=useState("");
    var[users,setUsers]=useState([]);


    var ChangeName=(event)=>{
        console.log(event.target.value);
        setUname(event.target.value);
    }
    var ChangeUemail=(event)=>{
        console.log(event.target.value);
        setUemail(event.target.value);
    }
    var ChangeUage=(event)=>{
        console.log(event.target.value);
        setUage(event.target.value);
    }
    var handleSumbit=(event)=>{
        event.preventDefault();
        if(uname&&uemail&&uage)
        {
            var person={uname,uemail,uage};
           setUsers((p)=>{return[...p,person]});
            setUage("");
            setUemail("");
            setUname("");
        }

    }
     
  return (
    <div>
      <form onSubmit={handleSumbit}>
        <label>Username</label>
        <input type='text' id='uname' onChange={ChangeName} value={uname}></input><br/>
        <label>Email</label>
        <input type='email' id='uemail' onChange={ChangeUemail} value={uemail}></input><br/>
        <label>Username</label>
        <input type='number' id='uage' onChange={ChangeUage} value={uage}></input><br/>
        <input type='submit' value="submit"></input>
      </form>
      <h3>{uname}---{uemail}---{uage}</h3><br/>
      {users.map((user)=>{
        return(<h2>{user.uname}---{user.uemail}---{user.uage}</h2>
        )
      })}
    </div>
  )
}

export default ControllInputFrom
