import React from 'react'

export const OneProduct = ({item,cart,setCart}) => {
    var{id,name,price,image}=item;
    var addProductToCart=(item)=>{
        setCart([...cart,item]); 
    }
    var removeProductFromCart=(item)=>{
        var balanceItem= cart.filter((i)=>{
            return(item.id==i.id)
        })
        setCart(balanceItem);
    }
  return (
    <div>
        <h3>{id} - {name}</h3>
        <h4>Price : {price}</h4>
        <img src={image} alt={name} width="100px"/>
        <button onClick={()=>{addProductToCart(item)}}>Add to cart</button>
        <button onClick={()=>{removeProductFromCart(item)}}>Remove</button>
    </div>
  )
}

export default OneProduct
