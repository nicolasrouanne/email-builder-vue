import { defineComponent, computed, h } from 'vue';
import { z } from 'zod';
import { Text, TextPropsSchema } from '@usewaypoint/block-text-vue';
import { Button, ButtonPropsSchema } from '@usewaypoint/block-button-vue';
import { Image, ImagePropsSchema } from '@usewaypoint/block-image-vue';

// Import other block components as needed
// import { Avatar, AvatarPropsSchema } from '@usewaypoint/block-avatar-vue';
// import { Heading, HeadingPropsSchema } from '@usewaypoint/block-heading-vue';
// import { Html, HtmlPropsSchema } from '@usewaypoint/block-html-vue';
// import { Spacer, SpacerPropsSchema } from '@usewaypoint/block-spacer-vue';
// import { Divider, DividerPropsSchema } from '@usewaypoint/block-divider-vue';

import {
  buildBlockComponent,
  buildBlockConfigurationDictionary,
  buildBlockConfigurationSchema,
} from '@usewaypoint/document-core-vue';

// Reader dictionary for rendering blocks
const READER_DICTIONARY = buildBlockConfigurationDictionary({
  Text: {
    schema: TextPropsSchema,
    Component: Text,
  },
  Button: {
    schema: ButtonPropsSchema,
    Component: Button,
  },
  Image: {
    schema: ImagePropsSchema,
    Component: Image,
  },
  // Add other blocks as needed
});

const ReaderBlockSchema = buildBlockConfigurationSchema({
  Text: TextPropsSchema,
  Button: ButtonPropsSchema,
  Image: ImagePropsSchema,
  // Add other blocks as needed
});

const ReaderDocumentSchema = z.record(ReaderBlockSchema);

export type TReaderBlock = z.infer<typeof ReaderBlockSchema>;
export type TReaderDocument = Record<string, TReaderBlock>;

const ReaderBlock = buildBlockComponent(READER_DICTIONARY);

export const ReaderBlockComponent = defineComponent({
  name: 'ReaderBlock',
  props: {
    id: {
      type: String,
      required: true
    }
  },
  setup(props: { id: string }) {
    // This would need to be connected to a document store
    const document = computed(() => ({})); // Placeholder
    const block = computed(() => document.value[props.id]);
    
    return {
      block
    };
  },
  render() {
    if (!this.block) {
      return null;
    }
    
    return h(ReaderBlock, {
      type: this.block.type,
      data: this.block.data
    });
  }
});

export const Reader = defineComponent({
  name: 'Reader',
  props: {
    document: {
      type: Object as () => TReaderDocument,
      required: true
    },
    rootBlockId: {
      type: String,
      required: true
    }
  },
  setup(props: { document: TReaderDocument; rootBlockId: string }) {
    const renderBlock = (id: string) => {
      const block = props.document[id];
      if (!block) return null;
      
      return h(ReaderBlock, {
        type: block.type,
        data: block.data
      });
    };

    const renderChildren = (block: TReaderBlock) => {
      if (!block.data?.childrenIds) return [];
      
      return block.data.childrenIds.map((childId: string) => renderBlock(childId));
    };

    return {
      renderBlock,
      renderChildren
    };
  },
  render() {
    const rootBlock = this.document[this.rootBlockId];
    if (!rootBlock) {
      return null;
    }

    return h('div', {}, this.renderChildren(rootBlock));
  }
});

export default Reader;
