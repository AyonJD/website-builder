import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { BuilderState, Section, SectionType } from '@/types/builder';
import { sectionTemplates } from '@/lib/section-templates';

export function useBuilder() {
  const [state, setState] = useState<BuilderState>({
    sections: [],
    selectedSectionId: null,
    isDragging: false,
    isPreviewMode: false,
  });

  const addSection = useCallback((type: SectionType, index?: number, parentId?: string, gridConfig?: { columns: number; rows: number }) => {
    console.log('useBuilder.addSection called:', { type, index, parentId, gridConfig }); // Debug log
    const template = sectionTemplates.find(t => t.type === type);
    if (!template) {
      console.error('Template not found for type:', type);
      return;
    }

    setState(prev => {
      let sectionProps = template.defaultProps;
      
      // Special handling for grid sections
      if (type === 'grid' && gridConfig) {
        const { columns, rows } = gridConfig;
        const items = Array.from({ length: columns * rows }).map((_, i) => ({
          id: uuidv4(),
          backgroundColor: '#f3f4f6',
          padding: 16,
          borderRadius: 8,
        }));
        
        sectionProps = {
          ...template.defaultProps,
          columns,
          rows,
          items,
        };
      }

      const newSection: Section = {
        id: uuidv4(),
        type,
        order: index ?? prev.sections.length,
        props: sectionProps,
        parentId,
      } as Section;
      
      console.log('Creating new section:', newSection); // Debug log

      const sections = [...prev.sections];
      if (index !== undefined) {
        sections.splice(index, 0, newSection);
        // Update order for subsequent sections
        sections.forEach((section, idx) => {
          section.order = idx;
        });
      } else {
        sections.push(newSection);
      }
      
      const newState = {
        ...prev,
        sections,
        selectedSectionId: newSection.id,
      };
      console.log('New builder state:', newState); // Debug log
      return newState;
    });
  }, []);

  const updateSection = useCallback((sectionId: string, updates: Partial<Section>) => {
    setState(prev => ({
      ...prev,
      sections: prev.sections.map(section =>
        section.id === sectionId
          ? { ...section, ...updates }
          : section
      ),
    }));
  }, []);

  const deleteSection = useCallback((sectionId: string) => {
    setState(prev => ({
      ...prev,
      sections: prev.sections
        .filter(section => section.id !== sectionId)
        .map((section, index) => ({ ...section, order: index })),
      selectedSectionId: prev.selectedSectionId === sectionId ? null : prev.selectedSectionId,
    }));
  }, []);

  const selectSection = useCallback((sectionId: string | null) => {
    console.log('Selecting section:', sectionId); // Debug log
    setState(prev => ({
      ...prev,
      selectedSectionId: sectionId,
    }));
  }, []);

  const reorderSections = useCallback((fromIndex: number, toIndex: number) => {
    setState(prev => {
      const sections = [...prev.sections];
      const [movedSection] = sections.splice(fromIndex, 1);
      sections.splice(toIndex, 0, movedSection);
      
      // Update order property
      sections.forEach((section, index) => {
        section.order = index;
      });

      return {
        ...prev,
        sections,
      };
    });
  }, []);

  const setDragging = useCallback((isDragging: boolean) => {
    setState(prev => ({
      ...prev,
      isDragging,
    }));
  }, []);

  const togglePreviewMode = useCallback(() => {
    setState(prev => ({
      ...prev,
      isPreviewMode: !prev.isPreviewMode,
      selectedSectionId: prev.isPreviewMode ? prev.selectedSectionId : null, // Deselect in preview mode
    }));
  }, []);

  const saveProject = useCallback(() => {
    const projectData = {
      sections: state.sections,
      lastSaved: new Date(),
      version: '1.0.0',
    };

    // Save to localStorage for now (in production, this would be saved to a database)
    localStorage.setItem('website-builder-project', JSON.stringify(projectData));
    
    setState(prev => ({
      ...prev,
      lastSaved: new Date(),
    }));

    return projectData;
  }, [state.sections]);

  const loadProject = useCallback(() => {
    try {
      const saved = localStorage.getItem('website-builder-project');
      if (saved) {
        const projectData = JSON.parse(saved);
        setState(prev => ({
          ...prev,
          sections: projectData.sections || [],
          lastSaved: projectData.lastSaved ? new Date(projectData.lastSaved) : undefined,
        }));
        return true;
      }
    } catch (error) {
      console.error('Failed to load project:', error);
    }
    return false;
  }, []);

  const exportProject = useCallback(() => {
    const projectData = saveProject();
    const dataStr = JSON.stringify(projectData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `website-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  }, [saveProject]);

  // Utility functions for nested sections
  const getTopLevelSections = useCallback(() => {
    return state.sections.filter(section => !section.parentId);
  }, [state.sections]);

  const getChildSections = useCallback((parentId: string) => {
    return state.sections.filter(section => section.parentId === parentId);
  }, [state.sections]);

  const getGridItemSections = useCallback((gridItemId: string) => {
    return state.sections.filter(section => section.parentId === gridItemId);
  }, [state.sections]);

  const moveSection = useCallback((sectionId: string, newParentId?: string, newIndex?: number) => {
    setState(prev => {
      const sections = [...prev.sections];
      const sectionIndex = sections.findIndex(s => s.id === sectionId);
      if (sectionIndex === -1) return prev;

      const section = sections[sectionIndex];
      sections.splice(sectionIndex, 1);

      // Update the section's parent
      section.parentId = newParentId;

      // Insert at new position
      if (newIndex !== undefined) {
        sections.splice(newIndex, 0, section);
      } else {
        sections.push(section);
      }

      // Update order for all sections
      sections.forEach((s, idx) => {
        s.order = idx;
      });

      return {
        ...prev,
        sections,
      };
    });
  }, []);

  return {
    ...state,
    addSection,
    updateSection,
    deleteSection,
    selectSection,
    reorderSections,
    setDragging,
    togglePreviewMode,
    saveProject,
    loadProject,
    exportProject,
    getTopLevelSections,
    getChildSections,
    getGridItemSections,
    moveSection,
  };
}