// Entry for the make.fun news-image-20261128 bounty.
//
// The entry image lives in this repository as entry.png: a dense one-page
// summary of the world's news of Saturday, 28 November 2026, drawn in this
// session (36 dated stories, 9 regions, plus a timeline and a world map).
// This program only copies that file into the output directory, after
// checking it is a whole PNG or JPEG inside the bounty limits. It uses
// Node's standard library only, reads no network, and writes the exact
// same bytes on every run.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const JPEG_MAGIC = Buffer.from([0xff, 0xd8, 0xff]);

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

function checkPngSize(bytes: Buffer): void {
  // PNG: 8-byte signature, then a 25-byte IHDR chunk. Width and height
  // are big-endian uint32 at offsets 16 and 20.
  if (bytes.length < 33 || bytes.toString("ascii", 12, 16) !== "IHDR") {
    throw new Error("PNG file has no IHDR chunk where one is expected");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width > MAX_SIDE || height > MAX_SIDE) {
    throw new Error(`PNG is ${width}x${height}, over the ${MAX_SIDE}px limit`);
  }
  console.log(`PNG dimensions: ${width}x${height}`);
}

function checkJpegSize(bytes: Buffer): void {
  // JPEG: walk the marker segments until a Start Of Frame marker
  // (0xC0-0xCF except 0xC4, 0xC8, 0xCC) gives height then width.
  let pos = 2;
  while (pos + 9 < bytes.length) {
    if (bytes[pos] !== 0xff) {
      throw new Error("JPEG marker stream is malformed");
    }
    const marker = bytes[pos + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      pos += 2;
      continue;
    }
    const length = bytes.readUInt16BE(pos + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      const height = bytes.readUInt16BE(pos + 5);
      const width = bytes.readUInt16BE(pos + 7);
      if (width > MAX_SIDE || height > MAX_SIDE) {
        throw new Error(`JPEG is ${width}x${height}, over the ${MAX_SIDE}px limit`);
      }
      console.log(`JPEG dimensions: ${width}x${height}`);
      return;
    }
    pos += 2 + length;
  }
  throw new Error("JPEG file has no Start Of Frame marker");
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, "entry.png");
  const bytes = readFileSync(source);

  const isPng = bytes.subarray(0, 8).equals(PNG_MAGIC);
  const isJpeg = bytes.subarray(0, 3).equals(JPEG_MAGIC);
  if (!isPng && !isJpeg) {
    throw new Error("entry.png is neither a PNG nor a JPEG (bad magic bytes)");
  }
  if (bytes.length > MAX_BYTES) {
    throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
  }
  if (isPng) {
    checkPngSize(bytes);
  } else {
    checkJpegSize(bytes);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.png");
  writeFileSync(target, bytes);

  // Read the copy back and confirm it is byte-identical to the source.
  const written = readFileSync(target);
  if (!written.equals(bytes)) {
    throw new Error("written entry.png differs from the source file");
  }
  console.log(`wrote ${target} (${bytes.length} bytes, sha256 ${sha256(bytes)})`);
}

main();
