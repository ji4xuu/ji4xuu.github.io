# zlib

`zlib` compresses and decompresses binary streams using DEFLATE, optionally wrapped in zlib or gzip framing. It also exposes checksums.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `zlib.compress(data,level=-1)` | Return zlib-wrapped compressed bytes. Level 0–9 controls compression. |
| `zlib.decompress(data,wbits=MAX_WBITS,bufsize=DEF_BUF_SIZE)` | Return decompressed bytes. `wbits` selects the stream format and window. |
| `zlib.compressobj(level=-1,wbits=MAX_WBITS)` | Create an incremental compressor. |
| `compressor.compress(chunk), compressor.flush()` | Return available compressed bytes and finish the stream. |
| `zlib.decompressobj(wbits=MAX_WBITS)` | Create an incremental decompressor. |
| `decoder.decompress(data,max_length=0), decoder.eof` | Read output, optionally bounded, and check completion of the compressed stream. |
| `zlib.crc32(data,value=0), adler32(data,value=1)` | Return unsigned 32-bit checksums. |

## Examples

```python
import zlib

data = b"reference record\n" * 100
encoded = zlib.compress(data, level=6)
assert zlib.decompress(encoded) == data
assert len(encoded) < len(data)

compressor = zlib.compressobj(wbits=-15)
raw = compressor.compress(data) + compressor.flush()
assert zlib.decompress(raw, wbits=-15) == data

decoder = zlib.decompressobj()
decoded = decoder.decompress(encoded[:10])
decoded += decoder.decompress(encoded[10:])
assert decoder.eof and decoded == data
```

## Common Mistakes

- The usual default expects zlib framing. `wbits=-15` handles raw DEFLATE, while `wbits=31` handles gzip framing.
- An incremental compressor may buffer data. Concatenate every output chunk and the final flush result.
- When using `max_length`, `unconsumed_tail` may contain input still to process. `unused_data` holds bytes beyond the completed stream.
- Bound output sizes for untrusted compressed data. The `bufsize` argument only sets an initial allocation estimate.

## Related Topics

- [zipfile](zipfile.md)
- [tarfile](tarfile.md)
- [binascii](../encoding-and-binary-data/binascii.md)

## References

- [zlib — Python documentation](https://docs.python.org/3.12/library/zlib.html)
