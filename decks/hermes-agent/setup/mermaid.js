// Mermaid 12 defaults to the ELK layout and the "neo" look, which makes the
// diagrams on slides 31 and 37 taller than the page. Keep the Mermaid 11 defaults.
export default () => ({
  layout: 'dagre',
  look: 'classic',
  flowchart: { curve: 'basis', wrappingWidth: 200 },
})
