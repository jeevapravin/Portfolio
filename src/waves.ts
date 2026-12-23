// Each lobe ends at the same node for every amplitude.
export const wave = (nodes: number[], y: number, height: number) =>
  nodes.reduce((d, x, i) => {
    if (!i) return 'M' + x + ' ' + y
    const a = nodes[i - 1],
      r = (x - a) * 0.38,
      h = y + height * (i % 2 ? 1 : -1)
    return d + ' C' + (a + r) + ' ' + h + ' ' + (x - r) + ' ' + h + ' ' + x + ' ' + y
  }, '')
