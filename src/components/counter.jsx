function CounterLoader({ games = []}) {
    const incompleteGames = games.filter((game) => !game.completed).length;
    return <div id= "GameCounter">
        <h3>Games Left to Complete: {incompleteGames}</h3>
    </div>
};

export default CounterLoader;