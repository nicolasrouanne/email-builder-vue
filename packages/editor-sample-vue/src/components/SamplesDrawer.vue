<template>
  <div 
    class="samples-drawer"
    :class="{ open: samplesDrawerOpen }"
  >
    <div class="drawer-header">
      <h3>Samples</h3>
      <button @click="toggleSamplesDrawer" class="close-btn">
        ×
      </button>
    </div>
    
    <div class="drawer-content">
      <div class="samples-list">
        <button 
          v-for="sample in samples"
          :key="sample.id"
          class="sample-item"
          @click="loadSample(sample.id)"
        >
          <div class="sample-name">{{ sample.name }}</div>
          <div class="sample-description">{{ sample.description }}</div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorStore } from '../stores/editor';
import getConfiguration from '../getConfiguration';

const editorStore = useEditorStore();

const samplesDrawerOpen = computed(() => editorStore.samplesDrawerOpen);

const samples = [
  { id: 'simple', name: 'Simple Text', description: 'A simple text block for testing' }
];

const toggleSamplesDrawer = editorStore.toggleSamplesDrawer;

const loadSample = (sampleId: string) => {
  const configuration = getConfiguration(`#sample/${sampleId}`);
  editorStore.resetDocument(configuration);
};
</script>

<style scoped>
.samples-drawer {
  position: fixed;
  top: 0;
  left: 0;
  width: 320px;
  height: 100vh;
  background: white;
  border-right: 1px solid #e0e0e0;
  transform: translateX(-100%);
  transition: transform 0.3s ease;
  z-index: 1000;
}

.samples-drawer.open {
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
  overflow: auto;
}

.samples-list {
  padding: 16px;
}

.sample-item {
  width: 100%;
  padding: 12px;
  margin-bottom: 8px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background: white;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s;
}

.sample-item:hover {
  border-color: #1976d2;
  background: #f5f5f5;
}

.sample-name {
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.sample-description {
  font-size: 12px;
  color: #666;
}
</style>
