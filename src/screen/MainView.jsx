import React, { useState } from 'react';
import NoteInput from '../component/KeepMemo/NoteInput';
import NoteCard from '../component/KeepMemo/NoteCard';
import EditNoteModal from '../component/KeepMemo/EditNoteModal';

const MainView = ({ isOpen, notes, setNotes }) => {
    const [selectedNote, setSelectedNote] = useState(null);

    const addNote = (note) => {
        setNotes(prev => [{ id: Date.now(), ...note }, ...prev]);
    };

    const updateNote = (updatedNote) => {
        setNotes(prev => prev.map(n => n.id === updatedNote.id ? updatedNote : n));
        setSelectedNote(null);
    };

    return (
        <main
            className={`pt-24 min-h-screen transition-all duration-300 ease-in-out px-4 py-8
      ${isOpen ? 'ml-72' : 'ml-20'}`}
        >
            <NoteInput onAddNote={addNote} />

            {/* Masonry-like layout (simplified using CSS columns for now, or flex-wrap) */}
            <div className="mx-auto w-full max-w-6xl">
                {notes.length === 0 && (
                    <div className="text-center text-gray-500 mt-20">
                        <div className="mb-4 flex justify-center">
                            <svg className="w-32 h-32 opacity-20" fill="currentColor" viewBox="0 0 24 24"><path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7zm2.85 11.1l-.85.6V16h-4v-2.3l-.85-.6C7.8 12.16 7 10.63 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.63-.8 3.16-2.15 4.1z" /></svg>
                        </div>
                        <p className="text-xl">Notes you add appear here</p>
                    </div>
                )}

                <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
                    {notes.map(note => (
                        <NoteCard
                            key={note.id}
                            note={note}
                            onClick={() => setSelectedNote(note)}
                        />
                    ))}
                </div>
            </div>

            {selectedNote && (
                <EditNoteModal
                    note={selectedNote}
                    onClose={() => setSelectedNote(null)}
                    onUpdate={updateNote}
                />
            )}
        </main>
    );
};

export default MainView;
