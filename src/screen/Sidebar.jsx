import React, { useState } from 'react';
import { Lightbulb, Bell, Tag, Archive, Trash2 } from 'lucide-react';
import SidebarItem from '../component/KeepMemo/SidebarItem';

const Sidebar = ({ isOpen }) => {
    const [activeItem, setActiveItem] = useState('Notes');

    const menuItems = [
        { id: 'Notes', icon: Lightbulb, label: 'Notes' },
        { id: 'Reminders', icon: Bell, label: 'Reminders' },
        { id: 'Edit labels', icon: Tag, label: 'Edit labels' },
        { id: 'Archive', icon: Archive, label: 'Archive' },
        { id: 'Trash', icon: Trash2, label: 'Trash' },
    ];

    return (
        <aside
            className={`fixed left-0 top-16 h-[calc(100vh-64px)] bg-white transition-all duration-300 ease-in-out z-40
        ${isOpen ? 'w-72' : 'w-20'} 
        pt-2 flex flex-col group overflow-hidden hover:w-72 hover:shadow-xl`} // Added hover expansion behavior if collapsed
        >
            {/* If isOpen is false, we technically hide labels, but the hover effect reveals them. 
            However, strictly simply, we can just cut width. 
            For Keep clone, sidebar is mini (icons only) or full. 
        */}
            <div className="flex-1 pr-2">
                {menuItems.map((item) => (
                    <SidebarItem
                        key={item.id}
                        icon={item.icon}
                        label={isOpen ? item.label : item.label} // We could hide label if !isOpen but simpler to just clip with overflow-hidden
                        active={activeItem === item.id}
                        onClick={() => setActiveItem(item.id)}
                    />
                ))}
            </div>

            <div className="p-4 text-xs text-center text-gray-500">
                {isOpen && <span>Open-source license</span>}
            </div>
        </aside>
    );
};

export default Sidebar;
