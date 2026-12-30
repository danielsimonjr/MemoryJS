// AssemblyScript posting-list intersection kernels for OptimizedInvertedIndex.
// Compiled with: --runtime stub --optimizeLevel 3 --shrinkLevel 0 --noAssert --importMemory
//
// All posting lists are packed contiguously inside the imported linear memory
// during finalize(), so multi-way intersections run with zero copy overhead
// and expose zero-copy Uint32Array subarray views to JavaScript callers.

/**
 * Two-pointer merge intersection of two sorted ascending u32 posting lists.
 * Writes matching doc IDs into `outPtr` and returns the match count.
 */
export function intersectTwoPointer(
  aPtr: usize,
  aLen: i32,
  bPtr: usize,
  bLen: i32,
  outPtr: usize,
): i32 {
  let i: usize = 0;
  let j: usize = 0;
  let k: usize = 0;
  const aEnd: usize = (<usize>aLen) << 2;
  const bEnd: usize = (<usize>bLen) << 2;

  while (i < aEnd && j < bEnd) {
    const va: u32 = load<u32>(aPtr + i);
    const vb: u32 = load<u32>(bPtr + j);
    if (va == vb) {
      store<u32>(outPtr + k, va);
      k += 4;
      i += 4;
      j += 4;
    } else if (va < vb) {
      i += 4;
    } else {
      j += 4;
    }
  }
  return <i32>(k >> 2);
}

/**
 * Exponential (galloping) + binary search intersection for unbalanced sorted
 * u32 posting lists (caller guarantees aLen <= bLen).
 * Writes matching doc IDs into `outPtr` and returns the match count.
 */
export function intersectGallop(
  aPtr: usize,
  aLen: i32,
  bPtr: usize,
  bLen: i32,
  outPtr: usize,
): i32 {
  let j: i32 = 0;
  let k: usize = 0;

  for (let i: i32 = 0; i < aLen; i++) {
    const target: u32 = load<u32>(aPtr + ((<usize>i) << 2));
    if (j >= bLen) break;
    let cur: u32 = load<u32>(bPtr + ((<usize>j) << 2));
    if (cur < target) {
      let step: i32 = 1;
      let hi: i32 = j + step;
      while (hi < bLen && load<u32>(bPtr + ((<usize>hi) << 2)) < target) {
        j = hi;
        step <<= 1;
        hi = j + step;
      }
      let lo: i32 = j + 1;
      if (hi >= bLen) hi = bLen - 1;
      while (lo <= hi) {
        const mid: i32 = (lo + hi) >>> 1;
        const mv: u32 = load<u32>(bPtr + ((<usize>mid) << 2));
        if (mv < target) lo = mid + 1;
        else hi = mid - 1;
      }
      j = lo;
      if (j >= bLen) break;
      cur = load<u32>(bPtr + ((<usize>j) << 2));
    }
    if (cur == target) {
      store<u32>(outPtr + k, target);
      k += 4;
      j++;
    }
  }
  return <i32>(k >> 2);
}
