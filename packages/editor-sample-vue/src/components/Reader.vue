<template>
  <div class="reader">
    <component 
      v-if="rootBlock"
      :is="getBlockComponent(rootBlock.type)"
      v-bind="rootBlock.data"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import Text from './blocks/Text.vue';
import Button from './blocks/Button.vue';
import Image from './blocks/Image.vue';

interface Props {
  document: Record<string, any>;
  rootBlockId: string;
}

const props = defineProps<Props>();

const rootBlock = computed(() => props.document[props.rootBlockId]);

const getBlockComponent = (type: string) => {
  switch (type) {
    case 'Text':
      return Text;
    case 'Button':
      return Button;
    case 'Image':
      return Image;
    default:
      return 'div';
  }
};
</script>

<style scoped>
.reader {
  width: 100%;
  height: 100%;
}
</style>
