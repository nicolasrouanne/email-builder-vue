import { defineComponent, computed, h, CSSProperties } from 'vue';
import { z } from 'zod';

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

export const AvatarPropsSchema = z.object({
  style: z
    .object({
      textAlign: z.enum(['left', 'center', 'right']).optional().nullable(),
      padding: PADDING_SCHEMA,
    })
    .optional()
    .nullable(),
  props: z
    .object({
      size: z.number().gt(0).optional().nullable(),
      shape: z.enum(['circle', 'square', 'rounded']).optional().nullable(),
      imageUrl: z.string().optional().nullable(),
      alt: z.string().optional().nullable(),
    })
    .optional()
    .nullable(),
});

export type AvatarProps = z.infer<typeof AvatarPropsSchema>;

function getBorderRadius(shape: 'circle' | 'square' | 'rounded', size: number): number | undefined {
  switch (shape) {
    case 'rounded':
      return size * 0.125;
    case 'circle':
      return size;
    case 'square':
    default:
      return undefined;
  }
}

export const AvatarPropsDefaults = {
  size: 64,
  imageUrl: '',
  alt: '',
  shape: 'square',
} as const;

export const Avatar = defineComponent({
  name: 'Avatar',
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
  setup(props: AvatarProps) {
    const size = computed(() => props.props?.size ?? AvatarPropsDefaults.size);
    const imageUrl = computed(() => props.props?.imageUrl ?? AvatarPropsDefaults.imageUrl);
    const alt = computed(() => props.props?.alt ?? AvatarPropsDefaults.alt);
    const shape = computed(() => props.props?.shape ?? AvatarPropsDefaults.shape);

    const sectionStyle = computed(() => {
      const style: CSSProperties = {
        textAlign: props.style?.textAlign ?? undefined,
        padding: getPadding(props.style?.padding),
      };

      return Object.fromEntries(
        Object.entries(style).filter(([_, value]) => value !== undefined)
      ) as CSSProperties;
    });

    const imgStyle = computed(() => {
      const style: CSSProperties = {
        outline: 'none',
        border: 'none',
        textDecoration: 'none',
        objectFit: 'cover',
        height: `${size.value}px`,
        width: `${size.value}px`,
        maxWidth: '100%',
        display: 'inline-block',
        verticalAlign: 'middle',
        textAlign: 'center',
        borderRadius: getBorderRadius(shape.value, size.value) 
          ? `${getBorderRadius(shape.value, size.value)}px` 
          : undefined,
      };

      return Object.fromEntries(
        Object.entries(style).filter(([_, value]) => value !== undefined)
      ) as CSSProperties;
    });

    return {
      size,
      imageUrl,
      alt,
      sectionStyle,
      imgStyle
    };
  },
  render() {
    return h('div', { style: this.sectionStyle }, [
      h('img', {
        alt: this.alt,
        src: this.imageUrl,
        height: this.size,
        width: this.size,
        style: this.imgStyle
      })
    ]);
  }
});

export default Avatar;
