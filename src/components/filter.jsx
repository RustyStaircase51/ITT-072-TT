// Sort by default order, title, year, platform, or status

function sortGames(games, button_sort) {
    const sortedGames = [...games];

    if (button_sort === "default") {
        return sortedGames;
    }
/*localeCompare returns a number listing the relative positon an item should be in a list (sorting it)*/
    else if (button_sort === "title") {
        return sortedGames.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    }
/*Uses Number instead of localeCompare becuase of the value being int in the database*/ 
    else if (button_sort === "year") {
        return sortedGames.sort((a, b) =>
            Number(a.year) - Number(b.year)
        );
    }

    else if (button_sort === "platform") {
        return sortedGames.sort((a, b) =>
            a.platform.localeCompare(b.platform)
        );
    }
    
    else if (button_sort === "status") {
        return sortedGames.sort((a, b) =>
            Number(a.completed) - Number(b.completed)
        );
    }

    return sortedGames;
}

export default sortGames;