import React from 'react'
import { useState } from 'react';
import { ProductsInfo2 } from '../ProductsInfo2';
import { Link } from 'react-router-dom';
import { SingleProduct } from './SingleProduct';

export const Products = () => {
    var[items,setItems]=React.useState(ProductsInfo2);
  return (
    <div>
      {items.map((Product)=>{
        // return(
        //   <SingleProduct Product={Product}></SingleProduct>
        return(<div>
            <h3>{Product.name}</h3>
            <Link to={`/Products/${Product.id}`}>Click Here for Details</Link>
            </div>
        )
      })}
    </div>
  )
}
export default Products

