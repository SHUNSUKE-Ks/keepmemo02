import React, { useState, useRef } from 'react';
import { Lightbulb, Bell, Tag, Archive, Trash2, Pencil, Download, Upload } from 'lucide-react';
import SidebarItem from '../component/KeepMemo/SidebarItem';

const Sidebar = ({ isOpen, labels, onEditLabels, onExportNotes, onImportNotes }) => {
    const [activeItem, setActiveItem] = useState('Notes');
    const fileInputRef = useRef(null);

    const staticItems = [
        { id: 'Notes', icon: Lightbulb, label: 'Notes' },
        { id: 'Reminders', icon: Bell, label: 'Reminders' },
    ];

    const bottomItems = [
        { id: 'Archive', icon: Archive, label: 'Archive' },
        { id: 'Trash', icon: Trash2, label: 'Trash' },
    ];

    const handleImportClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const importedNotes = JSON.parse(e.target.result);
                    onImportNotes(importedNotes);
                } catch (error) {
                    console.error("Error parsing JSON:", error);
                    alert("Failed to parse the imported file.");
                }
            };
            reader.readAsText(file);
        }
        event.target.value = ''; // Reset
    };

    return (
        <aside
            className={`fixed left-0 top-16 h-[calc(100vh-64px)] bg-white transition-all duration-300 ease-in-out z-40
        ${isOpen ? 'w-72' : 'w-20'} 
        pt-2 flex flex-col group overflow-hidden hover:w-72 hover:shadow-xl`}
        >
            <div className="flex-1 pr-2 overflow-y-auto custom-scrollbar">
                {staticItems.map((item) => (
                    <SidebarItem
                        key={item.id}
                        icon={item.icon}
                        label={item.label}
                        active={activeItem === item.id}
                        onClick={() => setActiveItem(item.id)}
                    />
                ))}

                {/* Labels Section */}
                {labels && labels.map(label => (
                    <SidebarItem
                        key={label.id}
                        icon={Tag}
                        label={label.label}
                        active={activeItem === label.id}
                        onClick={() => setActiveItem(label.id)}
                    />
                ))}

                <SidebarItem
                    icon={Pencil}
                    label="Edit labels"
                    active={false}
                    onClick={onEditLabels}
                />

                {bottomItems.map((item) => (
                    <SidebarItem
                        key={item.id}
                        icon={item.icon}
                        label={item.label}
                        active={activeItem === item.id}
                        onClick={() => setActiveItem(item.id)}
                    />
                ))}

                {/* Export / Import Section */}
                <div className="border-t border-gray-200 mt-2 pt-2">
                    <SidebarItem
                        icon={Download}
                        label="Export"
                        active={false}
                        onClick={onExportNotes}
                    />
                    <SidebarItem
                        icon={Upload}
                        label="Import JSON"
                        active={false}
                        onClick={handleImportClick}
                    />
                    <input
                        type="file"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        accept=".json"
                        onChange={handleFileChange}
                    />
                </div>
            </div>

            <div className="p-4 text-xs text-center text-gray-500">
                {isOpen && <span>Open-source license</span>}
            </div>
        </aside>
    );
};

export default Sidebar;
