// Expressive Code plugin: make every code block keyboard-scrollable (WCAG 2.1.1, axe scrollable-region-focusable).
function walk(node, fn) {
  fn(node);
  for (const child of node.children ?? []) walk(child, fn);
}

export function focusablePre() {
  return {
    name: 'focusable-pre',
    hooks: {
      postprocessRenderedBlock: ({ renderData }) => {
        walk(renderData.blockAst, (node) => {
          if (node.type === 'element' && node.tagName === 'pre') node.properties.tabIndex = 0;
        });
      },
    },
  };
}
