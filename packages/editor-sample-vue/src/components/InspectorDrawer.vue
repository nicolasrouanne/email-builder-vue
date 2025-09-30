<template>
  <div 
    class="inspector-drawer"
    :class="{ open: inspectorDrawerOpen }"
  >
    <div class="drawer-header">
      <h3>Inspector</h3>
      <button @click="toggleInspectorDrawer" class="close-btn">
        ×
      </button>
    </div>
    
    <div class="drawer-content">
      <div class="tabs">
        <button 
          :class="{ active: selectedSidebarTab === 'styles' }"
          @click="setSidebarTab('styles')"
        >
          Styles
        </button>
        <button 
          :class="{ active: selectedSidebarTab === 'block-configuration' }"
          @click="setSidebarTab('block-configuration')"
        >
          Configuration
        </button>
      </div>
      
      <div class="tab-content">
        <ConfigurationPanel v-if="selectedSidebarTab === 'block-configuration'" />
        <StylesPanel v-else />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorStore } from '../stores/editor';
import ConfigurationPanel from './ConfigurationPanel.vue';
import StylesPanel from './StylesPanel.vue';

const editorStore = useEditorStore();

const inspectorDrawerOpen = computed(() => editorStore.inspectorDrawerOpen);
const selectedSidebarTab = computed(() => editorStore.selectedSidebarTab);

const toggleInspectorDrawer = editorStore.toggleInspectorDrawer;
const setSidebarTab = editorStore.setSidebarTab;
</script>

<style scoped>
.inspector-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: 320px;
  height: 100vh;
  background: white;
  border-left: 1px solid #e0e0e0;
  transform: translateX(100%);
  transition: transform 0.3s ease;
  z-index: 1000;
}

.inspector-drawer.open {
  transform: translateX(0);
}

.drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #e0e0e0;
}

.drawer-header h3 {
  margin: 0;
  font-size: 18px;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.drawer-content {
  height: calc(100vh - 60px);
  overflow: hidden;
}

.tabs {
  display: flex;
  border-bottom: 1px solid #e0e0e0;
}

.tabs button {
  flex: 1;
  padding: 12px;
  border: none;
  background: white;
  cursor: pointer;
  border-bottom: 2px solid transparent;
}

.tabs button.active {
  border-bottom-color: #1976d2;
  color: #1976d2;
}

.tab-content {
  height: calc(100% - 48px);
  overflow: auto;
  padding: 16px;
}
</style>
