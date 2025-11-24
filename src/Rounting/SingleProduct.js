import React from 'react'
import { useParams } from 'react-router-dom'
import { ProductsInfo2 } from '../ProductsInfo2';



export const SingleProduct=()=>{
    var{ProductId}=useParams();
    var item=ProductsInfo2.find((p)=>{
        return p.id===parseInt(ProductId);
    })
  return(
    <div style={{background:"lightblue", width:"50%",height:"400px",margin:"auto",textAlign:"center",paddingTop:"20px"}}>
        <img src={item.image} style={{width:"50%",height:"200px"}}/>
        <h3>{item.name}</h3>
        <h3>Rs.{item.price}</h3>
    </div>
  )
}