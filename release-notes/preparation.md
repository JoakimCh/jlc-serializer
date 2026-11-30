# Release preparation

The core streamable binary serializer matches the archived source after trimming surrounding whitespace. The local BigInt helper additionally provides toBytes(bigInt) for unsigned network-byte-order output. This helper is preserved in the preparation branch.

See the main README and documentation.md for the BinaryTemplate API, type declarations, constraints and extension examples. Existing examples need an additional copy-edit and execution pass before a stable release.

## Validation priorities

- Signed and unsigned BigInt round trips, both endiannesses, boundary and overflow cases.
- Fixed-width numbers and bitfields.
- Stream fragmentation and malformed input.
- Browser, Node.js and Deno compatibility.
- Document the wire format before changing serialized output.

Experimental 0.x; do not treat untrusted data parsing as hardened. Existing MIT license retained.
