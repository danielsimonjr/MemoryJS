// Myers' bit-vector algorithm. The caller writes m (1..64) UTF-16 units
// followed by n (<=256) units at byte 1024. Each mask bit denotes a
// position in the shorter string. Nine fixed pages cover all 65536 masks.
const input: usize = 1024;
const masks: usize = 2048;

function maskAddress(index: i32): usize {
  return masks + (<usize>load<u16>(input + index * 2) << 3);
}

export function distance(m: i32, n: i32): i32 {
  for (let i = 0; i < m; i++) {
    const address = maskAddress(i);
    store<u64>(address, load<u64>(address) | (u64(1) << i));
  }

  let score = m;
  let positive: u64 = ~u64(0);
  let negative: u64 = 0;
  const last = u64(1) << (m - 1);
  for (let j = m; j < m + n; j++) {
    const equal = load<u64>(maskAddress(j));
    const vertical = equal | negative;
    const horizontal = (((equal & positive) + positive) ^ positive) | equal;
    let plus = negative | ~(horizontal | positive);
    let minus = positive & horizontal;
    score += i32((plus & last) != 0) - i32((minus & last) != 0);
    plus = (plus << 1) | 1;
    minus <<= 1;
    positive = minus | ~(vertical | plus);
    negative = plus & vertical;
  }

  // Clear only entries touched by this pattern before reusing the instance.
  for (let i = 0; i < m; i++) store<u64>(maskAddress(i), 0);
  return score;
}
