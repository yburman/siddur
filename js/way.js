// Which way Jerusalem is. Directions are degrees clockwise from true north.
var Way = (() => {
  const R = Math.PI / 180, TEMPLE = [31.778, 35.2354], turn = d => ((d % 360) + 360) % 360;
  const east = (a, b) => turn(b[1] - a[1] + 180) - 180;
  // The shortest path over the globe (a great circle)
  function short(at, to = TEMPLE) {
    const p = at[0] * R, q = to[0] * R, l = east(at, to) * R;
    return turn(Math.atan2(Math.sin(l) * Math.cos(q), Math.cos(p) * Math.sin(q) - Math.sin(p) * Math.cos(q) * Math.cos(l)) / R);
  }
  // A straight line on an ordinary map, keeping one compass direction all the way (a rhumb line)
  function flat(at, to = TEMPLE) {
    const y = d => Math.log(Math.tan(Math.PI / 4 + Math.max(-89.9, Math.min(89.9, d)) * R / 2));
    return turn(Math.atan2(east(at, to) * R, y(to[0]) - y(at[0])) / R);
  }
  function km(at, to = TEMPLE) {
    const p = at[0] * R, q = to[0] * R;
    return 12742 * Math.asin(Math.sqrt(Math.min(1, Math.sin((q - p) / 2) ** 2 + Math.cos(p) * Math.cos(q) * Math.sin(east(at, to) * R / 2) ** 2)));
  }
  const WORDS = 'north,north-northeast,northeast,east-northeast,east,east-southeast,southeast,south-southeast,south,south-southwest,southwest,west-southwest,west,west-northwest,northwest,north-northwest'.split(',');
  const word = d => WORDS[Math.round(turn(d) / 22.5) % 16];

  // A phone's compass points to magnetic north. declination() is how far that is east of true north, by the
  // World Magnetic Model 2025 of NOAA and the British Geological Survey (public domain), taken for the middle of 2027.
  // Good to about a degree until 2030. The table, g and h for each degree and order, is written by build/mkwmm.cjs.
  const GH = [-29321.8,0,-1386.5,4491.7,-2585.6,0,2938.1,-3202.8,1629.3,-845.3,1357.8,0,-2414.6,-46.6,1244.8,236.8,414.6,-559.7,891,0,793.5,275.9,40.7,-123.6,-267.1,216,-5.4,-386.6,-231.7,0,372.4,44.2,187.2,225.7,-137.2,-121.9,-136.5,47.3,23.2,110.9,63.9,0,62.8,-17.6,79.2,12.8,-112.7,47.8,-43.1,-57.5,15.7,12.7,-58.4,75,79.5,0,-77.2,-47.4,-9,-13.1,60.6,-3,15.6,23.4,0.5,-9.9,-13.1,-23.6,16.2,-2.8,23,0,11.3,6.6,-17.5,-11.3,3.3,10.4,-21.9,-8.7,17.7,11.5,15.5,-0.8,-16.8,-4.4,1.4,4.4,4.6,0,7.6,-25.5,3.3,13,0.6,7.6,-3.2,-2.5,-13.1,-4.7,3.2,7,8.4,-1.1,-8.4,1.8,-13.1,10.3,-1,0,-6.4,3.3,0.5,0,2.3,1.9,-1,5.6,-1.3,-9.3,-0.9,0.7,1.3,-4.2,0.7,-4,-2.7,1.4,-3.9,-9.1,2.9,0,-1.5,0,-2.5,3.2,2.4,-0.6,-0.6,0.5,-0.3,0.5,-0.6,-0.3,-0.1,-0.9,0.9,-1.7,-1.2,-2.9,-0.4,-1.8,2.4,-2.3,-2,0,-0.2,-1.3,0.3,0.7,1.2,0.8,-1.3,-1.1,0.6,0,0.9,0.6,0.5,-0.1,-0.1,0.8,-0.4,0.1,-0.4,-1,-1.3,0.1,-0.9,0];
  function declination([lat, lon]) {
    const f = Math.max(-89.9, Math.min(89.9, lat)) * R, e2 = 0.00669438, N = 6378.137 / Math.sqrt(1 - e2 * Math.sin(f) ** 2);
    const x = N * Math.cos(f), z = N * (1 - e2) * Math.sin(f), r = Math.hypot(x, z), c = z / r, s = x / r; // c, s: of the angle from the pole
    const P = [[1]], D = [[0]];
    let north = 0, side = 0, down = 0;
    for (let n = 1, i = 0; n <= 12; n++) {
      P[n] = []; D[n] = [];
      const q = (6371.2 / r) ** (n + 2);
      for (let m = 0; m <= n; m++, i += 2) {
        // Schmidt's half-normalized Legendre functions, and their slopes
        if (m === n) { const k = n === 1 ? 1 : Math.sqrt(1 - 1 / (2 * n)); P[n][n] = k * s * P[n - 1][n - 1]; D[n][n] = k * (s * D[n - 1][n - 1] + c * P[n - 1][n - 1]); }
        else {
          const a = (2 * n - 1) / Math.sqrt(n * n - m * m), b = m < n - 1 ? Math.sqrt(((n - 1) ** 2 - m * m) / (n * n - m * m)) : 0;
          P[n][m] = a * c * P[n - 1][m] - (b ? b * P[n - 2][m] : 0);
          D[n][m] = a * (c * D[n - 1][m] - s * P[n - 1][m]) - (b ? b * D[n - 2][m] : 0);
        }
        const cl = Math.cos(m * lon * R), sl = Math.sin(m * lon * R), g = GH[i], h = GH[i + 1];
        north += q * (g * cl + h * sl) * D[n][m];
        side += q * m * (g * sl - h * cl) * P[n][m] / s;
        down -= q * (n + 1) * (g * cl + h * sl) * P[n][m];
      }
    }
    const tilt = Math.atan2(c, s) - f; // the earth is a little flat
    return Math.atan2(side, north * Math.cos(tilt) - down * Math.sin(tilt)) / R;
  }
  return { short, flat, km, word, declination, turn };
})();
if (typeof module !== 'undefined') module.exports = Way;
