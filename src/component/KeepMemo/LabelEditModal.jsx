import React, { useState, useRef, useEffect } from 'react';
import { Plus, Check, Edit2, Trash2, X } from 'lucide-react';

const LabelEditModal = ({ labels, onClose, onUpdateLabels }) => {
    const [newLabel, setNewLabel] = useState('');
    const [editingLabelId, setEditingLabelId] = useState(null);
    const [editingLabelName, setEditingLabelName] = useState('');
    const modalRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                onClose();
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [modalRef, onClose]);

    const handleAddLabel = () => {
        if (newLabel.trim()) {
            const newLabelId = newLabel.toLowerCase().replace(/\s+/g, '-');
            // Prevent duplicates
            if (!labels.some(l => l.id === newLabelId)) {
                onUpdateLabels([...labels, { id: newLabelId, label: newLabel.trim() }]);
            }
            setNewLabel('');
        }
    };

    const handleUpdateLabel = (id, newName) => {
        onUpdateLabels(labels.map(l => l.id === id ? { ...l, label: newName } : l));
        setEditingLabelId(null);
    };

    const handleDeleteLabel = (id) => {
        onUpdateLabels(labels.filter(l => l.id !== id));
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div ref={modalRef} className="bg-white rounded w-[300px] max-h-[80vh] flex flex-col">
                <div className="p-4 border-b border-gray-200">
                    <h3 className="font-medium text-base">Edit labels</h3>
                </div>

                <div className="p-4 overflow-y-auto flex-1">
                    {/* Add new label */}
                    <div className="flex items-center mb-3">
                        <button onClick={() => setNewLabel('')} className="p-2">
                            {newLabel ? <X className="w-4 h-4 text-gray-500" /> : <Plus className="w-4 h-4 text-gray-500" />}
                        </button>
                        <input
                            type="text"
                            placeholder="Create new label"
                            value={newLabel}
                            onChange={(e) => setNewLabel(e.target.value)}
                            className="flex-1 border-b border-gray-200 focus:border-blue-500 outline-none mx-2 py-1 text-sm placeholder-gray-400"
                            onKeyDown={(e) => e.key === 'Enter' && handleAddLabel()}
                        />
                        <button onClick={handleAddLabel} disabled={!newLabel.trim()} className="p-2">
                            <Check className={`w-4 h-4 ${newLabel.trim() ? 'text-gray-600' : 'text-gray-300'}`} />
                        </button>
                    </div>

                    {/* Existing labels */}
                    <div className="space-y-2">
                        {labels.map(item => (
                            <div key={item.id} className="flex items-center group">
                                {editingLabelId === item.id ? (
                                    <>
                                        <button onClick={() => handleDeleteLabel(item.id)} className="p-2">
                                            <Trash2 className="w-4 h-4 text-gray-600" />
                                        </button>
                                        <input
                                            type="text"
                                            value={editingLabelName}
                                            onChange={(e) => setEditingLabelName(e.target.value)}
                                            className="flex-1 border-b border-gray-200 focus:border-blue-500 outline-none mx-2 py-1 text-sm font-medium text-gray-900"
                                            autoFocus
                                            onKeyDown={(e) => e.key === 'Enter' && handleUpdateLabel(item.id, editingLabelName)}
                                        />
                                        <button onClick={() => handleUpdateLabel(item.id, editingLabelName)} className="p-2">
                                            <Check className="w-4 h-4 text-green-600" />
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button onClick={() => handleDeleteLabel(item.id)} className="p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Trash2 className="w-4 h-4 text-gray-600" />
                                        </button>
                                        <div className="flex-1 mx-2 py-1 text-sm font-medium text-gray-700 truncate" onClick={() => {
                                            setEditingLabelId(item.id);
                                            setEditingLabelName(item.label);
                                        }}>
                                            {item.label}
                                        </div>
                                        <button onClick={() => {
                                            setEditingLabelId(item.id);
                                            setEditingLabelName(item.label);
                                        }} className="p-2">
                                            <Edit2 className="w-4 h-4 text-gray-400" />
                                        </button>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-4 border-t border-gray-200 text-right">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 rounded-[4px] transition-colors"
                    >
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LabelEditModal;
