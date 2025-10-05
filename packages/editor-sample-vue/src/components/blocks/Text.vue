<template>
  <div :style="textStyle">{{ text }}</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface TextProps {
  style?: {
    color?: string;
    backgroundColor?: string;
    fontSize?: number;
    fontFamily?: string;
    fontWeight?: 'bold' | 'normal';
    textAlign?: 'left' | 'center' | 'right';
    padding?: {
      top: number;
      bottom: number;
      right: number;
      left: number;
    };
  };
  props?: {
    markdown?: boolean;
    text?: string;
  };
}

const props = defineProps<TextProps>();

const text = computed(() => props.props?.text ?? '');
const useMarkdown = computed(() => props.props?.markdown ?? false);

const getPadding = (padding?: TextProps['style']['padding']) =>
  padding ? `${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px` : undefined;

const getFontFamily = (fontFamily?: string) => {
  switch (fontFamily) {
    case 'MODERN_SANS':
      return '"Helvetica Neue", "Arial Nova", "Nimbus Sans", Arial, sans-serif';
    case 'BOOK_SANS':
      return 'Optima, Candara, "Noto Sans", source-sans-pro, sans-serif';
    case 'ORGANIC_SANS':
      return 'Seravek, "Gill Sans Nova", Ubuntu, Calibri, "DejaVu Sans", source-sans-pro, sans-serif';
    case 'GEOMETRIC_SANS':
      return 'Avenir, "Avenir Next LT Pro", Montserrat, Corbel, "URW Gothic", source-sans-pro, sans-serif';
    case 'HEAVY_SANS':
      return 'Bahnschrift, "DIN Alternate", "Franklin Gothic Medium", "Nimbus Sans Narrow", sans-serif-condensed, sans-serif';
    case 'ROUNDED_SANS':
      return 'ui-rounded, "Hiragino Maru Gothic ProN", Quicksand, Comfortaa, Manjari, "Arial Rounded MT Bold", Calibri, source-sans-pro, sans-serif';
    case 'MODERN_SERIF':
      return 'Charter, "Bitstream Charter", "Sitka Text", Cambria, serif';
    case 'BOOK_SERIF':
      return '"Iowan Old Style", "Palatino Linotype", "URW Palladio L", P052, serif';
    case 'MONOSPACE':
      return '"Nimbus Mono PS", "Courier New", "Cutive Mono", monospace';
  }
  return undefined;
};

const textStyle = computed(() => {
  const wStyle: Record<string, any> = {
    color: props.style?.color ?? undefined,
    backgroundColor: props.style?.backgroundColor ?? undefined,
    fontSize: props.style?.fontSize ? `${props.style.fontSize}px` : undefined,
    fontFamily: getFontFamily(props.style?.fontFamily),
    fontWeight: props.style?.fontWeight ?? undefined,
    textAlign: props.style?.textAlign ?? undefined,
    padding: getPadding(props.style?.padding),
  };

  // Remove undefined values
  return Object.fromEntries(
    Object.entries(wStyle).filter(([_, value]) => value !== undefined)
  );
});
</script>
