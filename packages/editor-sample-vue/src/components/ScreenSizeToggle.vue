<template>
  <div class="screen-size-toggle">
    <button 
      :class="{ active: selectedScreenSize === 'desktop' }"
      @click="setScreenSize('desktop')"
    >
      Desktop
    </button>
    <button 
      :class="{ active: selectedScreenSize === 'mobile' }"
      @click="setScreenSize('mobile')"
    >
      Mobile
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorStore } from '../stores/editor';

const editorStore = useEditorStore();

const selectedScreenSize = computed(() => editorStore.selectedScreenSize);
const setScreenSize = editorStore.setScreenSize;
</script>

<style scoped>
.screen-size-toggle {
  display: flex;
  gap: 4px;
}

.screen-size-toggle button {
  padding: 8px 12px;
  border: 1px solid #e0e0e0;
  background: white;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.2s;
}

.screen-size-toggle button:hover {
  background: #f5f5f5;
}

.screen-size-toggle button.active {
  background: #1976d2;
  color: white;
  border-color: #1976d2;
}
</style>
