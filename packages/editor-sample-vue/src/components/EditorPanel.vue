<template>
  <div class="editor-panel">
    <div 
      class="editor-content"
      :style="editorStyle"
    >
      <EditorBlock id="root" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorStore } from '../stores/editor';
import EditorBlock from './EditorBlock.vue';

const editorStore = useEditorStore();

const editorStyle = computed(() => {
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
.editor-panel {
  height: 100%;
  overflow: auto;
}

.editor-content {
  padding: 16px;
}
</style>
