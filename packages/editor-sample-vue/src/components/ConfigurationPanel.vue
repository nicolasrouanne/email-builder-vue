<template>
  <div class="configuration-panel">
    <div v-if="!selectedBlockId" class="no-selection">
      Click on a block to inspect.
    </div>
    
    <div v-else-if="!selectedBlock" class="error">
      Block with id {{ selectedBlockId }} was not found. Click on a block to reset.
    </div>
    
    <div v-else class="block-config">
      <h4>{{ selectedBlock.type }} Configuration</h4>
      
      <!-- Basic text input for now - can be expanded with specific controls -->
      <div class="config-item">
        <label>Text Content:</label>
        <input 
          v-if="selectedBlock.type === 'Text'"
          :value="selectedBlock.data?.props?.text || ''"
          @input="updateTextContent"
          type="text"
        />
      </div>
      
      <div class="config-item">
        <label>Button Text:</label>
        <input 
          v-if="selectedBlock.type === 'Button'"
          :value="selectedBlock.data?.props?.text || ''"
          @input="updateButtonText"
          type="text"
        />
      </div>
      
      <div class="config-item">
        <label>Button URL:</label>
        <input 
          v-if="selectedBlock.type === 'Button'"
          :value="selectedBlock.data?.props?.url || ''"
          @input="updateButtonUrl"
          type="url"
        />
      </div>
      
      <div class="config-item">
        <label>Image URL:</label>
        <input 
          v-if="selectedBlock.type === 'Image'"
          :value="selectedBlock.data?.props?.url || ''"
          @input="updateImageUrl"
          type="url"
        />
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

const updateTextContent = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (selectedBlockId.value) {
    editorStore.setDocument({
      [selectedBlockId.value]: {
        ...selectedBlock.value,
        data: {
          ...selectedBlock.value?.data,
          props: {
            ...selectedBlock.value?.data?.props,
            text: target.value
          }
        }
      }
    });
  }
};

const updateButtonText = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (selectedBlockId.value) {
    editorStore.setDocument({
      [selectedBlockId.value]: {
        ...selectedBlock.value,
        data: {
          ...selectedBlock.value?.data,
          props: {
            ...selectedBlock.value?.data?.props,
            text: target.value
          }
        }
      }
    });
  }
};

const updateButtonUrl = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (selectedBlockId.value) {
    editorStore.setDocument({
      [selectedBlockId.value]: {
        ...selectedBlock.value,
        data: {
          ...selectedBlock.value?.data,
          props: {
            ...selectedBlock.value?.data?.props,
            url: target.value
          }
        }
      }
    });
  }
};

const updateImageUrl = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (selectedBlockId.value) {
    editorStore.setDocument({
      [selectedBlockId.value]: {
        ...selectedBlock.value,
        data: {
          ...selectedBlock.value?.data,
          props: {
            ...selectedBlock.value?.data?.props,
            url: target.value
          }
        }
      }
    });
  }
};
</script>

<style scoped>
.configuration-panel {
  height: 100%;
}

.no-selection, .error {
  color: #666;
  font-style: italic;
  text-align: center;
  margin-top: 32px;
}

.block-config h4 {
  margin: 0 0 16px 0;
  color: #333;
}

.config-item {
  margin-bottom: 16px;
}

.config-item label {
  display: block;
  margin-bottom: 4px;
  font-weight: 500;
  color: #555;
}

.config-item input {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.config-item input:focus {
  outline: none;
  border-color: #1976d2;
}
</style>
