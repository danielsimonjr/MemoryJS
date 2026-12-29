// AssemblyScript Levenshtein edit distance kernels.
// Compiled with: --runtime stub --optimizeLevel 3 --shrinkLevel 0 --noAssert --initialMemory 10 --maximumMemory 10
//
// Memory layout (10 fixed pages = 655,360 bytes):
//   1024   .. 525312 : 65536 * u64 character position mask table (512 KB, zeroed per call)
//   525312 .. 590848 : input UTF-16 code units (32768 * u16 = 64 KB; supports m + n <= 32768)
//   590848 .. 623616 : horizontal edge carry buffer for multi-word Myers (32768 * i8 = 32 KB)
//   623616 .. 655360 : single-row i32 DP buffer for tight Ukkonen banded DP (7936 * i32)

const MASKS: usize = 1024;
const INPUT: usize = 525312;
const HCARRY: usize = 590848;
const DPROW: usize = 623616;
const INF: i32 = 0x3fffffff;

@inline
function maskAddress(unit: u16): usize {
  return MASKS + ((<usize>unit) << 3);
}

/**
 * Exact Levenshtein distance via 64-bit Myers bit-vector algorithm.
 * Uses single-word Myers for m <= 64 and block-partitioned multi-word Myers
 * (64 chars per block, passing horizontal carry deltas between blocks) for m > 64.
 * Caller writes pattern a[0..m-1] followed by text b[0..n-1] at INPUT (byte 525312).
 */
export function distance(m: i32, n: i32): i32 {
  const mU: usize = <usize>m;
  const nU: usize = <usize>n;
  const textBase: usize = INPUT + (mU << 1);

  if (m <= 64) {
    for (let i: usize = 0; i < mU; i++) {
      const address = maskAddress(load<u16>(INPUT + (i << 1)));
      store<u64>(address, load<u64>(address) | (u64(1) << (<u64>i)));
    }

    let score: i32 = m;
    let pv: u64 = ~u64(0);
    let mv: u64 = 0;
    const last: u64 = u64(1) << (<u64>(m - 1));
    for (let j: usize = 0; j < nU; j++) {
      const eq: u64 = load<u64>(maskAddress(load<u16>(textBase + (j << 1))));
      const xv: u64 = eq | mv;
      const xh: u64 = (((eq & pv) + pv) ^ pv) | eq;
      let ph: u64 = mv | ~(xh | pv);
      let mh: u64 = pv & xh;
      score += i32((ph & last) != 0) - i32((mh & last) != 0);
      ph = (ph << 1) | 1;
      mh <<= 1;
      pv = mh | ~(xv | ph);
      mv = ph & xv;
    }

    for (let i: usize = 0; i < mU; i++) {
      store<u64>(maskAddress(load<u16>(INPUT + (i << 1))), 0);
    }
    return score;
  }

  // Block 0 (first 64 pattern chars): top-edge horizontal delta is always +1.
  for (let i: usize = 0; i < 64; i++) {
    const address = maskAddress(load<u16>(INPUT + (i << 1)));
    store<u64>(address, load<u64>(address) | (u64(1) << (<u64>i)));
  }
  {
    let pv: u64 = ~u64(0);
    let mv: u64 = 0;
    const last: u64 = u64(1) << 63;
    for (let j: usize = 0; j < nU; j++) {
      const eq: u64 = load<u64>(maskAddress(load<u16>(textBase + (j << 1))));
      const xv: u64 = eq | mv;
      const d0: u64 = (((eq & pv) + pv) ^ pv) | eq;
      let hp: u64 = mv | ~(d0 | pv);
      let hm: u64 = pv & d0;
      store<i8>(HCARRY + j, <i8>(i32((hp & last) != 0) - i32((hm & last) != 0)));
      hp = (hp << 1) | 1;
      hm <<= 1;
      pv = hm | ~(xv | hp);
      mv = hp & xv;
    }
  }
  for (let i: usize = 0; i < 64; i++) {
    store<u64>(maskAddress(load<u16>(INPUT + (i << 1))), 0);
  }

  // Subsequent 64-char blocks; final block accumulates edit distance directly.
  let blockStart: usize = 64;
  let finalScore: i32 = m;
  while (blockStart < mU) {
    const remaining: usize = mU - blockStart;
    const blockLen: usize = remaining > 64 ? 64 : remaining;
    const isLast: bool = remaining <= 64;
    const blockEnd: usize = blockStart + blockLen;

    for (let i: usize = 0; i < blockLen; i++) {
      const address = maskAddress(load<u16>(INPUT + ((blockStart + i) << 1)));
      store<u64>(address, load<u64>(address) | (u64(1) << (<u64>i)));
    }

    let pv: u64 = ~u64(0);
    let mv: u64 = 0;
    const last: u64 = u64(1) << (<u64>(blockLen - 1));
    for (let j: usize = 0; j < nU; j++) {
      const hin: i32 = <i32>load<i8>(HCARRY + j);
      const phIn: u64 = hin > 0 ? 1 : 0;
      const mhIn: u64 = hin < 0 ? 1 : 0;
      const eq: u64 = load<u64>(maskAddress(load<u16>(textBase + (j << 1))));
      const xv: u64 = eq | mv;
      const eqMod: u64 = eq | mhIn;
      const d0: u64 = (((eqMod & pv) + pv) ^ pv) | eqMod | mv;
      let hp: u64 = mv | ~(d0 | pv);
      let hm: u64 = pv & d0;
      const hout: i32 = i32((hp & last) != 0) - i32((hm & last) != 0);
      if (isLast) {
        finalScore += hout;
      } else {
        store<i8>(HCARRY + j, <i8>hout);
      }
      hp = (hp << 1) | phIn;
      hm = (hm << 1) | mhIn;
      pv = hm | ~(xv | hp);
      mv = hp & xv;
    }

    for (let i: usize = blockStart; i < blockEnd; i++) {
      store<u64>(maskAddress(load<u16>(INPUT + (i << 1))), 0);
    }
    blockStart = blockEnd;
  }

  return finalScore;
}

