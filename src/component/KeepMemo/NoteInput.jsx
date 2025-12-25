import React, { useState, useRef, useEffect } from 'react';
import { CheckSquare, Paintbrush, Image as ImageIcon, Bell, UserPlus, Palette, Archive, MoreVertical, Undo, Redo } from 'lucide-react';

const NoteInput = ({ onAddNote }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const wrapperRef = useRef(null);

    const handleSave = () => {
        if (title || content) {
            if (onAddNote) onAddNote({ title, content });
            setTitle('');
            setContent('');
            setIsExpanded(false);
        }
    };

    // Close when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                if (isExpanded) { // Only act if it's expanded
                    if (title || content) { // If there's content, save it
                        handleSave();
                    } else { // If expanded but no content, just collapse
                        setIsExpanded(false);
                    }
                }
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [wrapperRef, isExpanded, title, content, onAddNote, handleSave]); // Added handleSave to dependencies

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            handleSave();
        }
    };

    return (
        <div className="w-full max-w-xl mx-auto mb-8 px-4" ref={wrapperRef}>
            <div className={`bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden transition-all duration-200 ${isExpanded ? 'shadow-lg' : ''}`}>

                {isExpanded && (
                    <div className="px-4 pt-4 pb-2">
                        <input
                            type="text"
                            placeholder="Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="w-full text-base font-medium placeholder-gray-500 border-none focus:ring-0 p-0"
                        />
                    </div>
                )}

                <div className={`px-4 ${isExpanded ? 'py-2' : 'py-3 flex items-center justify-between'}`}>
                    <textarea
                        placeholder="Take a note..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        onClick={() => setIsExpanded(true)}
                        onKeyDown={handleKeyDown}
                        className={`w-full text-sm placeholder-gray-600 border-none focus:ring-0 p-0 resize-none ${isExpanded ? 'min-h-[4rem]' : 'h-6 overflow-hidden'}`}
                        rows={isExpanded ? 3 : 1}
                    />
                    {/* Quick Actions when collapsed */}
                    {!isExpanded && (
                        <div className="flex items-center gap-4 text-gray-500">
                            <button title="New list"><CheckSquare className="w-5 h-5 hover:text-gray-700" /></button>
                            <button title="New note with drawing"><Paintbrush className="w-5 h-5 hover:text-gray-700" /></button>
                            <button title="New note with image"><ImageIcon className="w-5 h-5 hover:text-gray-700" /></button>
                        </div>
                    )}
                </div>

                {isExpanded && (
                    <div className="px-2 py-1 flex items-center justify-between">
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
                        <div>
                            <button
                                onClick={() => {
                                    handleSave();
                                    setIsExpanded(false); // Ensure closed if empty too, handled by handleSave logic slightly differently but here we force close
                                }}
                                className="px-6 py-2 text-sm font-medium text-gray-900 bg-transparent hover:bg-gray-100 rounded-[4px] transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NoteInput;
