import { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import ContentArea from './components/ContentArea'
import { documentData } from './data/documentData'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState(null)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  const handleSectionClick = (sectionId) => {
    setActiveSection(sectionId)
    setIsMobileSidebarOpen(false) // Close mobile sidebar when section is selected
  }

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMobileMenuToggle={toggleMobileSidebar} />
      <div className="flex">
        <Sidebar
          documentData={documentData}
          activeSection={activeSection}
          onSectionClick={handleSectionClick}
          isMobileOpen={isMobileSidebarOpen}
          onMobileToggle={toggleMobileSidebar}
        />
        <ContentArea
          documentData={documentData}
          activeSection={activeSection}
        />
      </div>
    </div>
  )
}

export default App
