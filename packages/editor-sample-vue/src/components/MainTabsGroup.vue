<template>
  <div class="tabs">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      :class="{ active: selectedMainTab === tab.value }"
      @click="setMainTab(tab.value)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorStore } from '../stores/editor';

const editorStore = useEditorStore();

const tabs = [
  { value: 'editor', label: 'Editor' },
  { value: 'preview', label: 'Preview' },
  { value: 'html', label: 'HTML' },
  { value: 'json', label: 'JSON' }
] as const;

const selectedMainTab = computed(() => editorStore.selectedMainTab);
const setMainTab = editorStore.setMainTab;
</script>

<style scoped>
.tabs {
  display: flex;
  gap: 8px;
}

.tabs button {
  padding: 8px 16px;
  border: 1px solid #e0e0e0;
  background: white;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.2s;
}

.tabs button:hover {
  background: #f5f5f5;
}

.tabs button.active {
  background: #1976d2;
  color: white;
  border-color: #1976d2;
}
</style>
