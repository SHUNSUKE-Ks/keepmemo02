import React, { useState, useEffect, useRef } from 'react';
import { Bell, UserPlus, Palette, Image as ImageIcon, Archive, MoreVertical, Undo, Redo } from 'lucide-react';

const EditNoteModal = ({ note, onClose, onUpdate }) => {
    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);
    const modalRef = useRef(null);
    const contentRef = useRef(null); // Ref for content textarea

    useEffect(() => {
        setTitle(note.title);
        setContent(note.content);
        // Focus content area on open or note change
        // We delay slightly to ensure render if needed, but direct focus usually works
        if (contentRef.current) {
            // Set selection to end of text
            contentRef.current.focus();
            contentRef.current.setSelectionRange(contentRef.current.value.length, contentRef.current.value.length);
        }
    }, [note]);

    // Handle click outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                handleClose();
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [modalRef, title, content]); // Dependencies for closure values

    const handleClose = () => {
        // Only update if changed
        if (title !== note.title || content !== note.content) {
            onUpdate({ ...note, title, content });
        }
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div
                ref={modalRef}
                className="bg-white rounded-lg shadow-xl w-full max-w-[600px] flex flex-col max-h-[90vh]"
            >
                <div className="p-4 overflow-y-auto">
                    <textarea
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full text-lg font-medium placeholder-gray-500 border-none focus:ring-0 p-0 resize-none bg-transparent mb-2"
                        rows={1}
                    />
                    <textarea
                        ref={contentRef} // Attach ref here
                        placeholder="Note"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full text-base placeholder-gray-600 border-none focus:ring-0 p-0 resize-none bg-transparent"
                        style={{ minHeight: '150px' }}
                    />
                </div>

                <div className="px-2 py-2 flex items-center justify-between border-t border-transparent">
                    <div className="flex items-center gap-1">
                        <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors" title="Remind me">
                            <Bell className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors" title="Collaborator">
                            <UserPlus className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors" title="Background options">
                            <Palette className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors" title="Add image">
                            <ImageIcon className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors" title="Archive">
                            <Archive className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors" title="More">
                            <MoreVertical className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-full text-gray-400 disabled" title="Undo">
                            <Undo className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-full text-gray-400 disabled" title="Redo">
                            <Redo className="w-4 h-4" />
                        </button>
                    </div>
                    <button
                        onClick={handleClose}
                        className="px-6 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 rounded-[4px] transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditNoteModal;
