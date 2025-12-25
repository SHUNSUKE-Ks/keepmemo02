import React from 'react';
import { Bell, UserPlus, Palette, Image as ImageIcon, Archive, MoreVertical } from 'lucide-react';

const NoteCard = ({ note, onClick }) => {
    return (
        <div
            onClick={onClick}
            className="group relative bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow p-4 cursor-default break-inside-avoid mb-4"
        >
            {/* Selection check (hidden functionality for now) */}

            {note.title && (
                <h3 className="text-base font-medium text-gray-900 mb-2 leading-6 cursor-text min-h-[1.5rem] break-words">
                    {note.title}
                </h3>
            )}

            <div className="text-sm text-gray-700 leading-6 mb-8 cursor-text break-words whitespace-pre-wrap">
                {note.content}
            </div>

            <div className="absolute bottom-1 left-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between px-2 pb-1 bg-white pt-2 rounded-b-lg">
                <div className="flex items-center gap-1">
                    <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors" title="Remind me" onClick={(e) => e.stopPropagation()}>
                        <Bell className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors" title="Collaborator" onClick={(e) => e.stopPropagation()}>
                        <UserPlus className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors" title="Background options" onClick={(e) => e.stopPropagation()}>
                        <Palette className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors" title="Add image" onClick={(e) => e.stopPropagation()}>
                        <ImageIcon className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors" title="Archive" onClick={(e) => e.stopPropagation()}>
                        <Archive className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors" title="More" onClick={(e) => e.stopPropagation()}>
                        <MoreVertical className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NoteCard;
