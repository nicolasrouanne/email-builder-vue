import { renderToString } from 'vue/server-renderer';
import { createSSRApp } from 'vue';
import Reader from '../Reader/core';

/**
 * Renders a Vue email document to static HTML markup
 */
export default async function renderToStaticMarkup(
  document: any,
  options: { rootBlockId: string }
): Promise<string> {
  const app = createSSRApp(Reader, {
    document,
    rootBlockId: options.rootBlockId
  });

  try {
    const html = await renderToString(app);
    return html;
  } catch (error) {
    console.error('Error rendering to static markup:', error);
    throw error;
  }
}
