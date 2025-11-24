import React, { useState } from 'react'
import { Bookinfo } from '../Bookinfo'


export const UseStateArrayOfObject = () => {
    var [books, setBook] = useState(Bookinfo);
    var removebooks=()=>
        {
        setBook([]);
    }
    var addAllbooks=()=>
        {
        setBook(Bookinfo);
    }
    var removeSinglebook=(bid)=>
        {
            var balancebook=books.filter((book)=>{
                return book.id!== bid;
            })
            setBook(balancebook);
    }
    return (
        <div className='myJs'>
            {books.length!=0? <button onClick={removebooks}>Remove all</button>:<button onClick={addAllbooks}>Add All</button>}
            <table>
                <thead>
                    <tr>
                        <th>
                            id
                        </th>
                        <th>
                            title
                        </th>
                        <th>
                            Image
                        </th>
                        <th>
                            author
                        </th>
                        <th>
                            REmove Book
                        </th>
                    </tr>

                </thead>
                <tbody>
                    {books.map((book) => {
                        var { id, title, imgpath, author } = book;
                        return (
                            <tr>
                                <td>
                                    {id}
                                </td>
                                <td>
                                    {title}
                                </td>
                                <td>
                                    <img src={imgpath} alt='not found' height='100px' width="100px" />
                                </td>
                                <td>
                                    {author}
                                </td>
                                <td>
                                    <button onClick={()=>{removeSinglebook(id)}}>Remove one Books</button>
                                </td>
                            </tr>
                        )

                    }
                    )}
                </tbody>
            </table>
        </div>
    )
}
