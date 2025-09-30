<template>
  <div :style="wrapperStyle">
    <a :href="url" :style="linkStyle" target="_blank">
      <span v-html="msoSpacingLeft"></span>
      <span>{{ text }}</span>
      <span v-html="msoSpacingRight"></span>
    </a>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface ButtonProps {
  style?: {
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
    buttonBackgroundColor?: string;
    buttonStyle?: 'rectangle' | 'pill' | 'rounded';
    buttonTextColor?: string;
    fullWidth?: boolean;
    size?: 'x-small' | 'small' | 'large' | 'medium';
    text?: string;
    url?: string;
  };
}

const props = defineProps<ButtonProps>();

const text = computed(() => props.props?.text ?? '');
const url = computed(() => props.props?.url ?? '');
const fullWidth = computed(() => props.props?.fullWidth ?? false);
const buttonTextColor = computed(() => props.props?.buttonTextColor ?? '#FFFFFF');
const buttonBackgroundColor = computed(() => props.props?.buttonBackgroundColor ?? '#999999');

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

const getPadding = (padding?: ButtonProps['style']['padding']) =>
  padding ? `${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px` : undefined;

const getRoundedCorners = (buttonStyle?: string) => {
  switch (buttonStyle) {
    case 'rectangle':
      return undefined;
    case 'pill':
      return 64;
    case 'rounded':
    default:
      return 4;
  }
};

const getButtonSizePadding = (size?: string) => {
  switch (size) {
    case 'x-small':
      return [4, 8] as const;
    case 'small':
      return [8, 12] as const;
    case 'large':
      return [16, 32] as const;
    case 'medium':
    default:
      return [12, 20] as const;
  }
};

const padding = computed(() => getButtonSizePadding(props.props?.size));
const textRaise = computed(() => (padding.value[1] * 2 * 3) / 4);

const wrapperStyle = computed(() => {
  const style: Record<string, any> = {
    backgroundColor: props.style?.backgroundColor ?? undefined,
    textAlign: props.style?.textAlign ?? undefined,
    padding: getPadding(props.style?.padding),
  };

  return Object.fromEntries(
    Object.entries(style).filter(([_, value]) => value !== undefined)
  );
});

const linkStyle = computed(() => {
  const style: Record<string, any> = {
    color: buttonTextColor.value,
    fontSize: props.style?.fontSize ? `${props.style.fontSize}px` : '16px',
    fontFamily: getFontFamily(props.style?.fontFamily),
    fontWeight: props.style?.fontWeight ?? 'bold',
    backgroundColor: buttonBackgroundColor.value,
    borderRadius: getRoundedCorners(props.props?.buttonStyle) ? `${getRoundedCorners(props.props?.buttonStyle)}px` : undefined,
    display: fullWidth.value ? 'block' : 'inline-block',
    padding: `${padding.value[0]}px ${padding.value[1]}px`,
    textDecoration: 'none',
  };

  return Object.fromEntries(
    Object.entries(style).filter(([_, value]) => value !== undefined)
  );
});

const msoSpacingLeft = computed(() => `<!--[if mso]><i style="letter-spacing: ${padding.value[1]}px;mso-font-width:-100%;mso-text-raise:${textRaise.value}" hidden>&nbsp;</i><![endif]-->`);
const msoSpacingRight = computed(() => `<!--[if mso]><i style="letter-spacing: ${padding.value[1]}px;mso-font-width:-100%" hidden>&nbsp;</i><![endif]-->`);
</script>
