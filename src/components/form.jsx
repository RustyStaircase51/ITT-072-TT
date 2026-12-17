import CardLoader from "./gamecard.jsx";
import Counter from "./counter.jsx";

function FormLoader({ games = [], onAddGame, onToggleCompleted, onDeleteGame, onSaveReview }) {
    async function pass_entered_data(event) {
        event.preventDefault();
        
        const form = event.currentTarget
        const formData = new FormData(form);

        /*Creates newGame with the orms data and defaults to the game being incomplete*/
        const newGame = {
            title: formData.get("title").trim(),
            publisher: formData.get("publisher").trim(),
            platform: formData.get("platform").trim(),
            year: formData.get("year").trim(),
            completed: false,
        };

        /*Prevents Null*/ 
        if (!newGame.title || !newGame.publisher || !newGame.platform || !newGame.year) return;

        const success = await onAddGame(newGame);

        if (success) {
            form.reset();
        }
    }

    /*map method creates a new array with the results of calling a function for every array element.*/
    return (
        <>
            <section id="Form">
                <h2>Add a Game</h2>

                <form onSubmit={pass_entered_data} id="gameForm">

                    <label>
                        Title:
                        <input
                            id="title"
                            name="title"
                            type="text"
                            placeholder="Splatoon"
                            required
                        />
                    </label>

                    <br />

                    <label>
                        Publisher:
                        <input
                            id="publisher"
                            name="publisher"
                            type="text"
                            placeholder="Nintendo"
                            required
                        />
                    </label>

                    <br />

                    <label>
                        Platform:
                        <input
                            id="platform"
                            name="platform"
                            type="text"
                            placeholder="Wii U"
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
                            placeholder="2016"
                            required
                        />
                    </label>

                    <br />

                    <button type="submit">Add Game</button>
                </form>
            </section>

            <Counter games={games} />
            <section id="gameDashboard">
                
                <h2>Games</h2>

                {games.length === 0 ? (
                <p>No games yet. Use the form above to get started!</p>) 
                : (games.map((game) => (
                    <CardLoader
                        key={game.id}
                        game={game}
                        onToggleCompleted={onToggleCompleted}
                        onDeleteGame={onDeleteGame}
                        onSaveReview={onSaveReview}
                    />)
                ))}
            </section>
        </>
    );
}

export default FormLoader;