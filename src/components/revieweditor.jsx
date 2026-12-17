
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";


function ReviewEditor({ game, onSaveReview, onClose }) {

    const editor = useEditor({
        extensions: [StarterKit],
        content: game.review || {
            type: "doc",
            content: [
                {
                    type: "paragraph"
                }
            ]
        }
    });

    async function saveReview() {
        if (!editor) return;

        const reviewData = editor.getJSON();

        const success = await onSaveReview(
            game.id,
            reviewData
        );

        if (success) {
            onClose();
        }
    }

    if (!editor) return null;
//chain: starts chain of editor commands for TipTap
    return (
        <section className="reviewEditor">

            <h3>Review: {game.title}</h3>

            <div className="toolbar">

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                >
                    Bold
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                >
                    Italic
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                >
                    Strike
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                >
                    Heading
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                >
                    Bullet List
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                >
                    Numbered List
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                >
                    Quote
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().undo().run()}
                >
                    Undo
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().redo().run()}
                >
                    Redo
                </button>

            </div>

            <EditorContent editor={editor} />

            <div className="reviewActions">

                <button type="button" onClick={saveReview}>
                    Save Review
                </button>

                <button type="button" onClick={onClose}>
                    Cancel
                </button>

            </div>

        </section>
    );
}

export default ReviewEditor;
