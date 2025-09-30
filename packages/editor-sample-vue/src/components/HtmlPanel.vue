<template>
  <div class="html-panel">
    <div class="panel-header">
      <h3>HTML Output</h3>
      <button @click="copyHtml" class="copy-btn">Copy HTML</button>
    </div>
    <div class="html-content">
      <pre><code>{{ htmlOutput }}</code></pre>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorStore } from '../stores/editor';
import { renderToStaticMarkup } from '@usewaypoint/email-builder-vue';

const editorStore = useEditorStore();

const htmlOutput = computed(() => {
  try {
    // For now, return a placeholder - in a real implementation,
    // you would call renderToStaticMarkup with the document
    return '<!-- HTML output would be rendered here -->\n<!-- This requires server-side rendering setup -->';
  } catch (error) {
    return `Error rendering HTML: ${error}`;
  }
});

const copyHtml = () => {
  navigator.clipboard.writeText(htmlOutput.value).then(() => {
    alert('HTML copied to clipboard!');
  }).catch(() => {
    alert('Failed to copy HTML');
  });
};
</script>

<style scoped>
.html-panel {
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

.html-content {
  flex: 1;
  overflow: auto;
  padding: 16px;
  background: #f5f5f5;
}

.html-content pre {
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
