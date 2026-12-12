// Node cannot import an SVG; a site's bundler does. For the tests, an SVG import is its path.
export async function load(url, context, nextLoad) {
  if (url.endsWith(".svg")) return { format: "module", source: `export default ${JSON.stringify(new URL(url).pathname)}`, shortCircuit: true }
  return nextLoad(url, context)
}
