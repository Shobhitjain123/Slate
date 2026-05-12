import React, { useCallback, useState } from "react";
import { EditorView } from "@/components/EditorView";
import { NotesListView } from "@/components/NotesListView";
import { SEED_NOTES, type Note, type NoteInput } from "@/data/notes";

type ActiveView =
  | { screen: "list" }
  | { screen: "editor"; noteId?: string };

export default function App() {
  const [notes, setNotes] = useState<Note[]>(SEED_NOTES);
  const [activeView, setActiveView] = useState<ActiveView>({ screen: "list" });

  const addNote = useCallback((input: NoteInput): Note => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: input.title,
      content: input.content,
      updatedAt: new Date(),
    };
    setNotes((prev) => [newNote, ...prev]);
    return newNote;
  }, []);

  const updateNote = useCallback((id: string, patch: Partial<NoteInput>) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? {
              ...n,
              ...(patch.title !== undefined ? { title: patch.title } : {}),
              ...(patch.content !== undefined ? { content: patch.content } : {}),
              updatedAt: new Date(),
            }
          : n
      )
    );
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  if (activeView.screen === "editor") {
    const existingNote = activeView.noteId
      ? notes.find((n) => n.id === activeView.noteId)
      : undefined;

    return (
      <EditorView
        existingNote={existingNote}
        onAddNote={addNote}
        onUpdateNote={updateNote}
        onBack={() => setActiveView({ screen: "list" })}
      />
    );
  }

  return (
    <NotesListView
      notes={notes}
      onPressNote={(id) => setActiveView({ screen: "editor", noteId: id })}
      onNewNote={() => setActiveView({ screen: "editor" })}
      onDeleteNote={deleteNote}
    />
  );
}
