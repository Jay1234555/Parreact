import React, { useState , Bookinfo2} from 'react'

export const PropDrilling = () => {
    var [books, setBooks] = useState(Bookinfo2);

    var removeBook = (id) => {
        var balancebooks = books.filter((book) => book.id !== id);
        setBooks(balancebooks);
    };

    return (
        <div>
            <List books={books} removeBook={removeBook} />
        </div>
    );
}

const List = ({ books, removeBook }) => {
    return (
        <div>
            {books.map((book) => (
                <SingleBook key={book.id} book={book} removeBook={removeBook} />
            ))}
        </div>
    );
}

const SingleBook = ({ book, removeBook }) => {
    return (
        <div>
            <h3>{book.id} --- {book.title}</h3>
            <h3>{book.author}</h3>
            <img src={book.imgpath} alt="Not Found" width="100px" height="100px" />
            <button onClick={() => removeBook(book.id)}>Remove Book</button>
        </div>
    );
};

export default PropDrilling
