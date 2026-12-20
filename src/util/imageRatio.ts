import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Läser bredd/höjd ur en bild i /public vid byggtid (PNG/WebP/JPEG),
 * så att bildrutan får bildens egna proportioner och inget beskärs.
 * Faller tillbaka på 3:2 om formatet inte känns igen.
 */
export function imageRatio(src: string, fallback = 3 / 2): number {
  try {
    const b = readFileSync(join(process.cwd(), "public", src));
    // PNG
    if (b.readUInt32BE(0) === 0x89504e47) {
      return b.readUInt32BE(16) / b.readUInt32BE(20);
    }
    // WebP
    if (b.toString("ascii", 0, 4) === "RIFF") {
      const t = b.toString("ascii", 12, 16);
      if (t === "VP8X")
        return (1 + b.readUIntLE(24, 3)) / (1 + b.readUIntLE(27, 3));
      if (t === "VP8 ")
        return (b.readUInt16LE(26) & 0x3fff) / (b.readUInt16LE(28) & 0x3fff);
      if (t === "VP8L") {
        const n = b.readUInt32LE(21);
        return ((n & 0x3fff) + 1) / (((n >> 14) & 0x3fff) + 1);
      }
    }
    // JPEG: leta upp SOF-markören
    if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length) {
        const marker = b[i + 1];
        const len = b.readUInt16BE(i + 2);
        if (
          marker >= 0xc0 &&
          marker <= 0xcf &&
          ![0xc4, 0xc8, 0xcc].includes(marker)
        ) {
          return b.readUInt16BE(i + 7) / b.readUInt16BE(i + 5);
        }
        i += 2 + len;
      }
    }
  } catch {}
  return fallback;
}
