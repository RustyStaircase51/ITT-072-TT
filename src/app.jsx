import { useState, useEffect } from "react";
import supabase from "./supabase-client.js";
import HeadLoader from "./components/header.jsx";
import FormLoader from "./components/form.jsx";
import FootLoader from "./components/footer.jsx";
import RenderFilter from "./components/renderfilter.jsx";
import sortBooks from "./components/filter.jsx";
import Auth from "./components/auth.jsx";


function AppLoader() {
    
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    
    const [books, setBooks] = useState([]);
    const [selectedSort, setSelectedSort] = useState("default");
    const [error, setError] = useState("");

    //Check if a user is logged in
    useEffect(() => {
        async function getUser() {
            const { data, error } = await supabase.auth.getSession();

            if (error) {
                setError(error.message);
            }


            setUser(data.session?.user ?? null);
            setLoading(false);
        }
    

        getUser();
    
        //Listen for login and logout changes
        const { data: { subscription }}
         = supabase.auth.onAuthStateChange((_event, session) => 
            {
                setUser(session?.user ?? null);
            }
        );
        return () => subscription.unsubscribe();

    }, []);

    // Fetch books from Supabase when the app loads
    useEffect (() => {

        if (!user) {
            setBooks([]);
            return;
        }
       async function fetchBooks() {
            const {data, error} = await supabase
            .from("PersonalLibrary")
            .select("*");

            if (error) {
                setError(error.message);
                return;
            }

            setBooks(data)
       } 

       fetchBooks();

    }, [user]);


    // Add a new book to Supabase
    async function addBook(newBook) {
        setError("");

        const {data, error} = await supabase
        .from("PersonalLibrary")
        .insert([{...newBook, user_id: user.id}])
        .select()
        .single();

        if (error) {
            setError(error.message);
            return false;
        }

        setBooks((previousBooks) => [...previousBooks, data]);

        return true;

    }


    // Toggle the book's status
    async function toggleRead(isbn) {
        const book = books.find(
            (book) => book.isbn_13 === isbn
        );

        if (!book) return;

        const newReadStatus = !book.read;

        const { data, error } = await supabase
            .from("PersonalLibrary")
            .update({ read: newReadStatus })
            .eq("isbn_13", isbn)
            .select()
            .single();

        if (error) {
            setError(error.message);
            return;
        }

        setBooks((previousBooks) =>
            previousBooks.map((book) => book.isbn_13 === isbn ? data : book)
        );
    }

    // Delete a book from Supabase
    async function deleteBook(isbn) {

        setError("");

        const { error } = await supabase
            .from("PersonalLibrary")
            .delete()
            .eq("isbn_13", isbn);

        if (error) {
            setError(error.message);
            return;
        }

        // Remove book from React state
        setBooks((previousBooks) =>
            previousBooks.filter(
                (book) => book.isbn_13 !== isbn
            )
        );
    }


    // Log out
    async function handleLogout() {

        const { error } = await supabase.auth.signOut();

        if (error) {
            setError(error.message);
        }
    }

     // Wait for authentication check
    if (loading) {
        return <p>Loading...</p>;
    }

    // Display login page if nobody is logged in
    if (!user) {
        return <Auth />;
    }



    //Sorting
    const displayedBooks = sortBooks(books, selectedSort);

    return (
        <main>
            <HeadLoader></HeadLoader>

            <p id="Logged">Logged in as: {user.email}</p>
            <button id="Logout" onClick={handleLogout}>Log Out</button>
            <br></br>
            {error && <p id="Error">{error}</p>}
        
            <RenderFilter 
                onSortChange={setSelectedSort}
            
            />
            <FormLoader
            books= {displayedBooks}
            onAddBook = {addBook}
            onToggleRead = { toggleRead }
            onDeleteBook= {deleteBook}
            />

            <FootLoader />
        </main>
    );
}



export default AppLoader;