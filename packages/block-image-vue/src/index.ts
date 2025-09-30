import { defineComponent, computed } from 'vue';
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

export const ImagePropsSchema = z.object({
  style: z
    .object({
      padding: PADDING_SCHEMA,
      backgroundColor: z
        .string()
        .regex(/^#[0-9a-fA-F]{6}$/)
        .optional()
        .nullable(),
      textAlign: z.enum(['center', 'left', 'right']).optional().nullable(),
    })
    .optional()
    .nullable(),
  props: z
    .object({
      width: z.number().optional().nullable(),
      height: z.number().optional().nullable(),
      url: z.string().optional().nullable(),
      alt: z.string().optional().nullable(),
      linkHref: z.string().optional().nullable(),
      contentAlignment: z.enum(['top', 'middle', 'bottom']).optional().nullable(),
    })
    .optional()
    .nullable(),
});

export type ImageProps = z.infer<typeof ImagePropsSchema>;

export const Image = defineComponent({
  name: 'Image',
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
  setup(props: ImageProps) {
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

    const url = computed(() => props.props?.url ?? '');
    const alt = computed(() => props.props?.alt ?? '');
    const linkHref = computed(() => props.props?.linkHref);

    return {
      sectionStyle,
      imgStyle,
      url,
      alt,
      linkHref
    };
  },
  render() {
    const img = (
      <img
        src={this.url}
        alt={this.alt}
        style={this.imgStyle}
        border="0"
      />
    );

    if (this.linkHref) {
      return (
        <div style={this.sectionStyle}>
          <a href={this.linkHref} target="_blank">
            {img}
          </a>
        </div>
      );
    }

    return (
      <div style={this.sectionStyle}>
        {img}
      </div>
    );
  }
});

export default Image;
