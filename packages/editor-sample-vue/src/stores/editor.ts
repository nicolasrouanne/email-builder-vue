import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import getConfiguration from '../getConfiguration';

export const useEditorStore = defineStore('editor', () => {
  // State
  const document = ref(getConfiguration(window.location.hash));
  const selectedBlockId = ref<string | null>(null);
  const selectedSidebarTab = ref<'block-configuration' | 'styles'>('styles');
  const selectedMainTab = ref<'editor' | 'preview' | 'json' | 'html'>('editor');
  const selectedScreenSize = ref<'desktop' | 'mobile'>('desktop');
  const inspectorDrawerOpen = ref(true);
  const samplesDrawerOpen = ref(true);

  // Getters
  const getSelectedBlock = computed(() => {
    if (!selectedBlockId.value) return null;
    return document.value[selectedBlockId.value] || null;
  });

  // Actions
  function setDocument(newDocument: Record<string, any>) {
    const originalDocument = document.value;
    document.value = {
      ...originalDocument,
      ...newDocument,
    };
  }

  function resetDocument(newDocument: Record<string, any>) {
    document.value = newDocument;
    selectedBlockId.value = null;
  }

  function setSelectedBlockId(id: string | null) {
    selectedBlockId.value = id;
  }

  function setSidebarTab(tab: 'block-configuration' | 'styles') {
    selectedSidebarTab.value = tab;
  }

  function setMainTab(tab: 'editor' | 'preview' | 'json' | 'html') {
    selectedMainTab.value = tab;
  }

  function setScreenSize(size: 'desktop' | 'mobile') {
    selectedScreenSize.value = size;
  }

  function toggleInspectorDrawer() {
    inspectorDrawerOpen.value = !inspectorDrawerOpen.value;
  }

  function toggleSamplesDrawer() {
    samplesDrawerOpen.value = !samplesDrawerOpen.value;
  }

  return {
    // State
    document,
    selectedBlockId,
    selectedSidebarTab,
    selectedMainTab,
    selectedScreenSize,
    inspectorDrawerOpen,
    samplesDrawerOpen,
    // Getters
    getSelectedBlock,
    // Actions
    setDocument,
    resetDocument,
    setSelectedBlockId,
    setSidebarTab,
    setMainTab,
    setScreenSize,
    toggleInspectorDrawer,
    toggleSamplesDrawer,
  };
});
