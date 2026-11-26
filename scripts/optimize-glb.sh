#!/usr/bin/env bash
set -euo pipefail

# Optimize 3D anatomy models (.glb) with Draco geometry compression and WebP textures.
# Target budget from Blueprint: < 4 MB per module (hard limit < 5 MB).

if [ "$#" -lt 2 ]; then
  echo "Penggunaan: bash scripts/optimize-glb.sh <input.glb> <output.glb>"
  exit 1
fi

INPUT_FILE="$1"
OUTPUT_FILE="$2"

if [ ! -f "$INPUT_FILE" ]; then
  echo "Error: File input '$INPUT_FILE' tidak ditemukan."
  exit 1
fi

mkdir -p "$(dirname "$OUTPUT_FILE")"

echo "Mengoptimasi '$INPUT_FILE' -> '$OUTPUT_FILE' (Draco + WebP)..."
npx @gltf-transform/cli optimize "$INPUT_FILE" "$OUTPUT_FILE" \
  --compress draco \
  --texture-compress webp

FILE_SIZE_BYTES=$(wc -c < "$OUTPUT_FILE" | tr -d ' ')
MAX_TARGET_BYTES=$((4 * 1024 * 1024))

echo "Ukuran hasil: ${FILE_SIZE_BYTES} bytes"
if [ "$FILE_SIZE_BYTES" -gt "$MAX_TARGET_BYTES" ]; then
  echo "PERINGATAN: Ukuran file melebihi target 4 MB. Lakukan decimate polycount di Blender (target 50k-80k triangles)."
else
  echo "OK: Ukuran file berada di bawah target 4 MB."
fi
