import React, { useEffect, useState } from 'react'

export const UseEffectGitHubUserData = () => {
    var [result,setResult]=useState([]);

    useEffect(()=>{loadUserData();});

    var loadUserData=async()=>{
        var response =await fetch('https://api.github.com/users');
        var data =await response.json();
        setResult(data);
    }

  return (
    <div>
      <table>
        <thead>
           <tr>
            <th>
                User Id
            </th>
            <th>
                User Name
            </th>
            <th>
                user Image
            </th>
            <th>
                profile
            </th>
           </tr>
        </thead>
        <tbody>
            {result.map((user)=>{
                var{id,login,avatar_url,html_url}=user
            
            return <tr>
                <td>{id}</td>
                <td>{login}</td>
                <td><img src={avatar_url} alt='not found' width="100px" height="100px"></img></td>
                <td><a href={html_url} target='_black' rel='noreferer'>Click here to visit profile</a></td>
            </tr>
         } )}
            
        </tbody>
        
      </table>
    </div>
  )
}

export default UseEffectGitHubUserData
