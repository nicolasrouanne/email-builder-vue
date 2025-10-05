<template>
  <div :style="sectionStyle">
    <a v-if="linkHref" :href="linkHref" target="_blank">
      <img
        :src="url"
        :alt="alt"
        :style="imgStyle"
        border="0"
      />
    </a>
    <img
      v-else
      :src="url"
      :alt="alt"
      :style="imgStyle"
      border="0"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface ImageProps {
  style?: {
    padding?: {
      top: number;
      bottom: number;
      right: number;
      left: number;
    };
    backgroundColor?: string;
    textAlign?: 'center' | 'left' | 'right';
  };
  props?: {
    width?: number;
    height?: number;
    url?: string;
    alt?: string;
    linkHref?: string;
    contentAlignment?: 'top' | 'middle' | 'bottom';
  };
}

const props = defineProps<ImageProps>();

const url = computed(() => props.props?.url ?? '');
const alt = computed(() => props.props?.alt ?? '');
const linkHref = computed(() => props.props?.linkHref);

const getPadding = (padding?: ImageProps['style']['padding']) =>
  padding ? `${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px` : undefined;

const sectionStyle = computed(() => {
  const style: Record<string, any> = {
    padding: getPadding(props.style?.padding),
    backgroundColor: props.style?.backgroundColor ?? undefined,
    textAlign: props.style?.textAlign ?? undefined,
  };

  return Object.fromEntries(
    Object.entries(style).filter(([_, value]) => value !== undefined)
  );
});

const imgStyle = computed(() => {
  const style: Record<string, any> = {
    width: props.props?.width ? `${props.props.width}px` : undefined,
    height: props.props?.height ? `${props.props.height}px` : undefined,
    maxWidth: '100%',
    display: 'block',
  };

  return Object.fromEntries(
    Object.entries(style).filter(([_, value]) => value !== undefined)
  );
});
</script>
