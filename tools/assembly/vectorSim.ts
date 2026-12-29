// AssemblyScript SIMD vector similarity kernels.
// Compiled with: --runtime stub --optimizeLevel 3 --shrinkLevel 0 --noAssert --enable simd --importMemory
//
// Memory layout is caller-managed inside the imported linear memory so
// vector stores keep their slabs directly resident in WASM memory (zero
// per-search matrix copy, zero per-element JS<->WASM boundary crossings).
// All pointers are byte offsets, 64-byte aligned by the host for optimal v128 loads.

/**
 * Batch cosine similarity for a contiguous Float32 matrix against a Float32 query.
 * Writes `count` Float32 scores into `outPtr`.
 *
 * Uses 4x unrolled f32x4 SIMD (16 floats / 64 bytes per inner loop step).
 * Preserves IEEE-754 NaN propagation and zero-vector -> 0.0 semantics.
 */
export function batchCosineF32(
  matrixPtr: usize,
  normsPtr: usize,
  queryPtr: usize,
  outPtr: usize,
  count: i32,
  dim: i32,
  queryNorm: f32,
  clamp: i32,
): void {
  const countU: usize = <usize>count;
  if (queryNorm == 0.0) {
    for (let row: usize = 0; row < countU; row++) {
      store<f32>(outPtr + (row << 2), 0.0);
    }
    return;
  }

  const dimBytes: usize = (<usize>dim) << 2;
  const unrollEnd: usize = dimBytes & ~(<usize>63);
  const vecEnd: usize = dimBytes & ~(<usize>15);
  let rowPtr: usize = matrixPtr;

  for (let row: usize = 0; row < countU; row++) {
    const rowNorm: f32 = load<f32>(normsPtr + (row << 2));
    const denom: f32 = queryNorm * rowNorm;
    if (denom == 0.0) {
      store<f32>(outPtr + (row << 2), 0.0);
      rowPtr += dimBytes;
      continue;
    }

    let acc0 = f32x4.splat(0.0);
    let acc1 = f32x4.splat(0.0);
    let acc2 = f32x4.splat(0.0);
    let acc3 = f32x4.splat(0.0);
    let i: usize = 0;

    for (; i < unrollEnd; i += 64) {
      acc0 = f32x4.add(acc0, f32x4.mul(v128.load(rowPtr + i), v128.load(queryPtr + i)));
      acc1 = f32x4.add(acc1, f32x4.mul(v128.load(rowPtr + i + 16), v128.load(queryPtr + i + 16)));
      acc2 = f32x4.add(acc2, f32x4.mul(v128.load(rowPtr + i + 32), v128.load(queryPtr + i + 32)));
      acc3 = f32x4.add(acc3, f32x4.mul(v128.load(rowPtr + i + 48), v128.load(queryPtr + i + 48)));
    }

    acc0 = f32x4.add(f32x4.add(acc0, acc1), f32x4.add(acc2, acc3));

    for (; i < vecEnd; i += 16) {
      acc0 = f32x4.add(acc0, f32x4.mul(v128.load(rowPtr + i), v128.load(queryPtr + i)));
    }

    let dot: f32 =
      f32x4.extract_lane(acc0, 0) +
      f32x4.extract_lane(acc0, 1) +
      f32x4.extract_lane(acc0, 2) +
      f32x4.extract_lane(acc0, 3);

    for (; i < dimBytes; i += 4) {
      dot += load<f32>(rowPtr + i) * load<f32>(queryPtr + i);
    }

    let sim: f32 = dot / denom;
    if (clamp != 0) {
      if (sim > 1.0) sim = 1.0;
      else if (sim < -1.0) sim = -1.0;
    }
    store<f32>(outPtr + (row << 2), sim);
    rowPtr += dimBytes;
  }
}

/**
 * Batch asymmetric cosine similarity: full-precision Float32 query against
 * 8-bit scalar-quantized Uint8 matrix (`reconstructed = u8 * scale + min`).
 *
 * Uses the identity:
 *   dot(q, u8 * scale + min) = scale * dot(q, u8) + min * sum(q)
 * with precomputed reconstructed vector norms in `normsPtr`.
 *
 * Processes 16 u8 elements per SIMD iteration (u8x16 -> u16x8 -> u32x4 -> f32x4).
 */
export function batchAsymmetricCosineU8(
  matrixPtr: usize,
  normsPtr: usize,
  queryPtr: usize,
  outPtr: usize,
  count: i32,
  dim: i32,
  queryNorm: f64,
  scale: f64,
  minTimesQSum: f64,
): void {
  const countU: usize = <usize>count;
  if (queryNorm == 0.0) {
    for (let row: usize = 0; row < countU; row++) {
      store<f64>(outPtr + (row << 3), 0.0);
    }
    return;
  }

  const dimU: usize = <usize>dim;
  const unrollEnd: usize = dimU & ~(<usize>15);
  let rowPtr: usize = matrixPtr;

  for (let row: usize = 0; row < countU; row++) {
    const rowNorm: f64 = load<f64>(normsPtr + (row << 3));
    const denom: f64 = queryNorm * rowNorm;
    if (denom == 0.0) {
      store<f64>(outPtr + (row << 3), 0.0);
      rowPtr += dimU;
      continue;
    }

    let acc0 = f32x4.splat(0.0);
    let acc1 = f32x4.splat(0.0);
    let acc2 = f32x4.splat(0.0);
    let acc3 = f32x4.splat(0.0);
    let i: usize = 0;

    for (; i < unrollEnd; i += 16) {
      const bytes = v128.load(rowPtr + i);
      const lo16 = i16x8.extend_low_i8x16_u(bytes);
      const hi16 = i16x8.extend_high_i8x16_u(bytes);
      const qOff: usize = i << 2;

      acc0 = f32x4.add(
        acc0,
        f32x4.mul(f32x4.convert_i32x4_u(i32x4.extend_low_i16x8_u(lo16)), v128.load(queryPtr + qOff)),
      );
      acc1 = f32x4.add(
        acc1,
        f32x4.mul(f32x4.convert_i32x4_u(i32x4.extend_high_i16x8_u(lo16)), v128.load(queryPtr + qOff + 16)),
      );
      acc2 = f32x4.add(
        acc2,
        f32x4.mul(f32x4.convert_i32x4_u(i32x4.extend_low_i16x8_u(hi16)), v128.load(queryPtr + qOff + 32)),
      );
      acc3 = f32x4.add(
        acc3,
        f32x4.mul(f32x4.convert_i32x4_u(i32x4.extend_high_i16x8_u(hi16)), v128.load(queryPtr + qOff + 48)),
      );
    }

    acc0 = f32x4.add(f32x4.add(acc0, acc1), f32x4.add(acc2, acc3));
    let rawDot: f64 =
      <f64>f32x4.extract_lane(acc0, 0) +
      <f64>f32x4.extract_lane(acc0, 1) +
      <f64>f32x4.extract_lane(acc0, 2) +
      <f64>f32x4.extract_lane(acc0, 3);

    for (; i < dimU; i++) {
      rawDot += (<f64>load<u8>(rowPtr + i)) * (<f64>load<f32>(queryPtr + (i << 2)));
    }

    const dot: f64 = scale * rawDot + minTimesQSum;
    store<f64>(outPtr + (row << 3), dot / denom);
    rowPtr += dimU;
  }
}
