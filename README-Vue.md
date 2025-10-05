# EmailBuilder.js - Vue.js Edition

This is a Vue.js port of the original React-based EmailBuilder.js project. It provides the same functionality for building email templates but uses Vue.js 3 with Composition API and Pinia for state management.

## 🚀 Quick Start

To run the Vue.js version of the email builder:

```bash
cd packages/editor-sample-vue
npm install
npm run dev
```

The application will be available at `http://localhost:5173`.

## 📁 Project Structure

The Vue.js version maintains the same modular structure as the original:

```
packages/
├── document-core-vue/          # Core Vue.js document building utilities
├── block-text-vue/             # Vue.js Text block component
├── block-button-vue/           # Vue.js Button block component
├── block-image-vue/            # Vue.js Image block component
├── email-builder-vue/          # Vue.js email rendering library
└── editor-sample-vue/          # Complete Vue.js editor application
```

## 🔧 Key Differences from React Version

### 1. State Management
- **React**: Uses Zustand
- **Vue.js**: Uses Pinia with Composition API

### 2. Component Architecture
- **React**: Class and functional components with hooks
- **Vue.js**: Composition API with `<script setup>` syntax

### 3. Rendering
- **React**: JSX with React.createElement
- **Vue.js**: Template syntax with render functions for dynamic components

### 4. Build System
- **React**: Uses Vite with React plugin
- **Vue.js**: Uses Vite with Vue plugin

## 🧩 Core Packages

### @usewaypoint/document-core-vue
The core library for building block-based documents in Vue.js:

```typescript
import { buildBlockComponent, buildBlockConfigurationDictionary } from '@usewaypoint/document-core-vue';

const dictionary = buildBlockConfigurationDictionary({
  Text: {
    schema: TextPropsSchema,
    Component: TextComponent,
  }
});

const BlockComponent = buildBlockComponent(dictionary);
```

### @usewaypoint/block-*-vue
Individual block components converted to Vue.js:

```vue
<template>
  <div :style="textStyle">{{ text }}</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { TextPropsSchema, type TextProps } from '@usewaypoint/block-text-vue';

const props = defineProps<TextProps>();

const textStyle = computed(() => ({
  color: props.style?.color || '#000',
  fontSize: props.style?.fontSize ? `${props.style.fontSize}px` : '16px',
  // ... other styles
}));
</script>
```

### @usewaypoint/email-builder-vue
Vue.js email rendering library:

```typescript
import { Reader, renderToStaticMarkup } from '@usewaypoint/email-builder-vue';

// Render in Vue component
<Reader :document="emailDocument" rootBlockId="root" />

// Render to static HTML (requires SSR setup)
const html = await renderToStaticMarkup(emailDocument, { rootBlockId: 'root' });
```

## 🏗️ Architecture

### State Management with Pinia

```typescript
// stores/editor.ts
export const useEditorStore = defineStore('editor', () => {
  const document = ref(getConfiguration(window.location.hash));
  const selectedBlockId = ref<string | null>(null);
  
  const getSelectedBlock = computed(() => {
    if (!selectedBlockId.value) return null;
    return document.value[selectedBlockId.value] || null;
  });
  
  function setDocument(newDocument: Record<string, any>) {
    document.value = { ...document.value, ...newDocument };
  }
  
  return { document, selectedBlockId, getSelectedBlock, setDocument };
});
```

### Component Communication

```vue
<!-- Parent component -->
<template>
  <EditorBlock :id="blockId" @block-selected="handleBlockSelected" />
</template>

<script setup lang="ts">
const handleBlockSelected = (blockId: string) => {
  editorStore.setSelectedBlockId(blockId);
};
</script>
```

## 🎨 Styling

The Vue.js version maintains the same visual design as the React version but uses:

- **Scoped CSS** for component-specific styles
- **CSS-in-JS alternatives** using Vue's style binding
- **CSS Custom Properties** for theming

## 🚀 Features

✅ **Complete Feature Parity**
- Visual email editor with drag-and-drop
- Real-time preview
- JSON/HTML export
- Sample templates
- Block inspector with style controls
- Responsive design (desktop/mobile views)

✅ **Vue.js Best Practices**
- Composition API
- TypeScript support
- Reactive state management
- Component composition
- Template refs for DOM manipulation

✅ **Developer Experience**
- Hot module replacement
- TypeScript integration
- ESLint configuration
- Vite build system

## 🔄 Migration from React

If you're migrating from the React version:

1. **Replace React imports** with Vue equivalents:
   ```typescript
   // React
   import { useState, useEffect } from 'react';
   
   // Vue.js
   import { ref, onMounted } from 'vue';
   ```

2. **Convert components**:
   ```typescript
   // React
   function MyComponent({ prop }: Props) {
     const [state, setState] = useState('');
     return <div>{state}</div>;
   }
   
   // Vue.js
   <script setup lang="ts">
   interface Props { prop: string }
   const props = defineProps<Props>();
   const state = ref('');
   </script>
   <template><div>{{ state }}</div></template>
   ```

3. **Update state management**:
   ```typescript
   // React + Zustand
   const document = useDocument();
   
   // Vue.js + Pinia
   const editorStore = useEditorStore();
   const document = computed(() => editorStore.document);
   ```

## 🛠️ Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup
```bash
# Install dependencies
npm install

# Build all packages
npm run build

# Run development server
cd packages/editor-sample-vue
npm run dev
```

### Testing
```bash
# Run tests (when implemented)
npm test

# Lint code
npm run lint
```

## 📦 Package Scripts

Each package includes standard scripts:

```json
{
  "scripts": {
    "build": "npx tsc",
    "dev": "vite",
    "preview": "vite preview"
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - same as the original project.

## 🙏 Acknowledgments

This Vue.js port maintains the same architecture and functionality as the original EmailBuilder.js project by Waypoint. The conversion preserves the excellent design and user experience while adapting to Vue.js patterns and best practices.
