<template>
  <div class="preview-panel">
    <div 
      class="preview-content"
      :style="previewStyle"
    >
      <Reader :document="document" rootBlockId="root" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorStore } from '../stores/editor';
import Reader from './Reader.vue';

const editorStore = useEditorStore();

const document = computed(() => editorStore.document);

const previewStyle = computed(() => {
  const baseStyle = {
    height: '100%',
  };

  if (editorStore.selectedScreenSize === 'mobile') {
    return {
      ...baseStyle,
      margin: '32px auto',
      width: '370px',
      height: '800px',
      boxShadow: 'rgba(33, 36, 67, 0.04) 0px 10px 20px, rgba(33, 36, 67, 0.04) 0px 2px 6px, rgba(33, 36, 67, 0.04) 0px 0px 1px',
    };
  }

  return baseStyle;
});
</script>

<style scoped>
.preview-panel {
  height: 100%;
  overflow: auto;
}

.preview-content {
  padding: 16px;
}
</style>
