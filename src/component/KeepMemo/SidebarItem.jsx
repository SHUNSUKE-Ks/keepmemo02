import React from 'react';

const SidebarItem = ({ icon: Icon, label, active, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-4 px-6 py-3 rounded-r-full transition-colors mb-1
        ${active
                    ? 'bg-keep-active text-keep-text'
                    : 'hover:bg-keep-hover text-keep-gray'
                }`}
        >
            <Icon className={`w-6 h-6 ${active ? 'fill-current' : ''}`} />
            <span className="text-sm font-medium tracking-wide">{label}</span>
        </button>
    );
};

export default SidebarItem;
