import assert from 'node:assert/strict'
import {test} from 'node:test'
import {BinaryTemplate, t} from '../source/streamable-binary-serializer.js'

test('reads little-endian u16 wire bytes and writes the same bytes', () => {
  const template = new BinaryTemplate(t.u16)
  const bytes = Uint8Array.of(0x34, 0x12)
  assert.equal(template.fromBytes(bytes), 0x1234)
  assert.deepEqual(template.toBytes(0x1234), bytes)
})

test('round-trips a nested value with the byte and stream APIs', async () => {
  const template = new BinaryTemplate(t.any)
  const value = {title: 'sample', count: 2n ** 70n, bytes: Uint8Array.of(0, 255)}
  assert.deepEqual(template.fromBytes(template.toBytes(value)), value)
  assert.deepEqual(await template.fromReadable(template.getReadable(value)), value)
})
