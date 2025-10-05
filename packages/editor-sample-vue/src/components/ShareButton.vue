<template>
  <div class="share-button">
    <button @click="shareDocument">
      Share
    </button>
  </div>
</template>

<script setup lang="ts">
import { useEditorStore } from '../stores/editor';

const editorStore = useEditorStore();

const shareDocument = () => {
  try {
    const configurationString = JSON.stringify(editorStore.document);
    const encodedString = btoa(encodeURIComponent(configurationString));
    const url = `${window.location.origin}${window.location.pathname}#code/${encodedString}`;
    
    navigator.clipboard.writeText(url).then(() => {
      alert('Share URL copied to clipboard!');
    }).catch(() => {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = url;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      alert('Share URL copied to clipboard!');
    });
  } catch (error) {
    console.error('Error sharing document:', error);
    alert('Error generating share URL');
  }
};
</script>

<style scoped>
.share-button button {
  padding: 8px 16px;
  background: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.share-button button:hover {
  background: #45a049;
}
</style>
