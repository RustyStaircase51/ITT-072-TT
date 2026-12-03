// Sort by genre, name, status, or default order
import { useState } from "react";


function sortBooks(books, button_sort) {
    const sortedBooks = [...books];

    if (button_sort === "default") {
        return sortedBooks;
    }

    else if (button_sort === "title") {
        return sortedBooks.sort((a, b) =>
            a.book_title.localeCompare(b.book_title)
        );
    }

    else if (button_sort === "author") {
        return sortedBooks.sort((a, b) =>
            a.author_fname.localeCompare(b.author_fname)
        );
    }

    else if (button_sort === "status") {
        return sortedBooks.sort((a, b) =>
            Number(a.read) - Number(b.read)
        );
    }

    return sortedBooks;
}

export default sortBooks;