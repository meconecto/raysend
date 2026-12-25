import { expect, it } from 'vitest'
import { formatBytes } from '../../src/utils/format-bytes'

it.each([
  [0, '0 bytes'],
  [999, '999 bytes'],
  [1500, '1,5 KB'],
  [248_000_000, '248 MB'],
  [5e15, '5.000 TB'],
])('formats %d as %s', (bytes, text) => {
  expect(formatBytes(bytes)).toBe(text)
})
