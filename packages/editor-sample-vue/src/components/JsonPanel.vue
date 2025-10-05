<template>
  <div class="json-panel">
    <div class="panel-header">
      <h3>JSON Configuration</h3>
      <button @click="copyJson" class="copy-btn">Copy JSON</button>
    </div>
    <div class="json-content">
      <pre><code>{{ jsonOutput }}</code></pre>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorStore } from '../stores/editor';

const editorStore = useEditorStore();

const jsonOutput = computed(() => {
  try {
    return JSON.stringify(editorStore.document, null, 2);
  } catch (error) {
    return `Error formatting JSON: ${error}`;
  }
});

const copyJson = () => {
  navigator.clipboard.writeText(jsonOutput.value).then(() => {
    alert('JSON copied to clipboard!');
  }).catch(() => {
    alert('Failed to copy JSON');
  });
};
</script>

<style scoped>
.json-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #e0e0e0;
  background: white;
}

.panel-header h3 {
  margin: 0;
  font-size: 18px;
}

.copy-btn {
  padding: 8px 16px;
  background: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.json-content {
  flex: 1;
  overflow: auto;
  padding: 16px;
  background: #f5f5f5;
}

.json-content pre {
  margin: 0;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 12px;
  line-height: 1.4;
  background: white;
  padding: 16px;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
  overflow-x: auto;
}
</style>
