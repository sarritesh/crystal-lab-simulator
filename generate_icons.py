"""Generate PWA icons. Run: python generate_icons.py"""
import struct
import zlib
import os

def png_chunk(tag, data):
    crc = zlib.crc32(tag + data) & 0xffffffff
    return struct.pack('>I', len(data)) + tag + data + struct.pack('>I', crc)

def make_png(size, path):
    bg = (10, 14, 23)
    accent = (110, 231, 247)
    purple = (167, 139, 250)

    rows = []
    cx = cy = size // 2
    r = int(size * 0.32)

    for y in range(size):
        row = b'\x00'
        for x in range(size):
            dx, dy = x - cx, y - cy
            dist = (dx * dx + dy * dy) ** 0.5

            if dist < r * 0.35:
                row += bytes(accent)
            elif dist < r and abs(dx) + abs(dy * 1.4) < r * 1.1:
                t = max(-1, min(1, (dx + dy) / (r * 2)))
                row += bytes([
                    max(0, min(255, int(accent[0] * (1 - t) + purple[0] * t))),
                    max(0, min(255, int(accent[1] * (1 - t) + purple[1] * t))),
                    max(0, min(255, int(accent[2] * (1 - t) + purple[2] * t))),
                ])
            else:
                row += bytes(bg)
        rows.append(row)

    raw = b''.join(rows)
    compressed = zlib.compress(raw, 9)

    ihdr = struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0)
    png = b'\x89PNG\r\n\x1a\n'
    png += png_chunk(b'IHDR', ihdr)
    png += png_chunk(b'IDAT', compressed)
    png += png_chunk(b'IEND', b'')

    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'wb') as f:
        f.write(png)
    print(f'Created {path}')

if __name__ == '__main__':
    base = os.path.join(os.path.dirname(__file__), 'icons')
    make_png(192, os.path.join(base, 'icon-192.png'))
    make_png(512, os.path.join(base, 'icon-512.png'))