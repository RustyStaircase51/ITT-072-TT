import { useState, useEffect } from "react";
import supabase from "./supabase-client.js";
import HeadLoader from "./components/header.jsx";
import FormLoader from "./components/form.jsx";
import FootLoader from "./components/footer.jsx";
import RenderFilter from "./components/renderfilter.jsx";
import sortGames from "./components/filter.jsx";
import Auth from "./components/auth.jsx";


function AppLoader() {
    
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    
    const [games, setGames] = useState([]);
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

    // Fetch games from Supabase when the app loads
    useEffect (() => {

        if (!user) {
            setGames([]);
            return;
        }
       async function fetchGames() {
            const {data, error} = await supabase
            .from("videogames")
            .select("*");

            if (error) {
                setError(error.message);
                return;
            }

            setGames(data)
       } 

       fetchGames();

    }, [user]);


    // Add a new game to Supabase
    async function addGame(newGame) {
        setError("");

        const {data, error} = await supabase
        .from("videogames")
        .insert([{...newGame, user_id: user.id}])
        .select()
        .single();

        if (error) {
            setError(error.message);
            return false;
        }

        setGames((previousGames) => [...previousGames, data]);

        return true;

    }


    // Toggle the game's status
    async function toggleCompleted(id) {
        const game = games.find(
            (game) => game.id === id
        );

        if (!game) return;

        const newCompletedStatus = !game.completed;

        const { data, error } = await supabase
            .from("videogames")
            .update({ completed: newCompletedStatus })
            .eq("id", id)
            .eq("user_id", user.id)
            .select()
            .single();

        if (error) {
            setError(error.message);
            return;
        }

        setGames((previousGames) =>
            previousGames.map((game) => game.id === id ? data : game)
        );
    }

    // Delete a game from Supabase
    async function deleteGame(id) {

        setError("");

        const { error } = await supabase
            .from("videogames")
            .delete()
            .eq("id", id)
            .eq("user_id", user.id);

        if (error) {
            setError(error.message);
            return;
        }

        // Remove game from React state
        setGames((previousGames) =>
            previousGames.filter(
                (game) => game.id !== id
            )
        );
    }

// Save a game's review to Supabase
async function saveReview(id, reviewData) {

    setError("");

    const { data, error } = await supabase
        .from("videogames")
        .update({ review: reviewData })
        .eq("id", id)
        .eq("user_id", user.id)
        .select()
        .single();

    if (error) {
        setError(error.message);
        return false;
    }

    setGames((previousGames) =>
        previousGames.map((game) =>
            game.id === id ? data : game
        )
    );

    return true;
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
    const displayedGames = sortGames(games, selectedSort);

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
            games= {displayedGames}
            onAddGame = {addGame}
            onToggleCompleted = { toggleCompleted }
            onDeleteGame= {deleteGame}
            onSaveReview={saveReview}
            />

            <FootLoader />
        </main>
    );
}



export default AppLoader;