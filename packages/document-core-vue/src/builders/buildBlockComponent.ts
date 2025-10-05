import { defineComponent, h } from 'vue';
import { BaseZodDictionary, BlockConfiguration, DocumentBlocksDictionary } from '../utils';

/**
 * @param blocks Main DocumentBlocksDictionary
 * @returns Vue component that can render a BlockConfiguration that is compatible with blocks
 */
export default function buildBlockComponent<T extends BaseZodDictionary>(blocks: DocumentBlocksDictionary<T>) {
  return defineComponent({
    name: 'BlockComponent',
    props: {
      type: {
        type: String,
        required: true
      },
      data: {
        type: Object,
        required: true
      }
    },
    setup(props: BlockConfiguration<T>) {
      return () => {
        const Component = blocks[props.type as keyof T].Component;
        return h(Component, props.data);
      };
    }
  });
}
