<template>
  <div class="template-panel">
    <div class="toolbar">
      <MainTabsGroup />
      <ScreenSizeToggle />
      <ShareButton />
    </div>
    
    <div class="content">
      <component :is="currentPanelComponent" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorStore } from '../stores/editor';
import MainTabsGroup from './MainTabsGroup.vue';
import ScreenSizeToggle from './ScreenSizeToggle.vue';
import ShareButton from './ShareButton.vue';
import EditorPanel from './EditorPanel.vue';
import PreviewPanel from './PreviewPanel.vue';
import HtmlPanel from './HtmlPanel.vue';
import JsonPanel from './JsonPanel.vue';

const editorStore = useEditorStore();

const currentPanelComponent = computed(() => {
  switch (editorStore.selectedMainTab) {
    case 'editor':
      return EditorPanel;
    case 'preview':
      return PreviewPanel;
    case 'html':
      return HtmlPanel;
    case 'json':
      return JsonPanel;
    default:
      return EditorPanel;
  }
});
</script>

<style scoped>
.template-panel {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #e0e0e0;
  background: white;
}

.content {
  flex: 1;
  overflow: auto;
}
</style>
