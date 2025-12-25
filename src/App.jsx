import { useState } from 'react'
import Sidebar from './screen/Sidebar'
import MenuBar from './screen/MenuBar'
import MainView from './screen/MainView'
import LabelEditModal from './component/KeepMemo/LabelEditModal'
import initialNotesData from './assets/data/notes.json'
import './App.css'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLabelModalOpen, setIsLabelModalOpen] = useState(false);
  const [labels, setLabels] = useState([
    { id: 'inspiration', label: 'Inspiration' },
    { id: 'personal', label: 'Personal' },
    { id: 'work', label: 'Work' },
  ]);
  const [notes, setNotes] = useState(initialNotesData);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  }

  const handleExportNotes = () => {
    const dataStr = JSON.stringify(notes, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "keep_notes.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImportNotes = (importedNotes) => {
    // Basic validation could go here
    if (Array.isArray(importedNotes)) {
      setNotes(importedNotes);
    } else {
      alert("Invalid format");
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <MenuBar toggleSidebar={toggleSidebar} />
      <Sidebar
        isOpen={isSidebarOpen}
        labels={labels}
        onEditLabels={() => setIsLabelModalOpen(true)}
        notes={notes}
        onExportNotes={handleExportNotes}
        onImportNotes={handleImportNotes}
      />
      <MainView
        isOpen={isSidebarOpen}
        notes={notes}
        setNotes={setNotes}
      />

      {isLabelModalOpen && (
        <LabelEditModal
          labels={labels}
          onClose={() => setIsLabelModalOpen(false)}
          onUpdateLabels={setLabels}
        />
      )}
    </div>
  )
}

export default App
