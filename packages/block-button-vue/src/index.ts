import { defineComponent, computed, h } from 'vue';
import { z } from 'zod';

const FONT_FAMILY_SCHEMA = z
  .enum([
    'MODERN_SANS',
    'BOOK_SANS',
    'ORGANIC_SANS',
    'GEOMETRIC_SANS',
    'HEAVY_SANS',
    'ROUNDED_SANS',
    'MODERN_SERIF',
    'BOOK_SERIF',
    'MONOSPACE',
  ])
  .nullable()
  .optional();

function getFontFamily(fontFamily: z.infer<typeof FONT_FAMILY_SCHEMA>) {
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
}

const COLOR_SCHEMA = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/)
  .nullable()
  .optional();

const PADDING_SCHEMA = z
  .object({
    top: z.number(),
    bottom: z.number(),
    right: z.number(),
    left: z.number(),
  })
  .optional()
  .nullable();

const getPadding = (padding: z.infer<typeof PADDING_SCHEMA>) =>
  padding ? `${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px` : undefined;

export const ButtonPropsSchema = z.object({
  style: z
    .object({
      backgroundColor: COLOR_SCHEMA,
      fontSize: z.number().min(0).optional().nullable(),
      fontFamily: FONT_FAMILY_SCHEMA,
      fontWeight: z.enum(['bold', 'normal']).optional().nullable(),
      textAlign: z.enum(['left', 'center', 'right']).optional().nullable(),
      padding: PADDING_SCHEMA,
    })
    .optional()
    .nullable(),
  props: z
    .object({
      buttonBackgroundColor: COLOR_SCHEMA,
      buttonStyle: z.enum(['rectangle', 'pill', 'rounded']).optional().nullable(),
      buttonTextColor: COLOR_SCHEMA,
      fullWidth: z.boolean().optional().nullable(),
      size: z.enum(['x-small', 'small', 'large', 'medium']).optional().nullable(),
      text: z.string().optional().nullable(),
      url: z.string().optional().nullable(),
    })
    .optional()
    .nullable(),
});

export type ButtonProps = z.infer<typeof ButtonPropsSchema>;

function getRoundedCorners(props: ButtonProps['props']) {
  const buttonStyle = props?.buttonStyle ?? ButtonPropsDefaults.buttonStyle;

  switch (buttonStyle) {
    case 'rectangle':
      return undefined;
    case 'pill':
      return 64;
    case 'rounded':
    default:
      return 4;
  }
}

function getButtonSizePadding(props: ButtonProps['props']) {
  const size = props?.size ?? ButtonPropsDefaults.size;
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
}

export const ButtonPropsDefaults = {
  text: '',
  url: '',
  fullWidth: false,
  size: 'medium',
  buttonStyle: 'rounded',
  buttonTextColor: '#FFFFFF',
  buttonBackgroundColor: '#999999',
} as const;

export const Button = defineComponent({
  name: 'Button',
  props: {
    style: {
      type: Object,
      default: () => ({})
    },
    props: {
      type: Object,
      default: () => ({})
    }
  },
  setup(props: ButtonProps) {
    const text = computed(() => props.props?.text ?? ButtonPropsDefaults.text);
    const url = computed(() => props.props?.url ?? ButtonPropsDefaults.url);
    const fullWidth = computed(() => props.props?.fullWidth ?? ButtonPropsDefaults.fullWidth);
    const buttonTextColor = computed(() => props.props?.buttonTextColor ?? ButtonPropsDefaults.buttonTextColor);
    const buttonBackgroundColor = computed(() => props.props?.buttonBackgroundColor ?? ButtonPropsDefaults.buttonBackgroundColor);

    const padding = computed(() => getButtonSizePadding(props.props));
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
        borderRadius: getRoundedCorners(props.props) ? `${getRoundedCorners(props.props)}px` : undefined,
        display: fullWidth.value ? 'block' : 'inline-block',
        padding: `${padding.value[0]}px ${padding.value[1]}px`,
        textDecoration: 'none',
      };

      return Object.fromEntries(
        Object.entries(style).filter(([_, value]) => value !== undefined)
      );
    });

    return {
      text,
      url,
      wrapperStyle,
      linkStyle,
      padding,
      textRaise
    };
  },
  render() {
    const msoSpacingLeft = `<!--[if mso]><i style="letter-spacing: ${this.padding[1]}px;mso-font-width:-100%;mso-text-raise:${this.textRaise}" hidden>&nbsp;</i><![endif]-->`;
    const msoSpacingRight = `<!--[if mso]><i style="letter-spacing: ${this.padding[1]}px;mso-font-width:-100%" hidden>&nbsp;</i><![endif]-->`;

    return h('div', { style: this.wrapperStyle }, [
      h('a', {
        href: this.url,
        style: this.linkStyle,
        target: '_blank'
      }, [
        h('span', { innerHTML: msoSpacingLeft }),
        h('span', this.text),
        h('span', { innerHTML: msoSpacingRight })
      ])
    ]);
  }
});

export default Button;
