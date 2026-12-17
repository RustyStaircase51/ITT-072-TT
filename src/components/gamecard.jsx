import { useState } from "react";
import ReviewDisplay from "./reviewdisplay.jsx";
import ReviewEditor from "./revieweditor.jsx";

function CardLoader({ game, onToggleCompleted, onDeleteGame, onSaveReview }) {
    const [showReview, setShowReview] = useState(false);
    const [showReadReview, setShowReadReview] = useState(false);

    return (
        <div className="Card">
            <h4 className={game.completed ? "Complete" : "Incomplete"}>{game.title}</h4>
            <p>Publisher: {game.publisher}</p>
            <p>Platform: {game.platform}</p>
            <p>Released: {game.year}</p>
            <button onClick={() => onToggleCompleted(game.id)}>{game.completed ? "Mark Incomplete" : "Mark Completed"}</button>
            <br></br>
            <button onClick={() => {
                if (window.confirm(`Are you sure you want to delete "${game.title}"?`)) {
                onDeleteGame(game.id);
                }
            }}>Delete Game</button>

            <br/>
            <button onClick={() => setShowReview(!showReview)}>
                {showReview ? "Close Review" : "Write / Edit Review"}
            </button>

            <br/>
            <button onClick={() => setShowReadReview(!showReadReview)}>
    {showReadReview ? "Close Review" : "Read Review"}
</button>
            {showReadReview && (
                <ReviewDisplay review={game.review} />
            )}

            {showReview && (
                <ReviewEditor
                    game={game}
                    onSaveReview={onSaveReview}
                    onClose={() => setShowReview(false)}
                />
            )}
        </div>
        
    );
}

export default CardLoader;