/**
 * Tight Ukkonen banded DP in WASM linear memory, resuming from row `startJ + 1`.
 * When `startJ == 0`, initializes the initial band [0..min(m, halfSlack)].
 * When `startJ > 0`, caller pre-populates DPROW[prevBandLo..prevBandHi].
 */
export function bandedFrom(m: i32, n: i32, limit: i32, startJ: i32): i32 {
  const diff: i32 = n - m;
  const halfSlack: i32 = (limit - diff) >> 1;
  if (startJ == 0) {
    const initHi: i32 = m < halfSlack ? m : halfSlack;
    for (let i: i32 = 0; i <= initHi; i++) {
      store<i32>(DPROW + ((<usize>i) << 2), i);
    }
  }
  const textBase: usize = INPUT + ((<usize>m) << 1);

  for (let j: i32 = startJ + 1; j <= n; j++) {
    const chB: u16 = load<u16>(textBase + ((<usize>(j - 1)) << 1));
    let bandLo: i32 = j - diff - halfSlack;
    let bandHi: i32 = j + halfSlack;
    if (bandHi <= m) {
      store<i32>(DPROW + ((<usize>bandHi) << 2), INF);
    } else {
      bandHi = m;
    }

    let diag: i32;
    let left: i32;
    if (bandLo <= 1) {
      bandLo = 1;
      diag = j - 1;
      left = j;
    } else {
      diag = load<i32>(DPROW + ((<usize>(bandLo - 1)) << 2));
      left = INF;
    }

    let rowMin: i32 = left;
    for (let i: i32 = bandLo; i <= bandHi; i++) {
      const cellAddr: usize = DPROW + ((<usize>i) << 2);
      const above: i32 = load<i32>(cellAddr);
      const sub: i32 = diag + (load<u16>(INPUT + ((<usize>(i - 1)) << 1)) == chB ? 0 : 1);
      let best: i32 = above < left ? above + 1 : left + 1;
      if (sub < best) best = sub;
      store<i32>(cellAddr, best);
      diag = above;
      left = best;
      if (best < rowMin) rowMin = best;
    }
    if (rowMin > limit) return limit + 1;
  }

  const ans: i32 = load<i32>(DPROW + ((<usize>m) << 2));
  return ans > limit ? limit + 1 : ans;
}
