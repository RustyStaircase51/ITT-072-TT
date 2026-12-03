import { useState } from "react";
import CardLoader from "./bookcard.jsx";

function FormLoader({ books, onAddBook, onToggleRead, onDeleteBook }) {
    async function pass_entered_data(event) {
        event.preventDefault();
        
        const form = event.currentTarget
        const formData = new FormData(form);

        const newBook = {
            isbn_13: formData.get("isbn").trim(),
            book_title: formData.get("title").trim(),
            author_fname: formData.get("fname").trim(),
            author_lname: formData.get("lname").trim(),
            publish_year: formData.get("year").trim(),
            read: false,
        };

        if (!newBook.book_title) return;

        const success = await onAddBook(newBook);

        if (success) {
            form.reset();
        }
    }

    return (
        <>
            <section id="Form">
                <h2>Add a Book</h2>

                <form onSubmit={pass_entered_data} id="bookForm">
                    <label>
                        ISBN-13:
                        <input
                            id="isbn"
                            name="isbn"
                            type="number"
                            placeholder="9780007559244"
                            required
                        />
                    </label>

                    <br />

                    <label>
                        Title:
                        <input
                            id="title"
                            name="title"
                            type="text"
                            placeholder="Radio Silence"
                            required
                        />
                    </label>

                    <br />

                    <label>
                        Author's First Name:
                        <input
                            id="fname"
                            name="fname"
                            type="text"
                            placeholder="Alice"
                            required
                        />
                    </label>

                    <br />

                    <label>
                        Author's Last Name:
                        <input
                            id="lname"
                            name="lname"
                            type="text"
                            placeholder="Oseman"
                            required
                        />
                    </label>

                    <br />

                    <label>
                        Year Published:
                        <input
                            id="year"
                            name="year"
                            type="number"
                            placeholder="2018"
                            required
                        />
                    </label>

                    <br />

                    <button type="submit">Add Book</button>
                </form>
            </section>

            <section id="bookDashboard">
                <h2>Books</h2>

                {books.map((book) => (
                    <CardLoader
                        key={book.isbn_13}
                        book={book}
                        onToggleRead={onToggleRead}
                        onDeleteBook={onDeleteBook}
                    />
                ))}
            </section>
        </>
    );
}

export default FormLoader;