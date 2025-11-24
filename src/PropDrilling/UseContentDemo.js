import React, { createContext, useContext, useState } from 'react'
import { Bookinfo2 } from './Bookinfo2';

var BookContainer = createContext();
export const UseContentDemo = () => {
  var[books,setBooks] = useState(Bookinfo2);
  var removeBook=(id)=>{
    var balancebooks=books.filter((book)=>{
      return book.id!==id
    })
    setBooks(balancebooks);
  }
  return (
    <div>
      <BookContainer.Provider value={{books,removeBook}}>
        <List></List>
      </BookContainer.Provider>
    </div>
  )
}
const List=()=>{
  var {books}=useContext(BookContainer);
  return (<div>
    {books.map((book)=>{
      return(<div>
        <SingleBook book={book}></SingleBook>
      </div>)
    })}
  </div>)
}
const SingleBook=({book})=>{
  var {removeBook}=useContext(BookContainer);
  return(<div>
    <h3>{book.id}</h3>----<h3>{book.title}</h3>
    <img src={book.imgpath} alt='NOT FOUND'width="250px" height="200px"></img>
    <h3>{book.author}</h3>
    <button onClick={()=>{removeBook(book.id)}}>REMOVE BOOK</button>
  </div>)

}

export default UseContentDemo
