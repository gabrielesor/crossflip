"""Render the original geometric CrossFlip icon with the standard library."""
from pathlib import Path
import math
import struct
import zlib

INK = (43, 29, 47)
AMBER = (255, 194, 77)
PAPER = (248, 242, 231)


def rounded(x, y, cx, cy, half, radius):
    return math.hypot(max(abs(x - cx) - half + radius, 0),
                      max(abs(y - cy) - half + radius, 0)) <= radius


def pixel(x, y, maskable):
    if not maskable and not rounded(x, y, .5, .5, .47, .12):
        return (*PAPER, 0)
    for dx, dy in [(0, 0), (0, -1), (-1, 0), (1, 0), (0, 1)]:
        cx, cy = .5 + dx * .19, .5 + dy * .19
        if rounded(x, y, cx, cy, .082, .023):
            if dx == dy == 0 and math.hypot(x - cx, y - cy) < .024:
                return (*INK, 255)
            return (*AMBER, 255)
    return (*INK, 255)


def chunk(kind, payload):
    return (struct.pack('!I', len(payload)) + kind + payload
            + struct.pack('!I', zlib.crc32(kind + payload)))


def render(size, maskable):
    raw = bytearray()
    for y in range(size):
        raw.append(0)
        for x in range(size):
            samples = [pixel((x + dx) / size, (y + dy) / size, maskable)
                       for dx, dy in [(.25, .25), (.25, .75), (.75, .25), (.75, .75)]]
            raw.extend(sum(sample[channel] for sample in samples) // 4 for channel in range(4))
    return (b'\x89PNG\r\n\x1a\n'
            + chunk(b'IHDR', struct.pack('!IIBBBBB', size, size, 8, 6, 0, 0, 0))
            + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b''))


if __name__ == '__main__':
    directory = Path(__file__).resolve().parents[1] / 'site' / 'icons'
    for name, size, maskable in [
        ('180', 180, True), ('192', 192, False), ('512', 512, False), ('maskable', 512, True)
    ]:
        (directory / f'icon-{name}.png').write_bytes(render(size, maskable))
