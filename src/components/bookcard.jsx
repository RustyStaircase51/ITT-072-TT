import { useState } from "react";

function CardLoader({ book, onToggleRead, onDeleteBook }) {
    return (
        <div className="Card">
            <h3 className={book.read ? "read" : "unread"}>{book.book_title}</h3>
            <p>Author: {book.author_fname} {book.author_lname}</p>
            <p>ISBN-13: {book.isbn_13}</p>
            <p>Published: {book.publish_year}</p>
            <button onClick={() => onToggleRead(book.isbn_13)}>{book.read ? "Mark Unread" : "Mark Read"}</button>
            <br></br>
            <button onClick={() => {
                if (window.confirm(`Are you sure you want to delete "${book.book_title}"?`)) {
                onDeleteBook(book.isbn_13);
                }
            }}>Delete Book</button>
        </div>
        
    );
}

export default CardLoader;