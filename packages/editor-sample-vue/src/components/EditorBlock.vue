<template>
  <div 
    v-if="block"
    class="editor-block"
    :class="{ selected: isSelected }"
    @click="selectBlock"
  >
    <component 
      :is="blockComponent" 
      v-bind="block.data"
      :id="id"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorStore } from '../stores/editor';
import Text from './blocks/Text.vue';
import Button from './blocks/Button.vue';
import Image from './blocks/Image.vue';

interface Props {
  id: string;
}

const props = defineProps<Props>();

const editorStore = useEditorStore();

const block = computed(() => editorStore.document[props.id]);
const isSelected = computed(() => editorStore.selectedBlockId === props.id);

const blockComponent = computed(() => {
  if (!block.value) return null;
  
  switch (block.value.type) {
    case 'Text':
      return Text;
    case 'Button':
      return Button;
    case 'Image':
      return Image;
    default:
      return 'div'; // Fallback
  }
});

const selectBlock = () => {
  editorStore.setSelectedBlockId(props.id);
};
</script>

<style scoped>
.editor-block {
  cursor: pointer;
  border: 2px solid transparent;
  border-radius: 4px;
  transition: border-color 0.2s;
}

.editor-block:hover {
  border-color: #e0e0e0;
}

.editor-block.selected {
  border-color: #1976d2;
}
</style>
