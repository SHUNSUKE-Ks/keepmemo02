import { useState } from 'react'
import Sidebar from './screen/Sidebar'
import MenuBar from './screen/MenuBar'
import MainView from './screen/MainView'
import './App.css'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Default closed (mini) like Keep? Or open? Keep usually keeps it mini until toggled usually. Let's start false (mini).

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  }

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <MenuBar toggleSidebar={toggleSidebar} />
      <Sidebar isOpen={isSidebarOpen} />
      <MainView isOpen={isSidebarOpen} />
    </div>
  )
}

export default App
