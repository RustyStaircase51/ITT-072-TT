
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

function ReviewDisplay({ review }) {
    //Enables common text-editing features
    const editor = useEditor({
        extensions: [StarterKit],
        content: review,
        editable: false,
    });

    if (!review) {
        return <p>This game doesn't have a review yet.</p>;
    }

    if (!editor) return null;

    return (
        <section className="reviewDisplay">
            <h4>Game Review</h4>
            <EditorContent editor={editor} />
        </section>
    );
}

export default ReviewDisplay;
