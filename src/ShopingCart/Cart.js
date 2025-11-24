import React from 'react'
import OneProduct from './OneProduct'


export const Cart = (Cart,setCart) => {
  return (
    <div>
      {Cart.map((item)=>{
        // return(
        //     <div>
        //         <h3>{item.name}</h3>
        //         <h4>Price : {item.price}</h4>
        //         <img src={item.image} alt={item.name} width="100px"/>
        //     </div>
        // )
        return(
        <OneProduct item={item} Cart={Cart} setCart={setCart} />)
      }
        )}
    </div>
  )
}

export default Cart
