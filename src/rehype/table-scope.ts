import {visit} from 'unist-util-visit';

/**
 * Add `scope="col"` to table header cells.
 *
 * Markdown tables only produce `<th>` elements in `<thead>`, so every header is
 * a column header. Docusaurus does not add the attribute itself, and without it
 * screen readers cannot reliably associate a cell with its column.
 */
export default function rehypeTableScope() {
  return (tree: any) => {
    visit(tree, 'element', (node: any) => {
      if (node.tagName !== 'table') {
        return;
      }
      visit(node, 'element', (child: any) => {
        if (child.tagName !== 'th') {
          return;
        }
        child.properties = child.properties || {};
        if (!child.properties.scope) {
          child.properties.scope = 'col';
        }
      });
    });
  };
}
