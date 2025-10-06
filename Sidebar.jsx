import React, { useState } from 'react';
import { ChevronDown, ChevronRight, FileText, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Sidebar = ({ documentData, activeSection, onSectionClick, isMobileOpen, onMobileToggle }) => {
  const [expandedSections] = useState(new Set(['section-1', 'section-2', 'section-3']));
  const [expandedSubsections, setExpandedSubsections] = useState(new Set());

  const toggleSubsection = (id) => {
    const newExpanded = new Set(expandedSubsections);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedSubsections(newExpanded);
  };

  const renderSubsection = (subsection, level = 0) => {
    const hasSubsections = subsection.subsections && subsection.subsections.length > 0;
    const isExpanded = expandedSubsections.has(subsection.id);
    const isActive = activeSection === subsection.id;

    return (
      <div key={subsection.id} className={`ml-${level * 4}`}>
        <div
          className={`flex items-center py-2 px-3 rounded-lg cursor-pointer transition-colors ${
            isActive ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
          }`}
          onClick={() => {
            if (hasSubsections) {
              toggleSubsection(subsection.id);
            } else {
              onSectionClick(subsection.id);
            }
          }}
        >
          {hasSubsections ? (
            isExpanded ? (
              <ChevronDown className="w-4 h-4 mr-2 flex-shrink-0" />
            ) : (
              <ChevronRight className="w-4 h-4 mr-2 flex-shrink-0" />
            )
          ) : (
            <div className="w-4 h-4 mr-2 flex-shrink-0" />
          )}
          <span className="text-sm leading-tight">{subsection.title}</span>
        </div>
        {hasSubsections && isExpanded && (
          <div className="ml-4">
            {subsection.subsections.map((sub) => renderSubsection(sub, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const sidebarContent = (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <FileText className="w-6 h-6 text-blue-600 mr-2" />
            <h2 className="font-semibold text-gray-800">Mục lục</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={onMobileToggle}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {documentData.sections.map((section) => (
          <div key={section.id} className="mb-4">
            <div
              className={`flex items-center py-2 px-3 rounded-lg cursor-pointer transition-colors font-medium ${
                activeSection === section.id ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
              }`}
              onClick={() => onSectionClick(section.id)}
            >
              {expandedSections.has(section.id) ? (
                <ChevronDown className="w-4 h-4 mr-2 flex-shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 mr-2 flex-shrink-0" />
              )}
              <span className="text-sm leading-tight">{section.title}</span>
            </div>
            {expandedSections.has(section.id) && (
              <div className="ml-4 mt-2">
                {section.subsections.map((subsection) => renderSubsection(subsection))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onMobileToggle}
        />
      )}
      
      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full w-80 bg-white border-r shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static md:z-auto`}
      >
        {sidebarContent}
      </div>
    </>
  );
};

export default Sidebar;

