<template>
  <div id="app">
    <InspectorDrawer />
    <SamplesDrawer />
    
    <div 
      class="main-content"
      :style="{
        marginRight: inspectorDrawerOpen ? `${INSPECTOR_DRAWER_WIDTH}px` : 0,
        marginLeft: samplesDrawerOpen ? `${SAMPLES_DRAWER_WIDTH}px` : 0,
        transition: 'margin 0.3s ease'
      }"
    >
      <TemplatePanel />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorStore } from './stores/editor';
import InspectorDrawer from './components/InspectorDrawer.vue';
import SamplesDrawer from './components/SamplesDrawer.vue';
import TemplatePanel from './components/TemplatePanel.vue';

const INSPECTOR_DRAWER_WIDTH = 320;
const SAMPLES_DRAWER_WIDTH = 320;

const editorStore = useEditorStore();
const inspectorDrawerOpen = computed(() => editorStore.inspectorDrawerOpen);
const samplesDrawerOpen = computed(() => editorStore.samplesDrawerOpen);
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  height: 100vh;
  overflow: hidden;
}

.main-content {
  height: 100vh;
  transition: margin 0.3s ease;
}
</style>
