import React from 'react'
import { ProductsInfo2 } from '../ProductsInfo2';
import { useState } from 'react';
import { OneProduct } from './OneProduct';
import { Cart ,setCart } from '../App';


export const AllProducts = (Cart,setCart) => {
    var [items,setItems]= useState(ProductsInfo2);
  return (
    <div>
        {items.map((item)=>{
            return(
                <OneProduct item={item} Cart={Cart} setCart={setCart} /> 

            )
            })}
    </div>
  )
}

export default AllProducts
