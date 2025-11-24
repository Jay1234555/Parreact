import React from 'react'
import { bookinfo } from './Bookinfo'
import {Book3} from'./Book3'

const BookList3 = () => {
  return (
    <div className='myBook'>
      {bookinfo.map((Book3)=>{
        return(
            <>
            <Book3 {...Book3}></Book3>
            </>
        )
})}
    </div>
  )
}
export default BookList3
