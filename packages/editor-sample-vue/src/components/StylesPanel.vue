<template>
  <div class="styles-panel">
    <div v-if="!selectedBlockId" class="no-selection">
      Click on a block to edit styles.
    </div>
    
    <div v-else class="style-controls">
      <h4>Style Properties</h4>
      
      <!-- Basic style controls -->
      <div class="style-item">
        <label>Font Size:</label>
        <input 
          :value="fontSize"
          @input="updateFontSize"
          type="number"
          min="8"
          max="72"
        />
      </div>
      
      <div class="style-item">
        <label>Text Color:</label>
        <input 
          :value="textColor"
          @input="updateTextColor"
          type="color"
        />
      </div>
      
      <div class="style-item">
        <label>Background Color:</label>
        <input 
          :value="backgroundColor"
          @input="updateBackgroundColor"
          type="color"
        />
      </div>
      
      <div class="style-item">
        <label>Text Align:</label>
        <select :value="textAlign" @change="updateTextAlign">
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorStore } from '../stores/editor';

const editorStore = useEditorStore();

const selectedBlockId = computed(() => editorStore.selectedBlockId);
const selectedBlock = computed(() => editorStore.getSelectedBlock);

const fontSize = computed(() => selectedBlock.value?.data?.style?.fontSize || 16);
const textColor = computed(() => selectedBlock.value?.data?.style?.color || '#000000');
const backgroundColor = computed(() => selectedBlock.value?.data?.style?.backgroundColor || '#ffffff');
const textAlign = computed(() => selectedBlock.value?.data?.style?.textAlign || 'left');

const updateFontSize = (event: Event) => {
  const target = event.target as HTMLInputElement;
  updateStyle('fontSize', parseInt(target.value));
};

const updateTextColor = (event: Event) => {
  const target = event.target as HTMLInputElement;
  updateStyle('color', target.value);
};

const updateBackgroundColor = (event: Event) => {
  const target = event.target as HTMLInputElement;
  updateStyle('backgroundColor', target.value);
};

const updateTextAlign = (event: Event) => {
  const target = event.target as HTMLSelectElement;
  updateStyle('textAlign', target.value);
};

const updateStyle = (property: string, value: any) => {
  if (selectedBlockId.value && selectedBlock.value) {
    editorStore.setDocument({
      [selectedBlockId.value]: {
        ...selectedBlock.value,
        data: {
          ...selectedBlock.value.data,
          style: {
            ...selectedBlock.value.data.style,
            [property]: value
          }
        }
      }
    });
  }
};
</script>

<style scoped>
.styles-panel {
  height: 100%;
}

.no-selection {
  color: #666;
  font-style: italic;
  text-align: center;
  margin-top: 32px;
}

.style-controls h4 {
  margin: 0 0 16px 0;
  color: #333;
}

.style-item {
  margin-bottom: 16px;
}

.style-item label {
  display: block;
  margin-bottom: 4px;
  font-weight: 500;
  color: #555;
}

.style-item input,
.style-item select {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.style-item input[type="color"] {
  height: 40px;
  padding: 4px;
}

.style-item input:focus,
.style-item select:focus {
  outline: none;
  border-color: #1976d2;
}
</style>
