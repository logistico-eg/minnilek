var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/qrcode/lib/can-promise.js
var require_can_promise = __commonJS({
  "node_modules/qrcode/lib/can-promise.js"(exports, module) {
    module.exports = function() {
      return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
    };
  }
});

// node_modules/qrcode/lib/core/utils.js
var require_utils = __commonJS({
  "node_modules/qrcode/lib/core/utils.js"(exports) {
    var toSJISFunction;
    var CODEWORDS_COUNT = [
      0,
      // Not used
      26,
      44,
      70,
      100,
      134,
      172,
      196,
      242,
      292,
      346,
      404,
      466,
      532,
      581,
      655,
      733,
      815,
      901,
      991,
      1085,
      1156,
      1258,
      1364,
      1474,
      1588,
      1706,
      1828,
      1921,
      2051,
      2185,
      2323,
      2465,
      2611,
      2761,
      2876,
      3034,
      3196,
      3362,
      3532,
      3706
    ];
    exports.getSymbolSize = function getSymbolSize(version) {
      if (!version) throw new Error('"version" cannot be null or undefined');
      if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
      return version * 4 + 17;
    };
    exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
      return CODEWORDS_COUNT[version];
    };
    exports.getBCHDigit = function(data) {
      let digit = 0;
      while (data !== 0) {
        digit++;
        data >>>= 1;
      }
      return digit;
    };
    exports.setToSJISFunction = function setToSJISFunction(f) {
      if (typeof f !== "function") {
        throw new Error('"toSJISFunc" is not a valid function.');
      }
      toSJISFunction = f;
    };
    exports.isKanjiModeEnabled = function() {
      return typeof toSJISFunction !== "undefined";
    };
    exports.toSJIS = function toSJIS(kanji) {
      return toSJISFunction(kanji);
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-level.js
var require_error_correction_level = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
    exports.L = { bit: 1 };
    exports.M = { bit: 0 };
    exports.Q = { bit: 3 };
    exports.H = { bit: 2 };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "l":
        case "low":
          return exports.L;
        case "m":
        case "medium":
          return exports.M;
        case "q":
        case "quartile":
          return exports.Q;
        case "h":
        case "high":
          return exports.H;
        default:
          throw new Error("Unknown EC Level: " + string);
      }
    }
    exports.isValid = function isValid(level) {
      return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
    };
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/bit-buffer.js
var require_bit_buffer = __commonJS({
  "node_modules/qrcode/lib/core/bit-buffer.js"(exports, module) {
    function BitBuffer() {
      this.buffer = [];
      this.length = 0;
    }
    BitBuffer.prototype = {
      get: function(index) {
        const bufIndex = Math.floor(index / 8);
        return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
      },
      put: function(num, length) {
        for (let i = 0; i < length; i++) {
          this.putBit((num >>> length - i - 1 & 1) === 1);
        }
      },
      getLengthInBits: function() {
        return this.length;
      },
      putBit: function(bit) {
        const bufIndex = Math.floor(this.length / 8);
        if (this.buffer.length <= bufIndex) {
          this.buffer.push(0);
        }
        if (bit) {
          this.buffer[bufIndex] |= 128 >>> this.length % 8;
        }
        this.length++;
      }
    };
    module.exports = BitBuffer;
  }
});

// node_modules/qrcode/lib/core/bit-matrix.js
var require_bit_matrix = __commonJS({
  "node_modules/qrcode/lib/core/bit-matrix.js"(exports, module) {
    function BitMatrix(size) {
      if (!size || size < 1) {
        throw new Error("BitMatrix size must be defined and greater than 0");
      }
      this.size = size;
      this.data = new Uint8Array(size * size);
      this.reservedBit = new Uint8Array(size * size);
    }
    BitMatrix.prototype.set = function(row, col, value, reserved) {
      const index = row * this.size + col;
      this.data[index] = value;
      if (reserved) this.reservedBit[index] = true;
    };
    BitMatrix.prototype.get = function(row, col) {
      return this.data[row * this.size + col];
    };
    BitMatrix.prototype.xor = function(row, col, value) {
      this.data[row * this.size + col] ^= value;
    };
    BitMatrix.prototype.isReserved = function(row, col) {
      return this.reservedBit[row * this.size + col];
    };
    module.exports = BitMatrix;
  }
});

// node_modules/qrcode/lib/core/alignment-pattern.js
var require_alignment_pattern = __commonJS({
  "node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
    var getSymbolSize = require_utils().getSymbolSize;
    exports.getRowColCoords = function getRowColCoords(version) {
      if (version === 1) return [];
      const posCount = Math.floor(version / 7) + 2;
      const size = getSymbolSize(version);
      const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
      const positions = [size - 7];
      for (let i = 1; i < posCount - 1; i++) {
        positions[i] = positions[i - 1] - intervals;
      }
      positions.push(6);
      return positions.reverse();
    };
    exports.getPositions = function getPositions(version) {
      const coords = [];
      const pos = exports.getRowColCoords(version);
      const posLength = pos.length;
      for (let i = 0; i < posLength; i++) {
        for (let j = 0; j < posLength; j++) {
          if (i === 0 && j === 0 || // top-left
          i === 0 && j === posLength - 1 || // bottom-left
          i === posLength - 1 && j === 0) {
            continue;
          }
          coords.push([pos[i], pos[j]]);
        }
      }
      return coords;
    };
  }
});

// node_modules/qrcode/lib/core/finder-pattern.js
var require_finder_pattern = __commonJS({
  "node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
    var getSymbolSize = require_utils().getSymbolSize;
    var FINDER_PATTERN_SIZE = 7;
    exports.getPositions = function getPositions(version) {
      const size = getSymbolSize(version);
      return [
        // top-left
        [0, 0],
        // top-right
        [size - FINDER_PATTERN_SIZE, 0],
        // bottom-left
        [0, size - FINDER_PATTERN_SIZE]
      ];
    };
  }
});

// node_modules/qrcode/lib/core/mask-pattern.js
var require_mask_pattern = __commonJS({
  "node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
    exports.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    var PenaltyScores = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    exports.isValid = function isValid(mask) {
      return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
    };
    exports.from = function from(value) {
      return exports.isValid(value) ? parseInt(value, 10) : void 0;
    };
    exports.getPenaltyN1 = function getPenaltyN1(data) {
      const size = data.size;
      let points = 0;
      let sameCountCol = 0;
      let sameCountRow = 0;
      let lastCol = null;
      let lastRow = null;
      for (let row = 0; row < size; row++) {
        sameCountCol = sameCountRow = 0;
        lastCol = lastRow = null;
        for (let col = 0; col < size; col++) {
          let module2 = data.get(row, col);
          if (module2 === lastCol) {
            sameCountCol++;
          } else {
            if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
            lastCol = module2;
            sameCountCol = 1;
          }
          module2 = data.get(col, row);
          if (module2 === lastRow) {
            sameCountRow++;
          } else {
            if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
            lastRow = module2;
            sameCountRow = 1;
          }
        }
        if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
        if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
      }
      return points;
    };
    exports.getPenaltyN2 = function getPenaltyN2(data) {
      const size = data.size;
      let points = 0;
      for (let row = 0; row < size - 1; row++) {
        for (let col = 0; col < size - 1; col++) {
          const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
          if (last === 4 || last === 0) points++;
        }
      }
      return points * PenaltyScores.N2;
    };
    exports.getPenaltyN3 = function getPenaltyN3(data) {
      const size = data.size;
      let points = 0;
      let bitsCol = 0;
      let bitsRow = 0;
      for (let row = 0; row < size; row++) {
        bitsCol = bitsRow = 0;
        for (let col = 0; col < size; col++) {
          bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
          if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
          bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
          if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
        }
      }
      return points * PenaltyScores.N3;
    };
    exports.getPenaltyN4 = function getPenaltyN4(data) {
      let darkCount = 0;
      const modulesCount = data.data.length;
      for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
      const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
      return k * PenaltyScores.N4;
    };
    function getMaskAt(maskPattern, i, j) {
      switch (maskPattern) {
        case exports.Patterns.PATTERN000:
          return (i + j) % 2 === 0;
        case exports.Patterns.PATTERN001:
          return i % 2 === 0;
        case exports.Patterns.PATTERN010:
          return j % 3 === 0;
        case exports.Patterns.PATTERN011:
          return (i + j) % 3 === 0;
        case exports.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
        case exports.Patterns.PATTERN101:
          return i * j % 2 + i * j % 3 === 0;
        case exports.Patterns.PATTERN110:
          return (i * j % 2 + i * j % 3) % 2 === 0;
        case exports.Patterns.PATTERN111:
          return (i * j % 3 + (i + j) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + maskPattern);
      }
    }
    exports.applyMask = function applyMask(pattern, data) {
      const size = data.size;
      for (let col = 0; col < size; col++) {
        for (let row = 0; row < size; row++) {
          if (data.isReserved(row, col)) continue;
          data.xor(row, col, getMaskAt(pattern, row, col));
        }
      }
    };
    exports.getBestMask = function getBestMask(data, setupFormatFunc) {
      const numPatterns = Object.keys(exports.Patterns).length;
      let bestPattern = 0;
      let lowerPenalty = Infinity;
      for (let p = 0; p < numPatterns; p++) {
        setupFormatFunc(p);
        exports.applyMask(p, data);
        const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
        exports.applyMask(p, data);
        if (penalty < lowerPenalty) {
          lowerPenalty = penalty;
          bestPattern = p;
        }
      }
      return bestPattern;
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-code.js
var require_error_correction_code = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
    var ECLevel = require_error_correction_level();
    var EC_BLOCKS_TABLE = [
      // L  M  Q  H
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      1,
      2,
      2,
      4,
      1,
      2,
      4,
      4,
      2,
      4,
      4,
      4,
      2,
      4,
      6,
      5,
      2,
      4,
      6,
      6,
      2,
      5,
      8,
      8,
      4,
      5,
      8,
      8,
      4,
      5,
      8,
      11,
      4,
      8,
      10,
      11,
      4,
      9,
      12,
      16,
      4,
      9,
      16,
      16,
      6,
      10,
      12,
      18,
      6,
      10,
      17,
      16,
      6,
      11,
      16,
      19,
      6,
      13,
      18,
      21,
      7,
      14,
      21,
      25,
      8,
      16,
      20,
      25,
      8,
      17,
      23,
      25,
      9,
      17,
      23,
      34,
      9,
      18,
      25,
      30,
      10,
      20,
      27,
      32,
      12,
      21,
      29,
      35,
      12,
      23,
      34,
      37,
      12,
      25,
      34,
      40,
      13,
      26,
      35,
      42,
      14,
      28,
      38,
      45,
      15,
      29,
      40,
      48,
      16,
      31,
      43,
      51,
      17,
      33,
      45,
      54,
      18,
      35,
      48,
      57,
      19,
      37,
      51,
      60,
      19,
      38,
      53,
      63,
      20,
      40,
      56,
      66,
      21,
      43,
      59,
      70,
      22,
      45,
      62,
      74,
      24,
      47,
      65,
      77,
      25,
      49,
      68,
      81
    ];
    var EC_CODEWORDS_TABLE = [
      // L  M  Q  H
      7,
      10,
      13,
      17,
      10,
      16,
      22,
      28,
      15,
      26,
      36,
      44,
      20,
      36,
      52,
      64,
      26,
      48,
      72,
      88,
      36,
      64,
      96,
      112,
      40,
      72,
      108,
      130,
      48,
      88,
      132,
      156,
      60,
      110,
      160,
      192,
      72,
      130,
      192,
      224,
      80,
      150,
      224,
      264,
      96,
      176,
      260,
      308,
      104,
      198,
      288,
      352,
      120,
      216,
      320,
      384,
      132,
      240,
      360,
      432,
      144,
      280,
      408,
      480,
      168,
      308,
      448,
      532,
      180,
      338,
      504,
      588,
      196,
      364,
      546,
      650,
      224,
      416,
      600,
      700,
      224,
      442,
      644,
      750,
      252,
      476,
      690,
      816,
      270,
      504,
      750,
      900,
      300,
      560,
      810,
      960,
      312,
      588,
      870,
      1050,
      336,
      644,
      952,
      1110,
      360,
      700,
      1020,
      1200,
      390,
      728,
      1050,
      1260,
      420,
      784,
      1140,
      1350,
      450,
      812,
      1200,
      1440,
      480,
      868,
      1290,
      1530,
      510,
      924,
      1350,
      1620,
      540,
      980,
      1440,
      1710,
      570,
      1036,
      1530,
      1800,
      570,
      1064,
      1590,
      1890,
      600,
      1120,
      1680,
      1980,
      630,
      1204,
      1770,
      2100,
      660,
      1260,
      1860,
      2220,
      720,
      1316,
      1950,
      2310,
      750,
      1372,
      2040,
      2430
    ];
    exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
  }
});

// node_modules/qrcode/lib/core/galois-field.js
var require_galois_field = __commonJS({
  "node_modules/qrcode/lib/core/galois-field.js"(exports) {
    var EXP_TABLE = new Uint8Array(512);
    var LOG_TABLE = new Uint8Array(256);
    (function initTables() {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP_TABLE[i] = x;
        LOG_TABLE[x] = i;
        x <<= 1;
        if (x & 256) {
          x ^= 285;
        }
      }
      for (let i = 255; i < 512; i++) {
        EXP_TABLE[i] = EXP_TABLE[i - 255];
      }
    })();
    exports.log = function log(n) {
      if (n < 1) throw new Error("log(" + n + ")");
      return LOG_TABLE[n];
    };
    exports.exp = function exp(n) {
      return EXP_TABLE[n];
    };
    exports.mul = function mul(x, y) {
      if (x === 0 || y === 0) return 0;
      return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
    };
  }
});

// node_modules/qrcode/lib/core/polynomial.js
var require_polynomial = __commonJS({
  "node_modules/qrcode/lib/core/polynomial.js"(exports) {
    var GF = require_galois_field();
    exports.mul = function mul(p1, p2) {
      const coeff = new Uint8Array(p1.length + p2.length - 1);
      for (let i = 0; i < p1.length; i++) {
        for (let j = 0; j < p2.length; j++) {
          coeff[i + j] ^= GF.mul(p1[i], p2[j]);
        }
      }
      return coeff;
    };
    exports.mod = function mod(divident, divisor) {
      let result = new Uint8Array(divident);
      while (result.length - divisor.length >= 0) {
        const coeff = result[0];
        for (let i = 0; i < divisor.length; i++) {
          result[i] ^= GF.mul(divisor[i], coeff);
        }
        let offset = 0;
        while (offset < result.length && result[offset] === 0) offset++;
        result = result.slice(offset);
      }
      return result;
    };
    exports.generateECPolynomial = function generateECPolynomial(degree) {
      let poly = new Uint8Array([1]);
      for (let i = 0; i < degree; i++) {
        poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
      }
      return poly;
    };
  }
});

// node_modules/qrcode/lib/core/reed-solomon-encoder.js
var require_reed_solomon_encoder = __commonJS({
  "node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module) {
    var Polynomial = require_polynomial();
    function ReedSolomonEncoder(degree) {
      this.genPoly = void 0;
      this.degree = degree;
      if (this.degree) this.initialize(this.degree);
    }
    ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
      this.degree = degree;
      this.genPoly = Polynomial.generateECPolynomial(this.degree);
    };
    ReedSolomonEncoder.prototype.encode = function encode(data) {
      if (!this.genPoly) {
        throw new Error("Encoder not initialized");
      }
      const paddedData = new Uint8Array(data.length + this.degree);
      paddedData.set(data);
      const remainder = Polynomial.mod(paddedData, this.genPoly);
      const start = this.degree - remainder.length;
      if (start > 0) {
        const buff = new Uint8Array(this.degree);
        buff.set(remainder, start);
        return buff;
      }
      return remainder;
    };
    module.exports = ReedSolomonEncoder;
  }
});

// node_modules/qrcode/lib/core/version-check.js
var require_version_check = __commonJS({
  "node_modules/qrcode/lib/core/version-check.js"(exports) {
    exports.isValid = function isValid(version) {
      return !isNaN(version) && version >= 1 && version <= 40;
    };
  }
});

// node_modules/qrcode/lib/core/regex.js
var require_regex = __commonJS({
  "node_modules/qrcode/lib/core/regex.js"(exports) {
    var numeric = "[0-9]+";
    var alphanumeric = "[A-Z $%*+\\-./:]+";
    var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    kanji = kanji.replace(/u/g, "\\u");
    var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
    exports.KANJI = new RegExp(kanji, "g");
    exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    exports.BYTE = new RegExp(byte, "g");
    exports.NUMERIC = new RegExp(numeric, "g");
    exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
    var TEST_KANJI = new RegExp("^" + kanji + "$");
    var TEST_NUMERIC = new RegExp("^" + numeric + "$");
    var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    exports.testKanji = function testKanji(str) {
      return TEST_KANJI.test(str);
    };
    exports.testNumeric = function testNumeric(str) {
      return TEST_NUMERIC.test(str);
    };
    exports.testAlphanumeric = function testAlphanumeric(str) {
      return TEST_ALPHANUMERIC.test(str);
    };
  }
});

// node_modules/qrcode/lib/core/mode.js
var require_mode = __commonJS({
  "node_modules/qrcode/lib/core/mode.js"(exports) {
    var VersionCheck = require_version_check();
    var Regex = require_regex();
    exports.NUMERIC = {
      id: "Numeric",
      bit: 1 << 0,
      ccBits: [10, 12, 14]
    };
    exports.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 1 << 1,
      ccBits: [9, 11, 13]
    };
    exports.BYTE = {
      id: "Byte",
      bit: 1 << 2,
      ccBits: [8, 16, 16]
    };
    exports.KANJI = {
      id: "Kanji",
      bit: 1 << 3,
      ccBits: [8, 10, 12]
    };
    exports.MIXED = {
      bit: -1
    };
    exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
      if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid version: " + version);
      }
      if (version >= 1 && version < 10) return mode.ccBits[0];
      else if (version < 27) return mode.ccBits[1];
      return mode.ccBits[2];
    };
    exports.getBestModeForData = function getBestModeForData(dataStr) {
      if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
      else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
      else if (Regex.testKanji(dataStr)) return exports.KANJI;
      else return exports.BYTE;
    };
    exports.toString = function toString(mode) {
      if (mode && mode.id) return mode.id;
      throw new Error("Invalid mode");
    };
    exports.isValid = function isValid(mode) {
      return mode && mode.bit && mode.ccBits;
    };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "numeric":
          return exports.NUMERIC;
        case "alphanumeric":
          return exports.ALPHANUMERIC;
        case "kanji":
          return exports.KANJI;
        case "byte":
          return exports.BYTE;
        default:
          throw new Error("Unknown mode: " + string);
      }
    }
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/version.js
var require_version = __commonJS({
  "node_modules/qrcode/lib/core/version.js"(exports) {
    var Utils = require_utils();
    var ECCode = require_error_correction_code();
    var ECLevel = require_error_correction_level();
    var Mode = require_mode();
    var VersionCheck = require_version_check();
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var G18_BCH = Utils.getBCHDigit(G18);
    function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    function getReservedBitsCount(mode, version) {
      return Mode.getCharCountIndicator(mode, version) + 4;
    }
    function getTotalBitsFromDataArray(segments, version) {
      let totalBits = 0;
      segments.forEach(function(data) {
        const reservedBits = getReservedBitsCount(data.mode, version);
        totalBits += reservedBits + data.getBitsLength();
      });
      return totalBits;
    }
    function getBestVersionForMixedData(segments, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        const length = getTotalBitsFromDataArray(segments, currentVersion);
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    exports.from = function from(value, defaultValue) {
      if (VersionCheck.isValid(value)) {
        return parseInt(value, 10);
      }
      return defaultValue;
    };
    exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid QR Code version");
      }
      if (typeof mode === "undefined") mode = Mode.BYTE;
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (mode === Mode.MIXED) return dataTotalCodewordsBits;
      const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
      switch (mode) {
        case Mode.NUMERIC:
          return Math.floor(usableBits / 10 * 3);
        case Mode.ALPHANUMERIC:
          return Math.floor(usableBits / 11 * 2);
        case Mode.KANJI:
          return Math.floor(usableBits / 13);
        case Mode.BYTE:
        default:
          return Math.floor(usableBits / 8);
      }
    };
    exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
      let seg;
      const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
      if (Array.isArray(data)) {
        if (data.length > 1) {
          return getBestVersionForMixedData(data, ecl);
        }
        if (data.length === 0) {
          return 1;
        }
        seg = data[0];
      } else {
        seg = data;
      }
      return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
    };
    exports.getEncodedBits = function getEncodedBits(version) {
      if (!VersionCheck.isValid(version) || version < 7) {
        throw new Error("Invalid QR Code version");
      }
      let d = version << 12;
      while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
        d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
      }
      return version << 12 | d;
    };
  }
});

// node_modules/qrcode/lib/core/format-info.js
var require_format_info = __commonJS({
  "node_modules/qrcode/lib/core/format-info.js"(exports) {
    var Utils = require_utils();
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var G15_BCH = Utils.getBCHDigit(G15);
    exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
      const data = errorCorrectionLevel.bit << 3 | mask;
      let d = data << 10;
      while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
        d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
      }
      return (data << 10 | d) ^ G15_MASK;
    };
  }
});

// node_modules/qrcode/lib/core/numeric-data.js
var require_numeric_data = __commonJS({
  "node_modules/qrcode/lib/core/numeric-data.js"(exports, module) {
    var Mode = require_mode();
    function NumericData(data) {
      this.mode = Mode.NUMERIC;
      this.data = data.toString();
    }
    NumericData.getBitsLength = function getBitsLength(length) {
      return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
    };
    NumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    NumericData.prototype.getBitsLength = function getBitsLength() {
      return NumericData.getBitsLength(this.data.length);
    };
    NumericData.prototype.write = function write(bitBuffer) {
      let i, group, value;
      for (i = 0; i + 3 <= this.data.length; i += 3) {
        group = this.data.substr(i, 3);
        value = parseInt(group, 10);
        bitBuffer.put(value, 10);
      }
      const remainingNum = this.data.length - i;
      if (remainingNum > 0) {
        group = this.data.substr(i);
        value = parseInt(group, 10);
        bitBuffer.put(value, remainingNum * 3 + 1);
      }
    };
    module.exports = NumericData;
  }
});

// node_modules/qrcode/lib/core/alphanumeric-data.js
var require_alphanumeric_data = __commonJS({
  "node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module) {
    var Mode = require_mode();
    var ALPHA_NUM_CHARS = [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
      " ",
      "$",
      "%",
      "*",
      "+",
      "-",
      ".",
      "/",
      ":"
    ];
    function AlphanumericData(data) {
      this.mode = Mode.ALPHANUMERIC;
      this.data = data;
    }
    AlphanumericData.getBitsLength = function getBitsLength(length) {
      return 11 * Math.floor(length / 2) + 6 * (length % 2);
    };
    AlphanumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    AlphanumericData.prototype.getBitsLength = function getBitsLength() {
      return AlphanumericData.getBitsLength(this.data.length);
    };
    AlphanumericData.prototype.write = function write(bitBuffer) {
      let i;
      for (i = 0; i + 2 <= this.data.length; i += 2) {
        let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
        value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
        bitBuffer.put(value, 11);
      }
      if (this.data.length % 2) {
        bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
      }
    };
    module.exports = AlphanumericData;
  }
});

// node_modules/qrcode/lib/core/byte-data.js
var require_byte_data = __commonJS({
  "node_modules/qrcode/lib/core/byte-data.js"(exports, module) {
    var Mode = require_mode();
    function ByteData(data) {
      this.mode = Mode.BYTE;
      if (typeof data === "string") {
        this.data = new TextEncoder().encode(data);
      } else {
        this.data = new Uint8Array(data);
      }
    }
    ByteData.getBitsLength = function getBitsLength(length) {
      return length * 8;
    };
    ByteData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    ByteData.prototype.getBitsLength = function getBitsLength() {
      return ByteData.getBitsLength(this.data.length);
    };
    ByteData.prototype.write = function(bitBuffer) {
      for (let i = 0, l = this.data.length; i < l; i++) {
        bitBuffer.put(this.data[i], 8);
      }
    };
    module.exports = ByteData;
  }
});

// node_modules/qrcode/lib/core/kanji-data.js
var require_kanji_data = __commonJS({
  "node_modules/qrcode/lib/core/kanji-data.js"(exports, module) {
    var Mode = require_mode();
    var Utils = require_utils();
    function KanjiData(data) {
      this.mode = Mode.KANJI;
      this.data = data;
    }
    KanjiData.getBitsLength = function getBitsLength(length) {
      return length * 13;
    };
    KanjiData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    KanjiData.prototype.getBitsLength = function getBitsLength() {
      return KanjiData.getBitsLength(this.data.length);
    };
    KanjiData.prototype.write = function(bitBuffer) {
      let i;
      for (i = 0; i < this.data.length; i++) {
        let value = Utils.toSJIS(this.data[i]);
        if (value >= 33088 && value <= 40956) {
          value -= 33088;
        } else if (value >= 57408 && value <= 60351) {
          value -= 49472;
        } else {
          throw new Error(
            "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
          );
        }
        value = (value >>> 8 & 255) * 192 + (value & 255);
        bitBuffer.put(value, 13);
      }
    };
    module.exports = KanjiData;
  }
});

// node_modules/dijkstrajs/dijkstra.js
var require_dijkstra = __commonJS({
  "node_modules/dijkstrajs/dijkstra.js"(exports, module) {
    "use strict";
    var dijkstra = {
      single_source_shortest_paths: function(graph, s, d) {
        var predecessors = {};
        var costs = {};
        costs[s] = 0;
        var open = dijkstra.PriorityQueue.make();
        open.push(s, 0);
        var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
        while (!open.empty()) {
          closest = open.pop();
          u = closest.value;
          cost_of_s_to_u = closest.cost;
          adjacent_nodes = graph[u] || {};
          for (v in adjacent_nodes) {
            if (adjacent_nodes.hasOwnProperty(v)) {
              cost_of_e = adjacent_nodes[v];
              cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
              cost_of_s_to_v = costs[v];
              first_visit = typeof costs[v] === "undefined";
              if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                costs[v] = cost_of_s_to_u_plus_cost_of_e;
                open.push(v, cost_of_s_to_u_plus_cost_of_e);
                predecessors[v] = u;
              }
            }
          }
        }
        if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
          var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
          throw new Error(msg);
        }
        return predecessors;
      },
      extract_shortest_path_from_predecessor_list: function(predecessors, d) {
        var nodes = [];
        var u = d;
        var predecessor;
        while (u) {
          nodes.push(u);
          predecessor = predecessors[u];
          u = predecessors[u];
        }
        nodes.reverse();
        return nodes;
      },
      find_path: function(graph, s, d) {
        var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
        return dijkstra.extract_shortest_path_from_predecessor_list(
          predecessors,
          d
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(opts) {
          var T = dijkstra.PriorityQueue, t = {}, key;
          opts = opts || {};
          for (key in T) {
            if (T.hasOwnProperty(key)) {
              t[key] = T[key];
            }
          }
          t.queue = [];
          t.sorter = opts.sorter || T.default_sorter;
          return t;
        },
        default_sorter: function(a, b) {
          return a.cost - b.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(value, cost) {
          var item = { value, cost };
          this.queue.push(item);
          this.queue.sort(this.sorter);
        },
        /**
         * Return the highest priority element in the queue.
         */
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    if (typeof module !== "undefined") {
      module.exports = dijkstra;
    }
  }
});

// node_modules/qrcode/lib/core/segments.js
var require_segments = __commonJS({
  "node_modules/qrcode/lib/core/segments.js"(exports) {
    var Mode = require_mode();
    var NumericData = require_numeric_data();
    var AlphanumericData = require_alphanumeric_data();
    var ByteData = require_byte_data();
    var KanjiData = require_kanji_data();
    var Regex = require_regex();
    var Utils = require_utils();
    var dijkstra = require_dijkstra();
    function getStringByteLength(str) {
      return unescape(encodeURIComponent(str)).length;
    }
    function getSegments(regex, mode, str) {
      const segments = [];
      let result;
      while ((result = regex.exec(str)) !== null) {
        segments.push({
          data: result[0],
          index: result.index,
          mode,
          length: result[0].length
        });
      }
      return segments;
    }
    function getSegmentsFromString(dataStr) {
      const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
      const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
      let byteSegs;
      let kanjiSegs;
      if (Utils.isKanjiModeEnabled()) {
        byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
        kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
      } else {
        byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
        kanjiSegs = [];
      }
      const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
      return segs.sort(function(s1, s2) {
        return s1.index - s2.index;
      }).map(function(obj) {
        return {
          data: obj.data,
          mode: obj.mode,
          length: obj.length
        };
      });
    }
    function getSegmentBitsLength(length, mode) {
      switch (mode) {
        case Mode.NUMERIC:
          return NumericData.getBitsLength(length);
        case Mode.ALPHANUMERIC:
          return AlphanumericData.getBitsLength(length);
        case Mode.KANJI:
          return KanjiData.getBitsLength(length);
        case Mode.BYTE:
          return ByteData.getBitsLength(length);
      }
    }
    function mergeSegments(segs) {
      return segs.reduce(function(acc, curr) {
        const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
        if (prevSeg && prevSeg.mode === curr.mode) {
          acc[acc.length - 1].data += curr.data;
          return acc;
        }
        acc.push(curr);
        return acc;
      }, []);
    }
    function buildNodes(segs) {
      const nodes = [];
      for (let i = 0; i < segs.length; i++) {
        const seg = segs[i];
        switch (seg.mode) {
          case Mode.NUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.ALPHANUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.KANJI:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
            break;
          case Mode.BYTE:
            nodes.push([
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
        }
      }
      return nodes;
    }
    function buildGraph(nodes, version) {
      const table = {};
      const graph = { start: {} };
      let prevNodeIds = ["start"];
      for (let i = 0; i < nodes.length; i++) {
        const nodeGroup = nodes[i];
        const currentNodeIds = [];
        for (let j = 0; j < nodeGroup.length; j++) {
          const node = nodeGroup[j];
          const key = "" + i + j;
          currentNodeIds.push(key);
          table[key] = { node, lastCount: 0 };
          graph[key] = {};
          for (let n = 0; n < prevNodeIds.length; n++) {
            const prevNodeId = prevNodeIds[n];
            if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
              graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
              table[prevNodeId].lastCount += node.length;
            } else {
              if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
              graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
            }
          }
        }
        prevNodeIds = currentNodeIds;
      }
      for (let n = 0; n < prevNodeIds.length; n++) {
        graph[prevNodeIds[n]].end = 0;
      }
      return { map: graph, table };
    }
    function buildSingleSegment(data, modesHint) {
      let mode;
      const bestMode = Mode.getBestModeForData(data);
      mode = Mode.from(modesHint, bestMode);
      if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
        throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
      }
      if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
        mode = Mode.BYTE;
      }
      switch (mode) {
        case Mode.NUMERIC:
          return new NumericData(data);
        case Mode.ALPHANUMERIC:
          return new AlphanumericData(data);
        case Mode.KANJI:
          return new KanjiData(data);
        case Mode.BYTE:
          return new ByteData(data);
      }
    }
    exports.fromArray = function fromArray(array) {
      return array.reduce(function(acc, seg) {
        if (typeof seg === "string") {
          acc.push(buildSingleSegment(seg, null));
        } else if (seg.data) {
          acc.push(buildSingleSegment(seg.data, seg.mode));
        }
        return acc;
      }, []);
    };
    exports.fromString = function fromString(data, version) {
      const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
      const nodes = buildNodes(segs);
      const graph = buildGraph(nodes, version);
      const path = dijkstra.find_path(graph.map, "start", "end");
      const optimizedSegs = [];
      for (let i = 1; i < path.length - 1; i++) {
        optimizedSegs.push(graph.table[path[i]].node);
      }
      return exports.fromArray(mergeSegments(optimizedSegs));
    };
    exports.rawSplit = function rawSplit(data) {
      return exports.fromArray(
        getSegmentsFromString(data, Utils.isKanjiModeEnabled())
      );
    };
  }
});

// node_modules/qrcode/lib/core/qrcode.js
var require_qrcode = __commonJS({
  "node_modules/qrcode/lib/core/qrcode.js"(exports) {
    var Utils = require_utils();
    var ECLevel = require_error_correction_level();
    var BitBuffer = require_bit_buffer();
    var BitMatrix = require_bit_matrix();
    var AlignmentPattern = require_alignment_pattern();
    var FinderPattern = require_finder_pattern();
    var MaskPattern = require_mask_pattern();
    var ECCode = require_error_correction_code();
    var ReedSolomonEncoder = require_reed_solomon_encoder();
    var Version = require_version();
    var FormatInfo = require_format_info();
    var Mode = require_mode();
    var Segments = require_segments();
    function setupFinderPattern(matrix, version) {
      const size = matrix.size;
      const pos = FinderPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -1; r <= 7; r++) {
          if (row + r <= -1 || size <= row + r) continue;
          for (let c = -1; c <= 7; c++) {
            if (col + c <= -1 || size <= col + c) continue;
            if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupTimingPattern(matrix) {
      const size = matrix.size;
      for (let r = 8; r < size - 8; r++) {
        const value = r % 2 === 0;
        matrix.set(r, 6, value, true);
        matrix.set(6, r, value, true);
      }
    }
    function setupAlignmentPattern(matrix, version) {
      const pos = AlignmentPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupVersionInfo(matrix, version) {
      const size = matrix.size;
      const bits = Version.getEncodedBits(version);
      let row, col, mod;
      for (let i = 0; i < 18; i++) {
        row = Math.floor(i / 3);
        col = i % 3 + size - 8 - 3;
        mod = (bits >> i & 1) === 1;
        matrix.set(row, col, mod, true);
        matrix.set(col, row, mod, true);
      }
    }
    function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
      const size = matrix.size;
      const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
      let i, mod;
      for (i = 0; i < 15; i++) {
        mod = (bits >> i & 1) === 1;
        if (i < 6) {
          matrix.set(i, 8, mod, true);
        } else if (i < 8) {
          matrix.set(i + 1, 8, mod, true);
        } else {
          matrix.set(size - 15 + i, 8, mod, true);
        }
        if (i < 8) {
          matrix.set(8, size - i - 1, mod, true);
        } else if (i < 9) {
          matrix.set(8, 15 - i - 1 + 1, mod, true);
        } else {
          matrix.set(8, 15 - i - 1, mod, true);
        }
      }
      matrix.set(size - 8, 8, 1, true);
    }
    function setupData(matrix, data) {
      const size = matrix.size;
      let inc = -1;
      let row = size - 1;
      let bitIndex = 7;
      let byteIndex = 0;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        while (true) {
          for (let c = 0; c < 2; c++) {
            if (!matrix.isReserved(row, col - c)) {
              let dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) === 1;
              }
              matrix.set(row, col - c, dark);
              bitIndex--;
              if (bitIndex === -1) {
                byteIndex++;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || size <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    }
    function createData(version, errorCorrectionLevel, segments) {
      const buffer = new BitBuffer();
      segments.forEach(function(data) {
        buffer.put(data.mode.bit, 4);
        buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
        data.write(buffer);
      });
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 !== 0) {
        buffer.putBit(0);
      }
      const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
      for (let i = 0; i < remainingByte; i++) {
        buffer.put(i % 2 ? 17 : 236, 8);
      }
      return createCodewords(buffer, version, errorCorrectionLevel);
    }
    function createCodewords(bitBuffer, version, errorCorrectionLevel) {
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewords = totalCodewords - ecTotalCodewords;
      const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
      const blocksInGroup2 = totalCodewords % ecTotalBlocks;
      const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
      const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
      const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
      const rs = new ReedSolomonEncoder(ecCount);
      let offset = 0;
      const dcData = new Array(ecTotalBlocks);
      const ecData = new Array(ecTotalBlocks);
      let maxDataSize = 0;
      const buffer = new Uint8Array(bitBuffer.buffer);
      for (let b = 0; b < ecTotalBlocks; b++) {
        const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
        dcData[b] = buffer.slice(offset, offset + dataSize);
        ecData[b] = rs.encode(dcData[b]);
        offset += dataSize;
        maxDataSize = Math.max(maxDataSize, dataSize);
      }
      const data = new Uint8Array(totalCodewords);
      let index = 0;
      let i, r;
      for (i = 0; i < maxDataSize; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          if (i < dcData[r].length) {
            data[index++] = dcData[r][i];
          }
        }
      }
      for (i = 0; i < ecCount; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          data[index++] = ecData[r][i];
        }
      }
      return data;
    }
    function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
      let segments;
      if (Array.isArray(data)) {
        segments = Segments.fromArray(data);
      } else if (typeof data === "string") {
        let estimatedVersion = version;
        if (!estimatedVersion) {
          const rawSegments = Segments.rawSplit(data);
          estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
        }
        segments = Segments.fromString(data, estimatedVersion || 40);
      } else {
        throw new Error("Invalid data");
      }
      const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
      if (!bestVersion) {
        throw new Error("The amount of data is too big to be stored in a QR Code");
      }
      if (!version) {
        version = bestVersion;
      } else if (version < bestVersion) {
        throw new Error(
          "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
        );
      }
      const dataBits = createData(version, errorCorrectionLevel, segments);
      const moduleCount = Utils.getSymbolSize(version);
      const modules = new BitMatrix(moduleCount);
      setupFinderPattern(modules, version);
      setupTimingPattern(modules);
      setupAlignmentPattern(modules, version);
      setupFormatInfo(modules, errorCorrectionLevel, 0);
      if (version >= 7) {
        setupVersionInfo(modules, version);
      }
      setupData(modules, dataBits);
      if (isNaN(maskPattern)) {
        maskPattern = MaskPattern.getBestMask(
          modules,
          setupFormatInfo.bind(null, modules, errorCorrectionLevel)
        );
      }
      MaskPattern.applyMask(maskPattern, modules);
      setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
      return {
        modules,
        version,
        errorCorrectionLevel,
        maskPattern,
        segments
      };
    }
    exports.create = function create(data, options) {
      if (typeof data === "undefined" || data === "") {
        throw new Error("No input text");
      }
      let errorCorrectionLevel = ECLevel.M;
      let version;
      let mask;
      if (typeof options !== "undefined") {
        errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
        version = Version.from(options.version);
        mask = MaskPattern.from(options.maskPattern);
        if (options.toSJISFunc) {
          Utils.setToSJISFunction(options.toSJISFunc);
        }
      }
      return createSymbol(data, version, errorCorrectionLevel, mask);
    };
  }
});

// node_modules/qrcode/lib/renderer/utils.js
var require_utils2 = __commonJS({
  "node_modules/qrcode/lib/renderer/utils.js"(exports) {
    function hex2rgba(hex) {
      if (typeof hex === "number") {
        hex = hex.toString();
      }
      if (typeof hex !== "string") {
        throw new Error("Color should be defined as hex string");
      }
      let hexCode = hex.slice().replace("#", "").split("");
      if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
        throw new Error("Invalid hex color: " + hex);
      }
      if (hexCode.length === 3 || hexCode.length === 4) {
        hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
          return [c, c];
        }));
      }
      if (hexCode.length === 6) hexCode.push("F", "F");
      const hexValue = parseInt(hexCode.join(""), 16);
      return {
        r: hexValue >> 24 & 255,
        g: hexValue >> 16 & 255,
        b: hexValue >> 8 & 255,
        a: hexValue & 255,
        hex: "#" + hexCode.slice(0, 6).join("")
      };
    }
    exports.getOptions = function getOptions(options) {
      if (!options) options = {};
      if (!options.color) options.color = {};
      const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
      const width = options.width && options.width >= 21 ? options.width : void 0;
      const scale = options.scale || 4;
      return {
        width,
        scale: width ? 4 : scale,
        margin,
        color: {
          dark: hex2rgba(options.color.dark || "#000000ff"),
          light: hex2rgba(options.color.light || "#ffffffff")
        },
        type: options.type,
        rendererOpts: options.rendererOpts || {}
      };
    };
    exports.getScale = function getScale(qrSize, opts) {
      return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
    };
    exports.getImageWidth = function getImageWidth(qrSize, opts) {
      const scale = exports.getScale(qrSize, opts);
      return Math.floor((qrSize + opts.margin * 2) * scale);
    };
    exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
      const size = qr.modules.size;
      const data = qr.modules.data;
      const scale = exports.getScale(size, opts);
      const symbolSize = Math.floor((size + opts.margin * 2) * scale);
      const scaledMargin = opts.margin * scale;
      const palette = [opts.color.light, opts.color.dark];
      for (let i = 0; i < symbolSize; i++) {
        for (let j = 0; j < symbolSize; j++) {
          let posDst = (i * symbolSize + j) * 4;
          let pxColor = opts.color.light;
          if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
            const iSrc = Math.floor((i - scaledMargin) / scale);
            const jSrc = Math.floor((j - scaledMargin) / scale);
            pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
          }
          imgData[posDst++] = pxColor.r;
          imgData[posDst++] = pxColor.g;
          imgData[posDst++] = pxColor.b;
          imgData[posDst] = pxColor.a;
        }
      }
    };
  }
});

// node_modules/qrcode/lib/renderer/canvas.js
var require_canvas = __commonJS({
  "node_modules/qrcode/lib/renderer/canvas.js"(exports) {
    var Utils = require_utils2();
    function clearCanvas(ctx, canvas, size) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!canvas.style) canvas.style = {};
      canvas.height = size;
      canvas.width = size;
      canvas.style.height = size + "px";
      canvas.style.width = size + "px";
    }
    function getCanvasElement() {
      try {
        return document.createElement("canvas");
      } catch (e) {
        throw new Error("You need to specify a canvas element");
      }
    }
    exports.render = function render(qrData, canvas, options) {
      let opts = options;
      let canvasEl = canvas;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!canvas) {
        canvasEl = getCanvasElement();
      }
      opts = Utils.getOptions(opts);
      const size = Utils.getImageWidth(qrData.modules.size, opts);
      const ctx = canvasEl.getContext("2d");
      const image = ctx.createImageData(size, size);
      Utils.qrToImageData(image.data, qrData, opts);
      clearCanvas(ctx, canvasEl, size);
      ctx.putImageData(image, 0, 0);
      return canvasEl;
    };
    exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
      let opts = options;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!opts) opts = {};
      const canvasEl = exports.render(qrData, canvas, opts);
      const type = opts.type || "image/png";
      const rendererOpts = opts.rendererOpts || {};
      return canvasEl.toDataURL(type, rendererOpts.quality);
    };
  }
});

// node_modules/qrcode/lib/renderer/svg-tag.js
var require_svg_tag = __commonJS({
  "node_modules/qrcode/lib/renderer/svg-tag.js"(exports) {
    var Utils = require_utils2();
    function getColorAttrib(color, attrib) {
      const alpha = color.a / 255;
      const str = attrib + '="' + color.hex + '"';
      return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
    }
    function svgCmd(cmd, x, y) {
      let str = cmd + x;
      if (typeof y !== "undefined") str += " " + y;
      return str;
    }
    function qrToPath(data, size, margin) {
      let path = "";
      let moveBy = 0;
      let newRow = false;
      let lineLength = 0;
      for (let i = 0; i < data.length; i++) {
        const col = Math.floor(i % size);
        const row = Math.floor(i / size);
        if (!col && !newRow) newRow = true;
        if (data[i]) {
          lineLength++;
          if (!(i > 0 && col > 0 && data[i - 1])) {
            path += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
            moveBy = 0;
            newRow = false;
          }
          if (!(col + 1 < size && data[i + 1])) {
            path += svgCmd("h", lineLength);
            lineLength = 0;
          }
        } else {
          moveBy++;
        }
      }
      return path;
    }
    exports.render = function render(qrData, options, cb) {
      const opts = Utils.getOptions(options);
      const size = qrData.modules.size;
      const data = qrData.modules.data;
      const qrcodesize = size + opts.margin * 2;
      const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
      const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
      const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
      const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
      const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path + "</svg>\n";
      if (typeof cb === "function") {
        cb(null, svgTag);
      }
      return svgTag;
    };
  }
});

// node_modules/qrcode/lib/browser.js
var require_browser = __commonJS({
  "node_modules/qrcode/lib/browser.js"(exports) {
    var canPromise = require_can_promise();
    var QRCode2 = require_qrcode();
    var CanvasRenderer = require_canvas();
    var SvgRenderer = require_svg_tag();
    function renderCanvas(renderFunc, canvas, text, opts, cb) {
      const args = [].slice.call(arguments, 1);
      const argsNum = args.length;
      const isLastArgCb = typeof args[argsNum - 1] === "function";
      if (!isLastArgCb && !canPromise()) {
        throw new Error("Callback required as last argument");
      }
      if (isLastArgCb) {
        if (argsNum < 2) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 2) {
          cb = text;
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 3) {
          if (canvas.getContext && typeof cb === "undefined") {
            cb = opts;
            opts = void 0;
          } else {
            cb = opts;
            opts = text;
            text = canvas;
            canvas = void 0;
          }
        }
      } else {
        if (argsNum < 1) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 1) {
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 2 && !canvas.getContext) {
          opts = text;
          text = canvas;
          canvas = void 0;
        }
        return new Promise(function(resolve, reject) {
          try {
            const data = QRCode2.create(text, opts);
            resolve(renderFunc(data, canvas, opts));
          } catch (e) {
            reject(e);
          }
        });
      }
      try {
        const data = QRCode2.create(text, opts);
        cb(null, renderFunc(data, canvas, opts));
      } catch (e) {
        cb(e);
      }
    }
    exports.create = QRCode2.create;
    exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
    exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
    exports.toString = renderCanvas.bind(null, function(data, _, opts) {
      return SvgRenderer.render(data, opts);
    });
  }
});

// src/data.js
var SITE, PACKAGES, THEMES, themeByKey;
var init_data = __esm({
  "src/data.js"() {
    SITE = {
      brand: "\u0645\u0646\u0651\u064A \u0644\u064A\u0643",
      brandEn: "minnilek",
      tagline: "\u0647\u062F\u064A\u0629 \u0631\u0642\u0645\u064A\u0629 \u0639\u0644\u0649 \u0644\u064A\u0646\u0643\u060C \u0645\u062D\u0645\u064A\u0629 \u0628\u0628\u0627\u0633\u0648\u0631\u062F",
      ownerWhatsApp: "201113644612",
      ownerPhoneLabel: "0111 364 4612",
      pay: { vodafone: "01113644612", instapay: "01113644612" }
    };
    PACKAGES = [
      {
        id: "basic",
        name: "\u0627\u0644\u0628\u0627\u0642\u0629 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629",
        price: 200,
        tag: "\u0644\u0644\u0628\u062F\u0627\u064A\u0629",
        items: ["\u0642\u0627\u0644\u0628 \u062C\u0627\u0647\u0632 \u0645\u0646 \u0627\u062E\u062A\u064A\u0627\u0631\u0643", "\u0638\u0631\u0641 \u062A\u0641\u0627\u0639\u0644\u064A + \u0631\u0633\u0627\u0644\u0629", "\u0623\u0644\u0628\u0648\u0645 \u062D\u062A\u0649 5 \u0635\u0648\u0631", "\u0639\u062F\u0651\u0627\u062F \u0630\u0643\u0631\u064A\u0627\u062A \u0644\u0627\u064A\u0641", "\u0644\u064A\u0646\u0643 \u062E\u0627\u0635 \u0645\u062D\u0645\u064A \u0628\u0628\u0627\u0633\u0648\u0631\u062F"]
      },
      {
        id: "plus",
        name: "\u0627\u0644\u0628\u0627\u0642\u0629 \u0627\u0644\u0645\u0645\u064A\u0632\u0629",
        price: 350,
        tag: "\u0627\u0644\u0623\u0643\u062B\u0631 \u0637\u0644\u0628\u064B\u0627",
        featured: true,
        items: ["\u0643\u0644 \u062D\u0627\u062C\u0629 \u0641\u064A \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629", "\u0643\u0627\u0631\u062A \u062E\u062F\u0634 \u0644\u0644\u0645\u0641\u0627\u062C\u0623\u0629", "\u0643\u0631\u0648\u062A \u0648\u0639\u0648\u062F \u0645\u0643\u062A\u0648\u0628\u0629 \u0628\u0627\u0633\u0645\u0643", "\u0623\u063A\u0646\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0634\u063A\u0644", "\u0643\u0648\u062F QR + \u0632\u0631\u0627\u0631 \u0645\u0634\u0627\u0631\u0643\u0629 \u0648\u0627\u062A\u0633\u0627\u0628", "\u062D\u062A\u0649 10 \u0635\u0648\u0631"]
      },
      {
        id: "full",
        name: "\u0627\u0644\u0628\u0627\u0642\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629",
        price: 499,
        tag: "\u0645\u062E\u0635\u0648\u0635",
        items: ["\u0643\u0644 \u062D\u0627\u062C\u0629 \u0641\u064A \u0627\u0644\u0645\u0645\u064A\u0632\u0629", "\u062A\u062E\u0635\u064A\u0635 \u0643\u0627\u0645\u0644 \u0644\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u0627\u0644\u0643\u0644\u0627\u0645", "\u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0645\u0641\u062A\u0648\u062D\u0629 \u0644\u062D\u062F \u0645\u0627 \u062A\u0639\u062C\u0628\u0643", "\u062A\u0633\u0644\u064A\u0645 \u0633\u0631\u064A\u0639 \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u064A\u0648\u0645", "\u062F\u0639\u0645 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 \u0644\u062D\u062F \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629"]
      }
    ];
    THEMES = [
      {
        key: "love",
        name: "\u062D\u0628 \u0648\u0631\u0648\u0645\u0627\u0646\u0633\u064A\u0629",
        emoji: "\u2764\uFE0F",
        mood: "\u062F\u0641\u0621 \u0648\u0642\u0644\u0648\u0628",
        desc: "\u0623\u062D\u0645\u0631 \u062F\u0627\u0641\u0626 \u0648\u0642\u0644\u0648\u0628 \u0648\u0631\u0633\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0642\u0644\u0628\u060C \u0644\u0644\u0639\u064A\u062F \u0648\u0627\u0644\u0630\u0643\u0631\u0649 \u0648\u0623\u064A \u064A\u0648\u0645 \u0639\u0627\u064A\u0632 \u062A\u0642\u0648\u0644 \u0641\u064A\u0647 \u0628\u062D\u0628\u0643.",
        vars: {
          bg: "#1b0810",
          bg2: "#3d0f22",
          card: "#2a0c18",
          ink: "#fff3f6",
          muted: "#e6b9c7",
          accent: "#ff5c8a",
          accent2: "#ffd1dc",
          gold: "#f0c26b",
          env: "#8f1d3d",
          flap: "#6d142e"
        },
        display: "Lalezar",
        body: "Cairo",
        seal: "\u2764",
        surprise: "\u0642\u0644\u0628\u064A \u0628\u064A\u062A\u0643\u060C \u0648\u0643\u0644 \u064A\u0648\u0645 \u0645\u0639\u0627\u0643 \u0623\u062D\u0644\u0649 \u0645\u0646 \u0627\u0644\u0644\u064A \u0642\u0628\u0644\u0647 \u2764\uFE0F",
        promises: ["\u0623\u0648\u0639\u062F\u0643 \u0623\u0643\u0648\u0646 \u0633\u0646\u062F\u0643 \u0641\u064A \u0643\u0644 \u062D\u0627\u062C\u0629", "\u0623\u0648\u0639\u062F\u0643 \u0623\u0636\u062D\u0651\u0643\u0643 \u062D\u062A\u0649 \u0641\u064A \u0623\u0635\u0639\u0628 \u064A\u0648\u0645", "\u0623\u0648\u0639\u062F\u0643 \u0623\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u0644\u064A \u0628\u064A\u0646\u0627"],
        sample: {
          from: "\u0645\u062D\u0645\u0648\u062F",
          to: "\u0646\u0648\u0631",
          start: "2021-02-14",
          message: "\u064A\u0627 \u0646\u0648\u0631\u060C \u0645\u0646 \u0623\u0648\u0644 \u064A\u0648\u0645 \u0634\u0641\u062A\u0643 \u0641\u064A\u0647 \u0648\u0623\u0646\u0627 \u062D\u0627\u0633\u0633 \u0625\u0646 \u0627\u0644\u062F\u0646\u064A\u0627 \u0628\u0642\u062A \u0623\u062D\u0644\u0649. \u0643\u0644 \u0633\u0646\u0629 \u0648\u0623\u0646\u062A\u0650 \u0623\u0642\u0631\u0628 \u0648\u0623\u062D\u0646\u060C \u0648\u0643\u0644 \u064A\u0648\u0645 \u0628\u0634\u0643\u0631 \u0631\u0628\u0646\u0627 \u0625\u0646\u0643 \u0641\u064A \u062D\u064A\u0627\u062A\u064A.",
          song: { type: "youtube", value: "EgmXTmj62ic" },
          art: [["\u{1F339}", "#ff8fb1"], ["\u{1F319}", "#ff5c8a"], ["\u2709", "#f0c26b"]]
        }
      },
      {
        key: "birthday",
        name: "\u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F",
        emoji: "\u{1F382}",
        mood: "\u0628\u0647\u062C\u0629 \u0648\u0623\u0644\u0648\u0627\u0646",
        desc: "\u0623\u0644\u0648\u0627\u0646 \u0645\u0628\u0647\u062C\u0629 \u0648\u0628\u0627\u0644\u0648\u0646\u0627\u062A \u0648\u0643\u0648\u0646\u0641\u064A\u062A\u064A\u060C \u0644\u064A\u0646\u0643 \u064A\u062A\u0628\u0639\u062A \u0644\u0635\u0627\u062D\u0628 \u0627\u0644\u0639\u064A\u062F \u0648\u062A\u0641\u0636\u0644 \u0636\u062D\u0643\u062A\u0647 \u0639\u0644\u064A\u0647.",
        vars: {
          bg: "#0e1030",
          bg2: "#1c2260",
          card: "#161a44",
          ink: "#f4f6ff",
          muted: "#b9c2f2",
          accent: "#ffd166",
          accent2: "#7be0ff",
          gold: "#ffd166",
          env: "#3b46a8",
          flap: "#2a3384"
        },
        display: "Lalezar",
        body: "Cairo",
        seal: "\u{1F382}",
        surprise: "\u0643\u0644 \u0633\u0646\u0629 \u0648\u0623\u0646\u062A \u0623\u0633\u0639\u062F \u0648\u0627\u062D\u062F \u0641\u064A \u0627\u0644\u062F\u0646\u064A\u0627\u060C \u0648\u0627\u0644\u0639\u0642\u0628\u0627\u0644 \u0639\u0646\u062F \u0645\u064A\u0629 \u0633\u0646\u0629 \u{1F389}",
        promises: ["\u0623\u0648\u0639\u062F\u0643 \u0646\u0639\u0645\u0644 \u064A\u0648\u0645 \u0645\u064A\u0644\u0627\u062F \u0645\u0627 \u064A\u062A\u0646\u0633\u064A\u0634", "\u0623\u0648\u0639\u062F\u0643 \u0623\u0641\u0636\u0644 \u0635\u0627\u062D\u0628\u0643 \u0641\u064A \u0643\u0644 \u0633\u0646\u0629 \u062C\u0627\u064A\u0629", "\u0623\u0648\u0639\u062F\u0643 \u0623\u062D\u0642\u0642 \u0645\u0639\u0627\u0643 \u062D\u0627\u062C\u0629 \u0645\u0646 \u0623\u062D\u0644\u0627\u0645\u0643"],
        sample: {
          from: "\u0623\u0635\u062D\u0627\u0628\u0643",
          to: "\u0643\u0631\u064A\u0645",
          start: "2020-03-21",
          message: "\u0643\u0644 \u0633\u0646\u0629 \u0648\u0623\u0646\u062A \u0637\u064A\u0628 \u064A\u0627 \u0643\u0631\u064A\u0645. \u0639\u0634\u0631\u0629 \u0627\u0644\u0633\u0646\u064A\u0646 \u0627\u0644\u0644\u064A \u0641\u0627\u062A\u0648\u0627 \u0643\u0627\u0646\u062A \u0623\u062D\u0644\u0649 \u0628\u0633\u0628\u0628\u0643\u060C \u0648\u0639\u0642\u0628\u0627\u0644 \u0645\u0627 \u0646\u0639\u062F\u0651 \u0633\u0648\u0627 \u0643\u062A\u064A\u0631 \u0623\u0648\u064A.",
          song: { type: "none", value: "" },
          art: [["\u{1F388}", "#ffd166"], ["\u{1F381}", "#7be0ff"], ["\u{1F389}", "#ff9f68"]]
        }
      },
      {
        key: "mom",
        name: "\u0639\u064A\u062F \u0627\u0644\u0623\u0645",
        emoji: "\u{1F337}",
        mood: "\u062D\u0646\u064A\u0646 \u0648\u0648\u0631\u062F",
        desc: "\u0648\u0631\u062F \u0648\u0643\u0644\u0627\u0645 \u062D\u0646\u064A\u0646 \u0648\u0623\u0644\u0648\u0627\u0646 \u0647\u0627\u062F\u064A\u0629\u060C \u0647\u062F\u064A\u0629 \u062A\u0642\u0648\u0644 \u0644\u0645\u0627\u0645\u062A\u0643 \u0627\u0644\u0644\u064A \u0645\u0634 \u0639\u0627\u0631\u0641 \u062A\u0642\u0648\u0644\u0647 \u0641\u064A \u0627\u0644\u062A\u0644\u064A\u0641\u0648\u0646.",
        vars: {
          bg: "#2a1520",
          bg2: "#4a2434",
          card: "#331a26",
          ink: "#fff5ef",
          muted: "#e8c8bd",
          accent: "#f28ca0",
          accent2: "#ffd9c9",
          gold: "#e9b872",
          env: "#a84f63",
          flap: "#8a3d50"
        },
        display: "Amiri",
        body: "Cairo",
        seal: "\u{1F337}",
        surprise: "\u0623\u0646\u062A\u0650 \u0623\u062D\u0644\u0649 \u062D\u0627\u062C\u0629 \u062D\u0635\u0644\u062A\u0644\u064A\u060C \u0648\u0623\u0646\u0627 \u0627\u0644\u0644\u064A \u0645\u062D\u062A\u0627\u062C \u0623\u062F\u0639\u064A \u0644\u0643 \u0645\u0634 \u0623\u0646\u062A\u0650 \u{1F337}",
        promises: ["\u0623\u0648\u0639\u062F\u0643 \u0623\u0632\u0648\u0631\u0643 \u0643\u0644 \u0623\u0633\u0628\u0648\u0639", "\u0623\u0648\u0639\u062F\u0643 \u0623\u0647\u062A\u0645 \u0628\u0635\u062D\u062A\u0643 \u0632\u064A \u0645\u0627 \u0647\u062A\u0645\u064A\u062A\u064A \u0628\u064A\u0627", "\u0623\u0648\u0639\u062F\u0643 \u0623\u0628\u0642\u0649 \u0627\u0644\u0627\u0628\u0646 \u0627\u0644\u0644\u064A \u062A\u062A\u0645\u0646\u064A\u0647"],
        sample: {
          from: "\u0627\u0628\u0646\u0643 \u0647\u0634\u0627\u0645",
          to: "\u0623\u0645\u064A",
          start: "2004-07-13",
          message: "\u064A\u0627 \u0633\u062A \u0627\u0644\u0643\u0644\u060C \u0643\u0644 \u062D\u0627\u062C\u0629 \u062D\u0644\u0648\u0629 \u0641\u064A\u0627 \u0647\u064A \u0645\u0646\u0643. \u062A\u0639\u0628\u062A\u064A \u0643\u062A\u064A\u0631 \u0648\u0633\u0643\u062A\u0651\u064A \u0623\u0643\u062A\u0631\u060C \u0648\u0623\u0646\u0627 \u0634\u0627\u064A\u0644 \u0644\u0643 \u0641\u064A \u0642\u0644\u0628\u064A \u062F\u0639\u0648\u0629 \u0641\u064A \u0643\u0644 \u0635\u0644\u0627\u0629.",
          song: { type: "none", value: "" },
          art: [["\u{1F337}", "#f28ca0"], ["\u2615", "#ffd9c9"], ["\u{1F54A}\uFE0F", "#e9b872"]]
        }
      },
      {
        key: "ramadan",
        name: "\u0631\u0645\u0636\u0627\u0646 \u0648\u0627\u0644\u0639\u064A\u062F",
        emoji: "\u{1F319}",
        mood: "\u0646\u0648\u0631 \u0648\u0647\u062F\u0648\u0621",
        desc: "\u0623\u062E\u0636\u0631 \u063A\u0627\u0645\u0642 \u0648\u0630\u0647\u0628\u064A \u0648\u0641\u0648\u0627\u0646\u064A\u0633\u060C \u0647\u062F\u064A\u0629 \u0631\u0645\u0636\u0627\u0646 \u0623\u0648 \u0627\u0644\u0639\u064A\u062F \u0628\u0623\u062C\u0648\u0627\u0621 \u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0643\u0631\u064A\u0645.",
        vars: {
          bg: "#07130f",
          bg2: "#0f2a21",
          card: "#0c1f19",
          ink: "#f2fbf6",
          muted: "#a9c9b9",
          accent: "#e9c46a",
          accent2: "#8fd6b4",
          gold: "#e9c46a",
          env: "#12463a",
          flap: "#0d3329"
        },
        display: "Amiri",
        body: "Cairo",
        seal: "\u{1F319}",
        surprise: "\u0643\u0644 \u0639\u0627\u0645 \u0648\u0623\u0646\u062A \u0628\u062E\u064A\u0631\u060C \u0648\u0631\u0645\u0636\u0627\u0646\u0643 \u0646\u0648\u0631 \u0648\u0633\u0639\u0627\u062F\u0629 \u064A\u0627 \u063A\u0627\u0644\u064A \u{1F319}",
        promises: ["\u0623\u0648\u0639\u062F\u0643 \u0646\u0641\u0637\u0631 \u0633\u0648\u0627 \u0643\u062A\u064A\u0631", "\u0623\u0648\u0639\u062F\u0643 \u0623\u0643\u0648\u0646 \u0645\u0639\u0627\u0643 \u0641\u064A \u0627\u0644\u0639\u064A\u062F \u0645\u0646 \u0627\u0644\u0635\u0628\u062D", "\u0623\u0648\u0639\u062F\u0643 \u0646\u062F\u0639\u064A \u0644\u0628\u0639\u0636 \u0643\u0644 \u064A\u0648\u0645"],
        sample: {
          from: "\u0623\u062E\u0648\u0643 \u0623\u062D\u0645\u062F",
          to: "\u064A\u0648\u0633\u0641",
          start: "2026-03-01",
          message: "\u0643\u0644 \u0631\u0645\u0636\u0627\u0646 \u0648\u0623\u0646\u062A \u0623\u0642\u0631\u0628 \u0644\u0644\u0647 \u0648\u0623\u0642\u0631\u0628 \u0644\u064A\u0651. \u0639\u0633\u0649 \u0627\u0644\u0634\u0647\u0631 \u064A\u062C\u064A\u0628 \u0644\u0643 \u0643\u0644 \u0627\u0644\u0644\u064A \u0646\u0641\u0633\u0643 \u0641\u064A\u0647\u060C \u0648\u062A\u0641\u0636\u0644 \u062F\u0627\u064A\u0645\u064B\u0627 \u0645\u0628\u0633\u0648\u0637.",
          song: { type: "none", value: "" },
          art: [["\u{1F319}", "#e9c46a"], ["\u{1F3EE}", "#8fd6b4"], ["\u{1F54C}", "#e9c46a"]]
        }
      },
      {
        key: "engagement",
        name: "\u062E\u0637\u0648\u0628\u0629 \u0648\u0632\u0648\u0627\u062C",
        emoji: "\u{1F48D}",
        mood: "\u0643\u0644\u0627\u0633\u064A\u0643 \u0648\u0630\u0647\u0628\u064A",
        desc: "\u0623\u0644\u0648\u0627\u0646 \u0634\u0645\u0628\u0627\u0646\u064A\u0627 \u0648\u0630\u0647\u0628\u064A \u0648\u062E\u0637 \u0639\u0631\u0628\u064A \u0623\u0646\u064A\u0642\u060C \u0644\u062E\u0637\u0648\u0628\u0629 \u0623\u0648 \u0643\u062A\u0628 \u0643\u062A\u0627\u0628 \u0623\u0648 \u0630\u0643\u0631\u0649 \u062C\u0648\u0627\u0632.",
        vars: {
          bg: "#1a1410",
          bg2: "#332619",
          card: "#241b13",
          ink: "#fff9ef",
          muted: "#dcc6a5",
          accent: "#e0b268",
          accent2: "#f7e7c8",
          gold: "#e0b268",
          env: "#6d5330",
          flap: "#54401f"
        },
        display: "Amiri",
        body: "Cairo",
        seal: "\u{1F48D}",
        surprise: "\u0645\u0646 \u0623\u0648\u0644 \u064A\u0648\u0645\u060C \u0648\u0623\u0646\u0627 \u0639\u0627\u0631\u0641 \u0625\u0646 \u0627\u0644\u0628\u064A\u062A \u0628\u064A\u062A\u064A \u0647\u0648 \u0627\u0644\u0644\u064A \u0641\u064A\u0647 \u0623\u0646\u062A \u{1F48D}",
        promises: ["\u0623\u0648\u0639\u062F\u0643 \u0628\u064A\u062A \u0641\u064A\u0647 \u062D\u0646\u064A\u0629 \u0642\u0628\u0644 \u0623\u064A \u062D\u0627\u062C\u0629", "\u0623\u0648\u0639\u062F\u0643 \u0646\u0643\u0628\u0631 \u0633\u0648\u0627 \u0648\u0646\u0641\u0636\u0644 \u0628\u0646\u0641\u0633 \u0627\u0644\u062D\u0628", "\u0623\u0648\u0639\u062F\u0643 \u0623\u0643\u0648\u0646 \u0631\u0641\u064A\u0642\u0643 \u0645\u0634 \u0628\u0633 \u062C\u0648\u0632\u0643"],
        sample: {
          from: "\u0645\u0635\u0637\u0641\u0649",
          to: "\u0633\u0644\u0645\u0649",
          start: "2025-06-12",
          message: "\u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0629 \u0628\u062F\u0627\u064A\u0629 \u062D\u0643\u0627\u064A\u062A\u0646\u0627 \u0631\u0633\u0645\u064A\u064B\u0627. \u0634\u0643\u0631\u064B\u0627 \u0625\u0646\u0643 \u0648\u0627\u0641\u0642\u062A\u064A\u060C \u0648\u0634\u0643\u0631\u064B\u0627 \u0644\u0643\u0644 \u0627\u0644\u0644\u064A \u062C\u0627\u064A \u0628\u064A\u0646\u0627.",
          song: { type: "none", value: "" },
          art: [["\u{1F48D}", "#e0b268"], ["\u{1F942}", "#f7e7c8"], ["\u{1F90D}", "#e0b268"]]
        }
      },
      {
        key: "newyear",
        name: "\u0631\u0623\u0633 \u0627\u0644\u0633\u0646\u0629",
        emoji: "\u2728",
        mood: "\u0644\u064A\u0644 \u0648\u0646\u062C\u0648\u0645",
        desc: "\u0643\u062D\u0644\u064A \u063A\u0627\u0645\u0642 \u0648\u0630\u0647\u0628\u064A \u0648\u0646\u062C\u0648\u0645\u060C \u0644\u062A\u0642\u0648\u0644 \u0644\u062D\u062F \u0643\u0644 \u0633\u0646\u0629 \u0648\u0623\u0646\u062A \u0645\u0639\u0627\u064A\u0627 \u0641\u064A \u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629.",
        vars: {
          bg: "#070b1a",
          bg2: "#121c3d",
          card: "#0d1430",
          ink: "#f5f7ff",
          muted: "#b4bede",
          accent: "#ffd166",
          accent2: "#9db4ff",
          gold: "#ffd166",
          env: "#22305e",
          flap: "#182349"
        },
        display: "Lalezar",
        body: "Cairo",
        seal: "\u2728",
        surprise: "\u0643\u0644 \u0633\u0646\u0629 \u0648\u0623\u0646\u062A \u0623\u0648\u0644 \u062D\u062F \u0623\u0641\u0643\u0631 \u0641\u064A\u0647 \u0648\u0623\u0648\u0644 \u062D\u062F \u0628\u0634\u062A\u0627\u0642 \u0644\u0647 \u2728",
        promises: ["\u0623\u0648\u0639\u062F\u0643 \u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u062C\u0627\u064A\u0629 \u0623\u062D\u0644\u0649", "\u0623\u0648\u0639\u062F\u0643 \u0645\u0646\u0633\u064A\u0628\u0634 \u0628\u0639\u0636", "\u0623\u0648\u0639\u062F\u0643 \u0646\u062D\u0642\u0642 \u062D\u0627\u062C\u0629 \u0643\u0646\u0627 \u062E\u0627\u064A\u0641\u064A\u0646 \u0645\u0646\u0647\u0627"],
        sample: {
          from: "\u0633\u0627\u0631\u0629",
          to: "\u0645\u0646\u0629",
          start: "2022-01-01",
          message: "\u0633\u0646\u0629 \u062C\u062F\u064A\u062F\u0629 \u0648\u0628\u062F\u0627\u064A\u0629 \u062C\u062F\u064A\u062F\u0629\u060C \u0648\u0623\u0646\u0627 \u0639\u0627\u064A\u0632\u0629 \u0627\u0644\u0633\u0646\u0629 \u062F\u064A \u062A\u0643\u0648\u0646 \u0644\u064A\u0643\u064A \u0641\u064A\u0647\u0627 \u062D\u0627\u062C\u0629 \u062D\u0644\u0648\u0629 \u0643\u0644 \u0634\u0647\u0631.",
          song: { type: "none", value: "" },
          art: [["\u2728", "#ffd166"], ["\u{1F386}", "#9db4ff"], ["\u{1F31F}", "#ffd166"]]
        }
      }
    ];
    themeByKey = (k) => THEMES.find((t) => t.key === k) || THEMES[0];
  }
});

// src/notify.js
var notify_exports = {};
__export(notify_exports, {
  notify: () => notify,
  notifyAsync: () => notifyAsync
});
function lines(order, kind, adminUrl) {
  const p = pkgOf(order.package);
  const proof = order.proof ? "\u0623\u064A\u0648\u0647 (\u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0644\u064A\u0629 " + order.proof.txn + ")" : "\u0644\u0633\u0647 \u0645\u0631\u0641\u0648\u0639\u0634";
  return [
    kind === "proof" ? "\u0648\u0635\u0644 \u0625\u062B\u0628\u0627\u062A \u062F\u0641\u0639 \u062C\u062F\u064A\u062F" : "\u0641\u064A \u0637\u0644\u0628 \u062C\u062F\u064A\u062F \u0639\u0644\u0649 \u0645\u0646\u0651\u064A \u0644\u064A\u0643",
    "\u0643\u0648\u062F \u0627\u0644\u0637\u0644\u0628: " + order.ref,
    "\u0627\u0644\u0628\u0627\u0642\u0629: " + p.name + " \u2014 " + p.price + " \u062C.\u0645",
    "\u0627\u0644\u0639\u0645\u064A\u0644: " + order.name,
    "\u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644: " + order.phone,
    "\u0627\u0644\u0647\u062F\u064A\u0629 \u0644\u0640: " + (order.toName || "\u2014"),
    "\u0625\u062B\u0628\u0627\u062A \u0627\u0644\u062F\u0641\u0639: " + proof,
    "\u0631\u0627\u062C\u0639 \u0627\u0644\u0637\u0644\u0628: " + adminUrl
  ].join("\n");
}
function subjectOf(order, kind) {
  return kind === "proof" ? "\u0625\u062B\u0628\u0627\u062A \u062F\u0641\u0639 \u062C\u062F\u064A\u062F " + order.ref : "\u0637\u0644\u0628 \u062C\u062F\u064A\u062F " + order.ref;
}
async function notify(env, order, kind, origin) {
  const base = env && env.PUBLIC_ORIGIN || origin || "https://minnilek.onrender.com";
  const adminUrl = base + "/admin/order/" + order.ref;
  const text = lines(order, kind, adminUrl);
  const subject = subjectOf(order, kind);
  const result = { via: "none", ok: false };
  if (env && env.CALLMEBOT_APIKEY) {
    try {
      const phone = String(env.NOTIFY_PHONE || "201113644612").replace(/[^0-9]/g, "");
      const u = "https://api.callmebot.com/whatsapp.php?phone=" + phone + "&text=" + encodeURIComponent(text) + "&apikey=" + encodeURIComponent(env.CALLMEBOT_APIKEY);
      const r = await fetch(u);
      const body = await r.text().catch(() => "");
      result.waStatus = r.status;
      result.waBody = String(body).replace(/\s+/g, " ").slice(0, 160);
      if (r.ok && !/error|invalid|not allowed/i.test(body)) {
        result.via = "whatsapp";
        result.ok = true;
      }
    } catch (e) {
    }
  }
  if (!result.ok && env && env.RESEND_APIKEY) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: "Bearer " + env.RESEND_APIKEY, "content-type": "application/json" },
        body: JSON.stringify({
          from: env.EMAIL_FROM || "Minni Lek <onboarding@resend.dev>",
          to: [env.EMAIL_TO || "x33icu@mail.instinct.com"],
          subject,
          text
        })
      });
      const body = await r.text().catch(() => "");
      result.via = r.ok ? "email" : "email-failed";
      result.ok = r.ok;
      if (!r.ok) result.error = body.slice(0, 200);
    } catch (e) {
      result.via = "email-failed";
      result.error = String(e).slice(0, 120);
    }
  }
  return result;
}
function notifyAsync(env, store, order, kind, origin) {
  const p = notify(env, order, kind, origin).then(async (r) => {
    if (store) {
      try {
        await store.put("notif:" + order.ref + ":" + kind, JSON.stringify({ at: (/* @__PURE__ */ new Date()).toISOString(), ...r }));
      } catch (e) {
      }
    }
  }).catch(() => {
  });
  return p;
}
var pkgOf;
var init_notify = __esm({
  "src/notify.js"() {
    init_data();
    pkgOf = (id) => PACKAGES.find((p) => p.id === id) || PACKAGES[1];
  }
});

// src/app.js
var import_qrcode = __toESM(require_browser(), 1);
init_data();

// src/ui.js
init_data();
var esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
var BASE_CSS = `.pill{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:5px 12px;font-size:12.5px;font-weight:800;border:1px solid}
.pill.wait{background:#fff6e2;color:#8a5b00;border-color:#f2dca6}
.pill.ok{background:#eaf7ef;color:#1c6b3f;border-color:#c5e8d3}
.pill.bad{background:#fdecef;color:#9b1236;border-color:#f6c9d4}
.kicker{font-size:12.5px;font-weight:800;letter-spacing:.06em;color:var(--rose);text-transform:uppercase}
.track{display:flex;gap:8px;margin-top:16px}
.track .stp{flex:1;display:flex;align-items:center;gap:7px;font-size:13px;font-weight:700;color:#b39aa7;background:#faf3ef;border-radius:12px;padding:9px 10px}
.track .stp span{width:20px;height:20px;border-radius:999px;background:#e7d6cf;color:#fff;display:grid;place-items:center;font-size:12px}
.track .stp.on{color:var(--rose-deep);background:#fdeef3}
.track .stp.on span{background:var(--rose)}
.olist{display:grid;gap:10px}
.orow{display:grid;gap:4px;background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:14px 16px;box-shadow:var(--shadow)}
.orow:hover{border-color:var(--rose)}
.proofimg{width:100%;max-width:520px;border-radius:16px;border:1px solid var(--line);box-shadow:var(--shadow)}

:root{
  --ink:#2b1622; --ink-soft:#5d4150; --cream:#fff9f5; --paper:#fffdfb;
  --rose:#d6336c; --rose-deep:#a3214f; --plum:#3a1c30; --gold:#c9a227; --line:#efdfd7;
  --radius:20px; --shadow:0 18px 40px -24px rgba(58,28,48,.45);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--cream);color:var(--ink);font-family:Cairo,system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif;line-height:1.75;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}
a{color:inherit;text-decoration:none}
h1,h2,h3{font-family:Lalezar,Cairo,system-ui,sans-serif;font-weight:400;line-height:1.3;margin:0 0 .4em}
h1{font-size:clamp(28px,7vw,46px)}
h2{font-size:clamp(22px,5.4vw,32px)}
h3{font-size:clamp(18px,4.4vw,22px)}
p{margin:0 0 1em}
.wrap{width:min(1080px,100% - 32px);margin-inline:auto}
.center{text-align:center}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;cursor:pointer;
  padding:14px 24px;border-radius:999px;font-family:inherit;font-size:16px;font-weight:700;
  background:var(--rose);color:#fff;box-shadow:0 12px 24px -14px rgba(214,51,108,.9);transition:transform .15s ease,filter .15s}
.btn:hover{filter:brightness(1.06)}
.btn:active{transform:translateY(1px)}
.btn.ghost{background:transparent;color:var(--plum);border:1.5px solid var(--line);box-shadow:none}
.btn.gold{background:linear-gradient(135deg,#e0b75a,#c9a227);color:#2b1a06}
.btn.block{width:100%}
.btn.sm{padding:10px 16px;font-size:14px}
.tag{display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid var(--line);
  color:var(--ink-soft);border-radius:999px;padding:6px 12px;font-size:13px;font-weight:600}
header.site{position:sticky;top:0;z-index:30;backdrop-filter:blur(12px);background:rgba(255,249,245,.86);border-bottom:1px solid var(--line)}
header.site .bar{display:flex;align-items:center;gap:12px;padding:12px 0}
.logo{display:flex;align-items:center;gap:10px;font-family:Lalezar,Cairo,sans-serif;font-size:22px;color:var(--plum)}
.logo .mark{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-size:19px;
  background:linear-gradient(140deg,var(--rose),#ff8fb1);color:#fff;box-shadow:var(--shadow)}
header.site nav{display:none;gap:20px;margin-inline-start:auto;font-size:15px;color:var(--ink-soft);font-weight:600}
header.site nav a:hover{color:var(--rose)}
header.site .cta{margin-inline-start:auto}
@media(min-width:820px){header.site nav{display:flex}header.site .cta{margin-inline-start:8px}}
section{padding:56px 0}
section.tight{padding:36px 0}
.hero{padding:44px 0 24px;position:relative;overflow:hidden}
.hero .grid{display:grid;gap:28px;align-items:center}
@media(min-width:900px){.hero .grid{grid-template-columns:1.05fr .95fr}}
.hero h1 span{color:var(--rose)}
.hero p.lead{font-size:clamp(15px,4vw,18px);color:var(--ink-soft);max-width:46ch}
.hero .actions{display:flex;flex-wrap:wrap;gap:12px;margin:22px 0 10px}
.hero .note{font-size:13px;color:#8a6b78}
.cards{display:grid;gap:16px}
@media(min-width:700px){.cards.g2{grid-template-columns:repeat(2,1fr)}.cards.g3{grid-template-columns:repeat(3,1fr)}}
.card{background:var(--paper);border:1px solid var(--line);border-radius:var(--radius);padding:22px;box-shadow:var(--shadow)}
.card .ico{font-size:26px;margin-bottom:6px}
.card h3{margin-bottom:.2em}
.card p{color:var(--ink-soft);font-size:15px;margin:0}
.steps{counter-reset:s;display:grid;gap:14px}
.step{display:flex;gap:14px;align-items:flex-start;background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:16px 18px}
.step .n{flex:0 0 34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:800;color:#fff;background:var(--rose)}
.step b{display:block;font-size:16px}
.step span{color:var(--ink-soft);font-size:14px}
.price{position:relative;background:var(--paper);border:1px solid var(--line);border-radius:24px;padding:24px;display:flex;flex-direction:column;gap:10px}
.price.featured{border-color:var(--rose);box-shadow:0 22px 44px -26px rgba(214,51,108,.8)}
.price .badge{position:absolute;top:-13px;inset-inline-start:24px;background:var(--rose);color:#fff;font-size:12px;font-weight:800;padding:5px 12px;border-radius:999px}
.price .amt{font-family:Lalezar,sans-serif;font-size:40px;color:var(--plum);line-height:1}
.price .amt small{font-size:16px;color:var(--ink-soft);font-family:Cairo,sans-serif}
.price ul{list-style:none;padding:0;margin:6px 0 14px;display:grid;gap:8px;font-size:14.5px;color:var(--ink-soft)}
.price li::before{content:'\u2713';color:var(--rose);font-weight:800;margin-inline-end:8px}
.price .btn{margin-top:auto}
.gallery{display:grid;gap:16px}
@media(min-width:640px){.gallery{grid-template-columns:repeat(2,1fr)}}
@media(min-width:980px){.gallery{grid-template-columns:repeat(3,1fr)}}
.tpl{border-radius:22px;overflow:hidden;border:1px solid var(--line);background:#fff;box-shadow:var(--shadow);transition:transform .2s ease}
.tpl:hover{transform:translateY(-3px)}
.tpl .art{aspect-ratio:4/3;display:grid;place-items:center;position:relative;overflow:hidden}
.tpl .art .em{font-size:54px;filter:drop-shadow(0 8px 16px rgba(0,0,0,.35))}
.tpl .art .dots{position:absolute;inset:0;opacity:.5;background-image:radial-gradient(circle at 20% 30%,rgba(255,255,255,.5) 0 2px,transparent 3px),radial-gradient(circle at 70% 60%,rgba(255,255,255,.4) 0 2px,transparent 3px),radial-gradient(circle at 45% 80%,rgba(255,255,255,.35) 0 2px,transparent 3px)}
.tpl .meta{padding:16px 18px 18px}
.tpl .meta h3{margin:0 0 2px}
.tpl .meta p{margin:0 0 12px;color:var(--ink-soft);font-size:14px}
footer.site{background:var(--plum);color:#f7e9ef;padding:40px 0 28px;margin-top:40px}
footer.site a{color:#ffd9e5}
footer.site .cols{display:grid;gap:24px}
@media(min-width:760px){footer.site .cols{grid-template-columns:2fr 1fr 1fr}}
footer.site .small{font-size:13px;color:#d3b6c2}
.faq details{background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:14px 18px;margin-bottom:10px}
.faq summary{cursor:pointer;font-weight:700}
.faq p{margin:10px 0 0;color:var(--ink-soft);font-size:15px}
.field{display:grid;gap:6px;margin-bottom:16px}
.field label{font-weight:700;font-size:14.5px}
.field .hint{font-size:12.5px;color:#8a6b78}
input,textarea,select{font-family:inherit;font-size:15px;color:var(--ink);background:#fff;border:1.5px solid var(--line);
  border-radius:14px;padding:12px 14px;width:100%;outline:none}
input:focus,textarea:focus,select:focus{border-color:var(--rose);box-shadow:0 0 0 4px rgba(214,51,108,.12)}
textarea{min-height:110px;resize:vertical}
.row{display:grid;gap:14px}
@media(min-width:700px){.row.two{grid-template-columns:1fr 1fr}}
.picker{display:grid;gap:10px;grid-template-columns:repeat(2,1fr)}
@media(min-width:760px){.picker{grid-template-columns:repeat(3,1fr)}}
.pick{border:2px solid var(--line);border-radius:16px;padding:10px;cursor:pointer;background:#fff;text-align:center;transition:.15s}
.pick input{position:absolute;opacity:0;pointer-events:none}
.pick .sw{height:52px;border-radius:10px;display:grid;place-items:center;font-size:24px;margin-bottom:8px}
.pick b{display:block;font-size:14px}
.pick small{color:#8a6b78;font-size:12px}
.pick:has(input:checked){border-color:var(--rose);box-shadow:0 12px 24px -18px rgba(214,51,108,.9)}
.thumbs{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}
.thumb{position:relative;width:78px;height:78px;border-radius:12px;overflow:hidden;border:1px solid var(--line)}
.thumb img{width:100%;height:100%;object-fit:cover}
.thumb button{position:absolute;top:3px;inset-inline-end:3px;border:0;background:rgba(0,0,0,.55);color:#fff;width:22px;height:22px;border-radius:50%;cursor:pointer;font-size:12px;line-height:1}
.alert{border-radius:14px;padding:12px 16px;font-size:14.5px;margin-bottom:14px}
.alert.err{background:#fdecef;color:#9b1236;border:1px solid #f6c9d4}
.alert.ok{background:#eaf7ef;color:#1c6b3f;border:1px solid #c5e8d3}
.hidden{display:none!important}
`;
function layout({ title, desc = SITE.tagline, body, head = "", cls = "" }) {
  return `<!doctype html><html lang="ar" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Lalezar&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>${BASE_CSS}</style>${head}
</head><body class="${cls}">
<header class="site"><div class="wrap bar">
  <a class="logo" href="/"><span class="mark">\u2709</span>${esc(SITE.brand)}</a>
  <nav><a href="/demo">\u0627\u0644\u0642\u0648\u0627\u0644\u0628</a><a href="/#packages">\u0627\u0644\u0628\u0627\u0642\u0627\u062A</a><a href="/new">\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u0629</a><a href="/new-order">\u0627\u0637\u0644\u0628 \u0647\u062F\u064A\u0629</a></nav>
  <a class="btn sm cta" href="/new-order">\u0627\u0637\u0644\u0628 \u0647\u062F\u064A\u062A\u0643</a>
</div></header>
${body}
<footer class="site"><div class="wrap cols">
  <div><div class="logo" style="color:#fff"><span class="mark">\u2709</span>${esc(SITE.brand)}</div>
    <p class="small" style="margin-top:10px">\u0647\u062F\u0627\u064A\u0627 \u0631\u0642\u0645\u064A\u0629 \u0639\u0644\u0649 \u0644\u064A\u0646\u0643 \u0645\u062D\u0645\u064A \u0628\u0628\u0627\u0633\u0648\u0631\u062F: \u0638\u0631\u0641\u060C \u0631\u0633\u0627\u0644\u0629\u060C \u0635\u0648\u0631\u060C \u0639\u062F\u0651\u0627\u062F \u0630\u0643\u0631\u064A\u0627\u062A\u060C \u0643\u0627\u0631\u062A \u062E\u062F\u0634 \u0648\u0648\u0639\u0648\u062F. \u062A\u0635\u0646\u0639\u0647\u0627 \u0641\u064A \u062F\u0642\u0627\u064A\u0642 \u0648\u062A\u0628\u0639\u062A \u0627\u0644\u0644\u064A\u0646\u0643.</p></div>
  <div><b>\u0631\u0648\u0627\u0628\u0637</b><p class="small"><a href="/demo">\u0645\u0639\u0631\u0636 \u0627\u0644\u0642\u0648\u0627\u0644\u0628</a><br><a href="/new">\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u0629</a><br><a href="/new-order">\u0627\u0637\u0644\u0628 \u0647\u062F\u064A\u0629</a></p></div>
  <div><b>\u062A\u0648\u0627\u0635\u0644</b><p class="small"><a href="https://wa.me/${SITE.ownerWhatsApp}" target="_blank" rel="noopener">\u0648\u0627\u062A\u0633\u0627\u0628</a><br>\u0627\u0644\u062F\u0641\u0639: \u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634 / \u0627\u0646\u0633\u062A\u0627\u0628\u0627\u064A</p></div>
</div><div class="wrap small" style="margin-top:22px;opacity:.75">\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${esc(SITE.brand)} \xB7 \u0643\u0644 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629</div></footer>
</body></html>`;
}
function homePage() {
  const pkgs = PACKAGES.map((p) => `
    <div class="price${p.featured ? " featured" : ""}">
      ${p.featured ? `<span class="badge">${esc(p.tag)}</span>` : `<span class="tag">${esc(p.tag)}</span>`}
      <h3>${esc(p.name)}</h3>
      <div class="amt">${p.price}<small> \u062C.\u0645</small></div>
      <ul>${p.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      <a class="btn${p.featured ? "" : " ghost"} block" href="/new-order?package=${p.id}">\u0627\u0637\u0644\u0628 ${esc(p.name)}</a>
    </div>`).join("");
  const feats = [
    ["\u2709", "\u0638\u0631\u0641 \u0628\u064A\u062A\u0641\u062A\u062D", "\u062E\u062A\u0645 \u0634\u0645\u0639 \u0648\u062A\u0641\u0627\u0639\u0644 \u0628\u0633\u064A\u0637\u060C \u0623\u0648\u0644 \u0645\u0627 \u0627\u0644\u0645\u0633\u062A\u0644\u0645 \u064A\u0641\u062A\u062D \u0627\u0644\u0644\u064A\u0646\u0643 \u064A\u0634\u0648\u0641 \u0638\u0631\u0641 \u0645\u0642\u0641\u0648\u0644 \u0648\u0645\u0633\u062A\u0646\u064A."],
    ["\u{1F512}", "\u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0644\u0647\u062F\u064A\u0629", "\u0627\u0644\u0644\u064A\u0646\u0643 \u0644\u0648\u062D\u062F\u0647 \u0645\u0634 \u0643\u0641\u0627\u064A\u0629. \u062A\u062D\u062F\u062F \u0628\u0627\u0633\u0648\u0631\u062F \u0648\u062A\u0642\u0648\u0644\u0647 \u0644\u0644\u0645\u0633\u062A\u0644\u0645\u060C \u0648\u0627\u0644\u0647\u062F\u064A\u0629 \u0645\u0634 \u0647\u062A\u0641\u062A\u062D \u0645\u0646 \u063A\u064A\u0631\u0647."],
    ["\u{1F5BC}\uFE0F", "\u0623\u0644\u0628\u0648\u0645 \u0634\u0631\u064A\u0637 \u0641\u064A\u0644\u0645", "\u0635\u0648\u0631\u0643\u0645 \u0628\u062A\u0631\u062A\u064A\u0628\u0647\u0627 \u0641\u064A \u0634\u0631\u064A\u0637 \u0641\u064A\u0644\u0645 \u0628\u064A\u062A\u062D\u0631\u0643 \u0628\u0627\u0644\u0644\u0645\u0633\u060C \u0643\u0644 \u0635\u0648\u0631\u0629 \u0628\u062D\u0643\u0627\u064A\u062A\u0647\u0627."],
    ["\u23F3", "\u0639\u062F\u0651\u0627\u062F \u0630\u0643\u0631\u064A\u0627\u062A \u0644\u0627\u064A\u0641", "\u0633\u0646\u064A\u0646 \u0648\u0634\u0647\u0648\u0631 \u0648\u0623\u064A\u0627\u0645 \u0648\u0633\u0627\u0639\u0627\u062A \u0648\u062F\u0642\u0627\u064A\u0642 \u0648\u062B\u0648\u0627\u0646\u064A \u0645\u0646 \u064A\u0648\u0645 \u0645\u0627 \u0628\u062F\u0623\u062A \u0627\u0644\u062D\u0643\u0627\u064A\u0629\u060C \u0628\u064A\u062A\u062D\u0631\u0643 \u0644\u062D\u0638\u0629 \u0628\u0644\u062D\u0638\u0629."],
    ["\u{1F39F}\uFE0F", "\u0643\u0627\u0631\u062A \u062E\u062F\u0634", "\u0627\u0644\u0645\u0633\u062A\u0644\u0645 \u064A\u062E\u062F\u0634 \u0628\u0625\u0635\u0628\u0639\u0647 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0648\u064A\u0637\u0644\u0639 \u0644\u0647 \u0643\u0644\u0627\u0645 \u0645\u062E\u0641\u064A \u0643\u062A\u0628\u062A\u0647\u0648\u0644\u0647."],
    ["\u{1F3B5}", "\u0623\u063A\u0646\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0634\u063A\u0644", "\u0644\u064A\u0646\u0643 \u064A\u0648\u062A\u064A\u0648\u0628 \u0623\u0648 \u0645\u0644\u0641 \u0635\u0648\u062A\u064A\u060C \u064A\u0634\u062A\u063A\u0644 \u062C\u0648\u0647 \u0627\u0644\u0647\u062F\u064A\u0629 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u064A\u0637\u0644\u0639 \u0645\u0646\u0647\u0627."]
  ].map(([i, t, d]) => `<div class="card"><div class="ico">${i}</div><h3>${t}</h3><p>${d}</p></div>`).join("");
  const tplStrip = THEMES.slice(0, 3).map((t) => tplCard(t)).join("");
  return layout({
    title: `${SITE.brand} \xB7 \u0647\u062F\u0627\u064A\u0627 \u0631\u0642\u0645\u064A\u0629 \u0639\u0644\u0649 \u0644\u064A\u0646\u0643`,
    desc: "\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u0629 \u0631\u0642\u0645\u064A\u0629 \u0639\u0644\u0649 \u0644\u064A\u0646\u0643 \u0645\u062D\u0645\u064A \u0628\u0628\u0627\u0633\u0648\u0631\u062F: \u0638\u0631\u0641 \u0648\u0631\u0633\u0627\u0644\u0629 \u0648\u0635\u0648\u0631 \u0648\u0639\u062F\u0651\u0627\u062F \u0630\u0643\u0631\u064A\u0627\u062A \u0648\u0643\u0627\u0631\u062A \u062E\u062F\u0634 \u0648\u0623\u063A\u0646\u064A\u0629. \u0642\u0648\u0627\u0644\u0628 \u0639\u0631\u0628\u064A\u0629 \u062C\u0627\u0647\u0632\u0629.",
    body: `
<section class="hero"><div class="wrap grid">
  <div>
    <span class="tag">\u{1F49D} \u0647\u062F\u064A\u0629 \u0631\u0642\u0645\u064A\u0629 \u062A\u0641\u0636\u0644 \u0645\u0639\u0627\u0647 \u0644\u0644\u0623\u0628\u062F</span>
    <h1 style="margin-top:14px">\u0627\u0628\u0639\u062A \u0647\u062F\u064A\u0629 \u0639\u0644\u0649 <span>\u0644\u064A\u0646\u0643</span>\u060C \u0645\u0634 \u0639\u0644\u0649 \u0648\u0631\u0642</h1>
    <p class="lead">\u0638\u0631\u0641 \u0628\u064A\u062A\u0641\u062A\u062D\u060C \u0631\u0633\u0627\u0644\u0629 \u0645\u0646 \u0642\u0644\u0628\u0643\u060C \u0623\u0644\u0628\u0648\u0645 \u0635\u0648\u0631\u060C \u0639\u062F\u0651\u0627\u062F \u0630\u0643\u0631\u064A\u0627\u062A \u0628\u064A\u0639\u062F\u0651 \u0644\u062D\u062F \u0627\u0644\u0644\u062D\u0638\u0629 \u062F\u064A\u060C \u0643\u0627\u0631\u062A \u062E\u062F\u0634 \u0628\u0643\u0644\u0627\u0645 \u0645\u062E\u0641\u064A\u060C \u0648\u0648\u0639\u0648\u062F. \u062A\u0628\u0639\u062A \u0627\u0644\u0644\u064A\u0646\u0643 \u0648\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0644\u0645\u0633\u062A\u0644\u0645\u060C \u0648\u064A\u0642\u0639\u062F \u064A\u0641\u062A\u062D \u0641\u064A\u0647 \u0643\u0644 \u0645\u0627 \u064A\u062D\u0628.</p>
    <div class="actions"><a class="btn" href="/new">\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u062A\u0643 \u062F\u0644\u0648\u0642\u062A\u064A</a><a class="btn ghost" href="/demo">\u0634\u0648\u0641 \u0627\u0644\u0642\u0648\u0627\u0644\u0628</a></div>
    <p class="note">\u0645\u062C\u0627\u0646\u064A \u062A\u062C\u0631\u0628 \u0648\u062A\u0634\u0648\u0641 \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \xB7 \u0627\u0644\u0628\u0627\u0642\u0627\u062A \u0645\u0646 200 \u062C \xB7 \u0627\u0644\u062F\u0641\u0639 \u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634 \u0623\u0648 \u0627\u0646\u0633\u062A\u0627\u0628\u0627\u064A</p>
  </div>
  <div>${heroArt()}</div>
</div></section>

<section class="tight"><div class="wrap">
  <h2 class="center">\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u062C\u0648\u0647 \u0627\u0644\u0647\u062F\u064A\u0629\u061F</h2>
  <p class="center" style="color:var(--ink-soft);max-width:56ch;margin:0 auto 26px">\u0643\u0644 \u062D\u0627\u062C\u0629 \u062A\u062D\u062A \u062F\u064A \u0641\u064A \u0635\u0641\u062D\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u0628\u062A\u0641\u062A\u062D \u0628\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F\u060C \u0648\u0645\u0635\u0645\u0645\u0629 \u0644\u0644\u0645\u0648\u0628\u0627\u064A\u0644 \u0642\u0628\u0644 \u0623\u064A \u062D\u0627\u062C\u0629.</p>
  <div class="cards g3">${feats}</div>
</div></section>

<section><div class="wrap">
  <h2 class="center">\u062A\u0639\u0645\u0644\u0647\u0627 \u0641\u064A 3 \u062E\u0637\u0648\u0627\u062A</h2>
  <div class="steps" style="max-width:720px;margin:22px auto 0">
    <div class="step"><span class="n">1</span><div><b>\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0642\u0627\u0644\u0628 \u0648\u0627\u0643\u062A\u0628</b><span>\u0627\u0633\u0645\u0643 \u0648\u0627\u0633\u0645 \u0627\u0644\u0644\u064A \u0628\u062A\u062D\u0628\u0647\u060C \u0627\u0644\u0631\u0633\u0627\u0644\u0629\u060C \u0627\u0644\u0635\u0648\u0631\u060C \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0628\u062F\u0627\u064A\u0629\u060C \u0648\u0627\u0644\u0623\u063A\u0646\u064A\u0629.</span></div></div>
    <div class="step"><span class="n">2</span><div><b>\u062D\u062F\u062F \u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0644\u0647\u062F\u064A\u0629</b><span>\u0627\u0644\u0647\u062F\u064A\u0629 \u0645\u0634 \u0647\u062A\u0641\u062A\u062D \u063A\u064A\u0631 \u0628\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F\u060C \u062D\u062A\u0649 \u0644\u0648 \u0627\u0644\u0644\u064A\u0646\u0643 \u0627\u062A\u0634\u0627\u0641.</span></div></div>
    <div class="step"><span class="n">3</span><div><b>\u0627\u0628\u0639\u062A \u0627\u0644\u0644\u064A\u0646\u0643 \u0648\u0627\u0644\u0643\u0648\u062F</b><span>\u0632\u0631\u0627\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u062C\u0627\u0647\u0632\u060C \u0648\u0643\u0648\u062F QR \u0644\u0648 \u0639\u0627\u064A\u0632 \u062A\u0637\u0628\u0639\u0647\u0627 \u0623\u0648 \u062A\u062D\u0637\u0647\u0627 \u0641\u064A \u0643\u0627\u0631\u062A.</span></div></div>
  </div>
</div></section>

<section id="packages"><div class="wrap">
  <h2 class="center">\u0627\u0644\u0628\u0627\u0642\u0627\u062A</h2>
  <p class="center" style="color:var(--ink-soft);margin:0 auto 26px">\u062A\u0642\u062F\u0631 \u062A\u0639\u0645\u0644 \u0647\u062F\u064A\u062A\u0643 \u0628\u0646\u0641\u0633\u0643 \u0645\u062C\u0627\u0646\u064B\u0627 \u0645\u0646 \u0627\u0644\u0645\u0648\u0642\u0639\u060C \u0648\u0627\u0644\u0628\u0627\u0642\u0627\u062A \u062F\u064A \u0644\u0648 \u0639\u0627\u064A\u0632\u0646\u0627 \u0646\u062C\u0647\u0632\u0647\u0627 \u0644\u0643 \u0628\u0627\u0644\u0643\u0627\u0645\u0644.</p>
  <div class="cards g3">${pkgs}</div>
</div></section>

<section class="tight"><div class="wrap">
  <h2 class="center">\u0645\u0646 \u0627\u0644\u0642\u0648\u0627\u0644\u0628</h2>
  <div class="gallery" style="margin-top:22px">${tplStrip}</div>
  <p class="center" style="margin-top:20px"><a class="btn ghost" href="/demo">\u0634\u0648\u0641 \u0643\u0644 \u0627\u0644\u0642\u0648\u0627\u0644\u0628 \u0648\u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0627\u062A</a></p>
</div></section>

<section class="faq"><div class="wrap" style="max-width:760px">
  <h2 class="center">\u0623\u0633\u0626\u0644\u0629 \u0628\u062A\u062A\u0643\u0631\u0631</h2>
  <details><summary>\u0627\u0644\u0647\u062F\u064A\u0629 \u0628\u062A\u0641\u0636\u0644 \u0645\u0648\u062C\u0648\u062F\u0629\u061F</summary><p>\u0623\u064A\u0648\u0647\u060C \u0627\u0644\u0644\u064A\u0646\u0643 \u0628\u064A\u0641\u0636\u0644 \u0634\u063A\u0627\u0644 \u0648\u0645\u062D\u0641\u0648\u0638\u060C \u0648\u062A\u0642\u062F\u0631 \u062A\u0628\u0639\u062A\u0647 \u062A\u0627\u0646\u064A \u0641\u064A \u0623\u064A \u0648\u0642\u062A. \u0627\u0644\u0635\u0648\u0631 \u0628\u062A\u062A\u0636\u063A\u0637 \u062A\u0644\u0642\u0627\u0626\u064A \u0639\u0634\u0627\u0646 \u062A\u0641\u062A\u062D \u0628\u0633\u0631\u0639\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644.</p></details>
  <details><summary>\u0644\u0648 \u0627\u0644\u0645\u0633\u062A\u0644\u0645 \u0646\u0633\u064A \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F\u061F</summary><p>\u062A\u0642\u062F\u0631 \u062A\u0639\u0645\u0644 \u0647\u062F\u064A\u0629 \u062C\u062F\u064A\u062F\u0629 \u0628\u0628\u0627\u0633\u0648\u0631\u062F \u062C\u062F\u064A\u062F\u060C \u0623\u0648 \u062A\u0637\u0644\u0628 \u0645\u0646\u0646\u0627 \u0646\u0633\u0627\u0639\u062F\u0643. \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0645\u0634 \u0628\u064A\u062A\u062E\u0632\u0646 \u0646\u0635 \u0635\u0631\u064A\u062D\u060C \u0628\u064A\u062A\u062E\u0632\u0646 \u0645\u0634\u0641\u0651\u0631.</p></details>
  <details><summary>\u0623\u0642\u062F\u0631 \u0623\u062F\u0641\u0639 \u0625\u0632\u0627\u064A\u061F</summary><p>\u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634 \u0623\u0648 \u0627\u0646\u0633\u062A\u0627\u0628\u0627\u064A \u0639\u0644\u0649 \u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0645\u0648\u062C\u0648\u062F \u062A\u062D\u062A\u060C \u0648\u0627\u0644\u0637\u0644\u0628 \u0628\u064A\u062A\u0623\u0643\u062F \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.</p></details>
  <details><summary>\u0627\u0644\u0635\u0648\u0631 \u0648\u0627\u0644\u0623\u063A\u0627\u0646\u064A\u061F</summary><p>\u062A\u0631\u0641\u0639 \u0635\u0648\u0631 \u0645\u0646 \u0645\u0648\u0628\u0627\u064A\u0644\u0643 (\u0628\u062A\u062A\u0636\u063A\u0637 \u062A\u0644\u0642\u0627\u0626\u064A)\u060C \u0648\u0627\u0644\u0623\u063A\u0646\u064A\u0629 \u0644\u064A\u0646\u0643 \u064A\u0648\u062A\u064A\u0648\u0628 \u0623\u0648 \u0645\u0644\u0641 \u0635\u0648\u062A\u064A \u0635\u063A\u064A\u0631.</p></details>
</div></section>

<section class="tight"><div class="wrap center">
  <h2>\u062C\u0627\u0647\u0632 \u062A\u0639\u0645\u0644 \u0647\u062F\u064A\u0629 \u062A\u0641\u0636\u0644 \u0645\u0639\u0627\u0647\u061F</h2>
  <p style="color:var(--ink-soft)">\u062F\u0642\u064A\u0642\u062A\u064A\u0646 \u0648\u062A\u0643\u0648\u0646 \u062C\u0627\u0647\u0632\u0629.</p>
  <a class="btn" href="/new">\u0627\u0628\u062F\u0623 \u0627\u0644\u0647\u062F\u064A\u0629</a>
</div></section>`
  });
}
function heroArt() {
  return `<div style="position:relative;background:linear-gradient(150deg,#3a1c30,#7a2447 60%,#d6336c);border-radius:28px;padding:26px;box-shadow:0 30px 60px -34px rgba(58,28,48,.9);overflow:hidden">
    <div style="position:absolute;inset:0;background-image:radial-gradient(circle at 80% 15%,rgba(255,255,255,.35) 0 2px,transparent 3px),radial-gradient(circle at 30% 70%,rgba(255,255,255,.25) 0 2px,transparent 3px)"></div>
    <div style="background:#fff9f5;border-radius:18px;padding:18px 18px 22px;position:relative;box-shadow:0 18px 30px -20px rgba(0,0,0,.5)">
      <div style="font-size:13px;color:#8a6b78;letter-spacing:.5px">\u0625\u0644\u0649 \u0646\u0648\u0631</div>
      <div style="font-family:Amiri,serif;font-size:20px;line-height:1.9;color:#3a1c30;margin-top:6px">\u0643\u0644 \u0633\u0646\u0629 \u0648\u0623\u0646\u062A\u0650 \u0623\u0642\u0631\u0628\u060C \u0648\u0643\u0644 \u064A\u0648\u0645 \u0628\u0634\u0643\u0631 \u0631\u0628\u0646\u0627 \u0625\u0646\u0643 \u0641\u064A \u062D\u064A\u0627\u062A\u064A \u2764\uFE0F</div>
      <div style="display:flex;gap:8px;margin-top:14px">
        <span style="height:54px;flex:1;border-radius:8px;background:linear-gradient(135deg,#ff8fb1,#ff5c8a)"></span>
        <span style="height:54px;flex:1;border-radius:8px;background:linear-gradient(135deg,#ffd1dc,#f0c26b)"></span>
        <span style="height:54px;flex:1;border-radius:8px;background:linear-gradient(135deg,#8f1d3d,#ff5c8a)"></span>
      </div>
      <div style="margin-top:14px;display:flex;align-items:center;gap:8px;font-size:13px;color:#8a6b78">\u23F3 5 \u0633\u0646\u064A\u0646 \xB7 4 \u0634\u0647\u0648\u0631 \xB7 12 \u064A\u0648\u0645</div>
    </div>
    <div style="position:absolute;top:14px;inset-inline-end:14px;width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,#e0b75a,#c9a227);display:grid;place-items:center;font-size:22px;box-shadow:0 10px 20px -10px rgba(0,0,0,.6)">\u2764</div>
  </div>`;
}
function tplCard(t) {
  return `<a class="tpl" href="/demo/${t.key}">
    <div class="art" style="background:linear-gradient(150deg,${t.vars.bg},${t.vars.bg2} 60%,${t.vars.accent})">
      <div class="dots"></div><div class="em">${t.emoji}</div>
    </div>
    <div class="meta"><h3>${esc(t.name)}</h3><p>${esc(t.mood)} \xB7 ${esc(t.desc.split("\u060C")[0])}</p>
    <span class="btn sm ghost">\u0634\u0648\u0641 \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629</span></div></a>`;
}
function demoPage() {
  return layout({
    title: `\u0627\u0644\u0642\u0648\u0627\u0644\u0628 \xB7 ${SITE.brand}`,
    desc: "\u0642\u0648\u0627\u0644\u0628 \u0647\u062F\u0627\u064A\u0627 \u0631\u0642\u0645\u064A\u0629 \u062C\u0627\u0647\u0632\u0629: \u062D\u0628\u060C \u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F\u060C \u0639\u064A\u062F \u0627\u0644\u0623\u0645\u060C \u0631\u0645\u0636\u0627\u0646 \u0648\u0627\u0644\u0639\u064A\u062F\u060C \u062E\u0637\u0648\u0628\u0629\u060C \u0631\u0623\u0633 \u0627\u0644\u0633\u0646\u0629. \u0643\u0644 \u0642\u0627\u0644\u0628 \u0628\u0645\u0639\u0627\u064A\u0646\u0629 \u0643\u0627\u0645\u0644\u0629.",
    body: `<section class="tight"><div class="wrap">
      <h1 class="center">\u0645\u0639\u0631\u0636 \u0627\u0644\u0642\u0648\u0627\u0644\u0628</h1>
      <p class="center" style="color:var(--ink-soft);max-width:56ch;margin:0 auto 8px">\u0643\u0644 \u0642\u0627\u0644\u0628 \u0628\u064A\u0641\u062A\u062D \u0645\u0639\u0627\u064A\u0646\u0629 \u0643\u0627\u0645\u0644\u0629 \u0632\u064A \u0645\u0627 \u0627\u0644\u0645\u0633\u062A\u0644\u0645 \u0647\u064A\u0634\u0648\u0641\u0647\u0627 \u0628\u0627\u0644\u0638\u0628\u0637\u060C \u0645\u0646 \u063A\u064A\u0631 \u0628\u0627\u0633\u0648\u0631\u062F.</p>
      <div class="gallery" style="margin-top:26px">${THEMES.map(tplCard).join("")}</div>
      <p class="center" style="margin-top:26px"><a class="btn" href="/new">\u0627\u062E\u062A\u0627\u0631 \u0642\u0627\u0644\u0628 \u0648\u0627\u0628\u062F\u0623</a></p>
    </div></section>`
  });
}
function builderPage() {
  const picks = THEMES.map((t, i) => `<label class="pick">
      <input type="radio" name="template" value="${t.key}"${i === 0 ? " checked" : ""}>
      <span class="sw" style="background:linear-gradient(150deg,${t.vars.bg},${t.vars.accent})">${t.emoji}</span>
      <b>${esc(t.name)}</b><small>${esc(t.mood)}</small></label>`).join("");
  return layout({
    title: `\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u062A\u0643 \xB7 ${SITE.brand}`,
    desc: "\u0627\u0635\u0646\u0639 \u0647\u062F\u064A\u0629 \u0631\u0642\u0645\u064A\u0629 \u0641\u064A \u062F\u0642\u0627\u064A\u0642: \u0627\u062E\u062A\u0627\u0631 \u0642\u0627\u0644\u0628\u060C \u0627\u0643\u062A\u0628 \u0627\u0644\u0631\u0633\u0627\u0644\u0629\u060C \u0627\u0631\u0641\u0639 \u0627\u0644\u0635\u0648\u0631\u060C \u062D\u062F\u062F \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0628\u062F\u0627\u064A\u0629\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0628\u0627\u0633\u0648\u0631\u062F.",
    body: `<section class="tight"><div class="wrap" style="max-width:820px">
      <h1>\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u062A\u0643</h1>
      <p style="color:var(--ink-soft)">\u0643\u0644 \u062D\u0627\u062C\u0629 \u062A\u062D\u062A \u0628\u062A\u062A\u062D\u0641\u0638 \u0641\u064A \u0647\u062F\u064A\u062A\u0643 \u0639\u0644\u0649 \u0644\u064A\u0646\u0643 \u062E\u0627\u0635. \u0645\u0634 \u0644\u0627\u0632\u0645 \u062A\u062E\u0644\u0635\u0647\u0627 \u0641\u064A \u0645\u0631\u0629\u060C \u0628\u0633 \u0627\u0644\u0644\u064A\u0646\u0643 \u0628\u064A\u062A\u0639\u0645\u0644 \u0644\u0645\u0627 \u062A\u062F\u0648\u0633 \xAB\u062C\u0647\u0651\u0632 \u0627\u0644\u0647\u062F\u064A\u0629\xBB.</p>
      <form id="gift" class="card" style="margin-top:16px" novalidate>
        <h3>1) \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0642\u0627\u0644\u0628</h3>
        <div class="picker" id="picker">${picks}</div>

        <h3 style="margin-top:26px">2) \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0648\u0627\u0644\u0631\u0633\u0627\u0644\u0629</h3>
        <div class="row two">
          <div class="field"><label for="g-from">\u0645\u0646 (\u0627\u0633\u0645\u0643)</label><input id="g-from" maxlength="40" placeholder="\u0645\u062B\u0627\u0644: \u0645\u062D\u0645\u0648\u062F"></div>
          <div class="field"><label for="g-to">\u0625\u0644\u0649 (\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u0644\u0645)</label><input id="g-to" maxlength="40" required placeholder="\u0645\u062B\u0627\u0644: \u0646\u0648\u0631"></div>
        </div>
        <div class="field"><label for="g-message">\u0627\u0644\u0631\u0633\u0627\u0644\u0629</label><textarea id="g-message" maxlength="1200" required placeholder="\u0627\u0643\u062A\u0628 \u0627\u0644\u0644\u064A \u0641\u064A \u0642\u0644\u0628\u0643..."></textarea><span class="hint">\u062A\u0638\u0647\u0631 \u062C\u0648\u0647 \u0627\u0644\u0638\u0631\u0641 \u0623\u0648\u0644 \u0645\u0627 \u0627\u0644\u0645\u0633\u062A\u0644\u0645 \u064A\u0641\u062A\u062D\u0647.</span></div>

        <h3 style="margin-top:20px">3) \u0627\u0644\u0635\u0648\u0631</h3>
        <div class="field"><label for="g-photos">\u0635\u0648\u0631 \u0627\u0644\u0623\u0644\u0628\u0648\u0645</label>
          <input id="g-photos" type="file" accept="image/*" multiple>
          <span class="hint">\u0644\u062D\u062F 10 \u0635\u0648\u0631. \u0628\u062A\u062A\u0636\u063A\u0637 \u062A\u0644\u0642\u0627\u0626\u064A \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0642\u0628\u0644 \u0627\u0644\u0631\u0641\u0639 \u0639\u0634\u0627\u0646 \u0627\u0644\u0647\u062F\u064A\u0629 \u062A\u0641\u062A\u062D \u0628\u0633\u0631\u0639\u0629.</span>
          <div class="thumbs" id="thumbs"></div>
        </div>

        <h3 style="margin-top:20px">4) \u0627\u0644\u0639\u062F\u0651\u0627\u062F \u0648\u0627\u0644\u0645\u0641\u0627\u062C\u0623\u0629 \u0648\u0627\u0644\u0648\u0639\u0648\u062F</h3>
        <div class="row two">
          <div class="field"><label for="g-start">\u062A\u0627\u0631\u064A\u062E \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u062D\u0643\u0627\u064A\u0629</label><input id="g-start" type="date" required></div>
          <div class="field"><label for="g-surprise">\u0643\u0644\u0627\u0645 \u0643\u0627\u0631\u062A \u0627\u0644\u062E\u062F\u0634</label><input id="g-surprise" maxlength="160" placeholder="\u0627\u0644\u0643\u0644\u0627\u0645 \u0627\u0644\u0645\u062E\u0641\u064A \u0627\u0644\u0644\u064A \u0647\u064A\u0637\u0644\u0639 \u0628\u0639\u062F \u0627\u0644\u062E\u062F\u0634"></div>
        </div>
        <div class="field"><label>\u0643\u0631\u0648\u062A \u0627\u0644\u0648\u0639\u0648\u062F (\u0643\u0644 \u0648\u0627\u062D\u062F \u0641\u064A \u0633\u0637\u0631)</label><textarea id="g-promises" maxlength="600" placeholder="\u0623\u0648\u0639\u062F\u0643 \u0623\u0643\u0648\u0646 \u0633\u0646\u062F\u0643&#10;\u0623\u0648\u0639\u062F\u0643 \u0623\u0636\u062D\u0651\u0643\u0643 \u0643\u0644 \u064A\u0648\u0645"></textarea></div>

        <h3 style="margin-top:20px">5) \u0627\u0644\u0623\u063A\u0646\u064A\u0629</h3>
        <div class="field"><label for="g-song">\u0644\u064A\u0646\u0643 \u064A\u0648\u062A\u064A\u0648\u0628 \u0623\u0648 \u0645\u0644\u0641 \u0635\u0648\u062A\u064A</label><input id="g-song" placeholder="https://youtu.be/... \u0623\u0648 https://.../song.mp3"><span class="hint">\u0633\u064A\u0628\u0647 \u0641\u0627\u0636\u064A \u0644\u0648 \u0645\u0634 \u0639\u0627\u064A\u0632 \u0623\u063A\u0646\u064A\u0629.</span></div>

        <h3 style="margin-top:20px">6) \u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u0647\u062F\u064A\u0629</h3>
        <div class="row two">
          <div class="field"><label for="g-pass">\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F</label><input id="g-pass" type="password" minlength="4" required placeholder="4 \u062D\u0631\u0648\u0641 \u0623\u0648 \u0623\u0631\u0642\u0627\u0645 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644"><span class="hint">\u0642\u0648\u0644 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0644\u0645\u0633\u062A\u0644\u0645 \u0645\u0639 \u0627\u0644\u0644\u064A\u0646\u0643.</span></div>
          <div class="field"><label for="g-pass2">\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F</label><input id="g-pass2" type="password" minlength="4" required></div>
        </div>

        <div class="alert err hidden" id="g-err"></div>
        <button class="btn block" type="submit" id="g-submit">\u062C\u0647\u0651\u0632 \u0627\u0644\u0647\u062F\u064A\u0629</button>
      </form>

      <div class="card hidden" id="result" style="margin-top:18px;text-align:center">
        <h3>\u0647\u062F\u064A\u062A\u0643 \u062C\u0627\u0647\u0632\u0629 \u{1F389}</h3>
        <p style="color:var(--ink-soft)">\u0627\u0628\u0639\u062A \u0627\u0644\u0644\u064A\u0646\u0643 \u062F\u0647 \u0644\u0644\u0645\u0633\u062A\u0644\u0645 \u0645\u0639 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u0644\u064A \u0627\u062E\u062A\u0631\u062A\u0647.</p>
        <p style="font-weight:700;word-break:break-all" id="r-link"></p>
        <div id="r-qr" style="display:flex;justify-content:center;margin:10px 0"></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
          <a class="btn gold" id="r-wa" target="_blank" rel="noopener">\u0627\u0628\u0639\u062A \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628</a>
          <button class="btn ghost" type="button" id="r-copy">\u0627\u0646\u0633\u062E \u0627\u0644\u0644\u064A\u0646\u0643</button>
          <a class="btn ghost" id="r-open" target="_blank" rel="noopener">\u0627\u0641\u062A\u062D \u0627\u0644\u0647\u062F\u064A\u0629</a>
        </div>
      </div>
    </div></section><script>${builderScript()}<\/script>`
  });
}
function builderScript() {
  return `
const photos=[];
const MAXP=10;
const thumbs=document.getElementById('thumbs');
const errBox=document.getElementById('g-err');
function showErr(m){errBox.textContent=m;errBox.classList.remove('hidden');}
function hideErr(){errBox.classList.add('hidden');}
function compress(file){
  return new Promise((res,rej)=>{
    const img=new Image();const url=URL.createObjectURL(file);
    img.onload=()=>{
      const max=1400;let w=img.width,h=img.height;
      if(Math.max(w,h)>max){const r=max/Math.max(w,h);w=Math.round(w*r);h=Math.round(h*r);}
      const c=document.createElement('canvas');c.width=w;c.height=h;
      c.getContext('2d').drawImage(img,0,0,w,h);
      URL.revokeObjectURL(url);
      res(c.toDataURL('image/jpeg',0.72));
    };
    img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('bad image'));};
    img.src=url;
  });
}
document.getElementById('g-photos').addEventListener('change',async(e)=>{
  hideErr();
  for(const f of [...e.target.files]){
    if(photos.length>=MAXP){showErr('\u0623\u0642\u0635\u0649 \u0639\u062F\u062F \u0635\u0648\u0631 '+MAXP+'.');break;}
    if(!/^image\\//.test(f.type))continue;
    try{photos.push(await compress(f));}catch(_){showErr('\u0641\u064A \u0635\u0648\u0631\u0629 \u0645\u0634 \u0639\u0627\u0631\u0641 \u0623\u0642\u0631\u0627\u0647\u0627\u060C \u062C\u0631\u0628 \u0635\u0648\u0631\u0629 \u062A\u0627\u0646\u064A\u0629.');}
  }
  e.target.value='';
  render();
});
function render(){
  thumbs.innerHTML=photos.map((p,i)=>'<div class="thumb"><img src="'+p+'" alt=""><button type="button" data-i="'+i+'">\u2715</button></div>').join('');
  thumbs.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{photos.splice(+b.dataset.i,1);render();}));
}
document.getElementById('gift').addEventListener('submit',async(e)=>{
  e.preventDefault();hideErr();
  const g=(id)=>document.getElementById(id).value.trim();
  const pass=g('g-pass'),pass2=g('g-pass2');
  if(!g('g-to'))return showErr('\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u0644\u0645.');
  if(g('g-message').length<4)return showErr('\u0627\u0643\u062A\u0628 \u0631\u0633\u0627\u0644\u0629 \u0623\u0637\u0648\u0644 \u0634\u0648\u064A\u0629.');
  if(!g('g-start'))return showErr('\u0627\u062E\u062A\u0627\u0631 \u062A\u0627\u0631\u064A\u062E \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u062D\u0643\u0627\u064A\u0629.');
  if(pass.length<4)return showErr('\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0627\u0632\u0645 4 \u062D\u0631\u0648\u0641 \u0623\u0648 \u0623\u0631\u0642\u0627\u0645 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.');
  if(pass!==pass2)return showErr('\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0648\u0627\u0644\u062A\u0623\u0643\u064A\u062F \u0645\u0634 \u0632\u064A \u0628\u0639\u0636.');
  const btn=document.getElementById('g-submit');btn.disabled=true;btn.textContent='\u0628\u0646\u062C\u0647\u0632...';
  const payload={
    template:document.querySelector('input[name=template]:checked').value,
    fromName:g('g-from'),toName:g('g-to'),message:g('g-message'),
    start:g('g-start'),surprise:g('g-surprise'),song:g('g-song'),
    promises:g('g-promises').split('\\n').map(s=>s.trim()).filter(Boolean).slice(0,8),
    photos,password:pass
  };
  try{
    const r=await fetch('/api/gift',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});
    const raw=await r.text();
    let j=null; try{j=JSON.parse(raw);}catch(_){j=null;}
    if(!r.ok||!j)throw new Error((j&&j.error)||'\u0627\u0644\u0633\u064A\u0631\u0641\u0631 \u0645\u0634 \u0631\u0627\u0636\u064A \u064A\u0639\u0645\u0644 \u0627\u0644\u0647\u062F\u064A\u0629 \u062F\u0644\u0648\u0642\u062A\u064A. \u0627\u0633\u062A\u0646\u0649 \u062B\u0627\u0646\u064A\u0629 \u0648\u062C\u0631\u0628 \u062A\u0627\u0646\u064A \u2014 \u0644\u0648 \u0641\u0636\u0644\u062A \u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0643\u0644\u0651\u0645\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.');
    document.getElementById('gift').classList.add('hidden');
    const box=document.getElementById('result');box.classList.remove('hidden');
    document.getElementById('r-link').textContent='\u0628\u062A\u062C\u0647\u0632...';
    document.getElementById('r-open').href=j.url;
    for(let k=0;k<40;k++){
      try{const q=await fetch('/api/gift/'+j.slug+'/ready',{cache:'no-store'});const o=await q.json();if(o.ready)break;}catch(_){}
      await new Promise(r=>setTimeout(r,1000));
    }
    document.getElementById('r-link').textContent=j.url;
    document.getElementById('r-qr').innerHTML=j.qr||'';
    const msg='\u0647\u062F\u064A\u062A\u0643 \u062C\u0627\u0647\u0632\u0629 \u2709\\n'+j.url+'\\n\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F: '+(pass);
    document.getElementById('r-wa').href='https://wa.me/?text='+encodeURIComponent(msg);
    document.getElementById('r-copy').addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText(j.url);document.getElementById('r-copy').textContent='\u0627\u062A\u0646\u0633\u062E \u2713';}catch(_){}
    });
    box.scrollIntoView({behavior:'smooth',block:'center'});
  }catch(err){
    showErr(err.message||'\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629\u060C \u062C\u0631\u0628 \u062A\u0627\u0646\u064A.');
    btn.disabled=false;btn.textContent='\u062C\u0647\u0651\u0632 \u0627\u0644\u0647\u062F\u064A\u0629';
  }
});`;
}

// src/gift.js
init_data();
var varsCss = (t) => `--bg:${t.vars.bg};--bg2:${t.vars.bg2};--card:${t.vars.card};--ink:${t.vars.ink};--muted:${t.vars.muted};--accent:${t.vars.accent};--accent2:${t.vars.accent2};--gold:${t.vars.gold};--env:${t.vars.env};--flap:${t.vars.flap};--display:${t.display};`;
var GIFT_CSS = `
body.gift-page{margin:0;background:var(--bg);color:var(--ink);font-family:Cairo,system-ui,sans-serif}
.gift-page .wrap{width:min(760px,100% - 28px);margin-inline:auto}
.gift-page .hero{padding:38px 0 8px;text-align:center}
.gift-page .hero .to{font-family:var(--display),Cairo,serif;font-size:clamp(26px,7vw,40px);margin:0}
.gift-page .hero .from{color:var(--muted);font-size:15px;margin:6px 0 0}
.gift-page .hero .kicker{letter-spacing:2px;font-size:12px;color:var(--muted);text-transform:uppercase}
.gift-page section{padding:26px 0}
.gift-page h2{font-family:var(--display),Cairo,serif;font-weight:400;font-size:clamp(20px,5vw,26px);margin:0 0 14px;text-align:center;color:var(--ink)}
.gift-page h2 span{color:var(--accent)}
.env-stage{display:grid;place-items:center;padding:10px 0 4px;perspective:1200px}
.env{position:relative;width:min(400px,88vw);aspect-ratio:3/2;cursor:pointer;transition:transform .8s ease,opacity .8s}
.env-front{position:absolute;inset:0;border-radius:16px;background:linear-gradient(160deg,var(--env),var(--flap));box-shadow:0 26px 50px -26px rgba(0,0,0,.85),inset 0 0 0 1px rgba(255,255,255,.12)}
.env-front::after{content:'';position:absolute;inset:0;border-radius:16px;background:linear-gradient(200deg,rgba(255,255,255,.14),transparent 45%)}
.flap{position:absolute;left:0;right:0;top:0;height:60%;background:linear-gradient(180deg,var(--flap),var(--env));clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top center;transition:transform .9s cubic-bezier(.3,.8,.2,1);z-index:3;border-radius:16px 16px 0 0;box-shadow:0 8px 18px -12px rgba(0,0,0,.7)}
.seal{position:absolute;top:44%;left:50%;transform:translate(-50%,-50%);z-index:5;width:70px;height:70px;border-radius:50%;border:0;cursor:pointer;
  background:radial-gradient(circle at 35% 30%,#ffe6a8,var(--gold) 55%,#8d6f14);color:#3a2600;font-size:26px;display:grid;place-items:center;
  box-shadow:0 14px 24px -12px rgba(0,0,0,.85),inset 0 0 0 3px rgba(255,255,255,.28);transition:opacity .4s,transform .4s}
.seal:active{transform:translate(-50%,-50%) scale(.96)}
.env.open .flap{transform:rotateX(180deg);z-index:1}
.env.open .seal{opacity:0;pointer-events:none;transform:translate(-50%,-50%) scale(.7)}
.env.open{transform:scale(.94)}
.env-hint{color:var(--muted);font-size:13.5px;text-align:center;margin:14px 0 0}
.msg-card{background:#fffaf3;color:#2b1622;border-radius:18px;padding:22px;box-shadow:0 30px 60px -34px rgba(0,0,0,.9);
  max-height:0;opacity:0;overflow:hidden;transition:max-height .8s ease,opacity .6s ease,margin .6s;margin-top:0}
.msg-card.show{max-height:900px;opacity:1;margin-top:22px}
.msg-card .from-line{font-size:13px;color:#8a6b78;margin-bottom:8px}
.msg-card .body{font-family:Amiri,serif;font-size:19px;line-height:2.1;white-space:pre-wrap}
.film{position:relative;overflow-x:auto;overflow-y:hidden;padding:22px 0;scrollbar-width:thin;-webkit-overflow-scrolling:touch;
  background:#100a0e;border-radius:16px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
.film::before,.film::after{content:'';position:absolute;left:0;right:0;height:12px;background-image:radial-gradient(circle,rgba(255,255,255,.55) 0 3px,transparent 3.5px);background-size:22px 12px;background-repeat:repeat-x;opacity:.55}
.film::before{top:4px}.film::after{bottom:4px}
.film .track{display:flex;gap:12px;padding:6px 16px;min-height:120px}
.film .frame{flex:0 0 auto;width:190px;border-radius:8px;overflow:hidden;background:#000;box-shadow:0 10px 22px -14px #000;position:relative}
.film .frame img{width:100%;height:130px;object-fit:cover}
.film .frame .cap{position:absolute;bottom:0;left:0;right:0;padding:6px 8px;font-size:11px;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.7))}
.counter{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:6px}
@media(min-width:620px){.counter{grid-template-columns:repeat(6,1fr)}}
.counter .cell{background:var(--card);border-radius:14px;padding:12px 6px;text-align:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07)}
.counter .num{font-family:var(--display),Cairo,serif;font-size:clamp(20px,6vw,30px);color:var(--accent);line-height:1.1}
.counter .lab{font-size:11.5px;color:var(--muted);margin-top:4px}
.scratch-wrap{position:relative;border-radius:18px;overflow:hidden;background:var(--card);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.scratch-wrap .prize{position:absolute;inset:0;display:grid;place-items:center;padding:24px;text-align:center;font-family:Amiri,serif;font-size:clamp(17px,4.6vw,22px);color:var(--ink)}
.scratch-wrap canvas{position:relative;display:block;width:100%;height:180px;touch-action:none;cursor:crosshair;transition:opacity .6s}
.scratch-note{text-align:center;color:var(--muted);font-size:13px;margin-top:10px}
.promises{display:grid;gap:12px}
@media(min-width:640px){.promises{grid-template-columns:repeat(3,1fr)}}
.promise{background:var(--card);border-radius:16px;padding:18px 16px;position:relative;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.promise .rib{position:absolute;top:-8px;inset-inline-start:14px;background:var(--gold);color:#3a2600;font-size:11px;font-weight:800;padding:3px 10px;border-radius:999px}
.promise p{margin:8px 0 0;font-size:15px;line-height:1.9}
.player{background:var(--card);border-radius:18px;padding:16px;display:flex;gap:14px;align-items:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.player .disc{width:52px;height:52px;border-radius:50%;flex:0 0 52px;display:grid;place-items:center;font-size:22px;background:conic-gradient(from 0deg,var(--accent),var(--gold),var(--accent));color:#241000;animation:spin 6s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.player .info{flex:1;min-width:0}
.player .info b{display:block;font-size:15px}
.player .info span{font-size:12.5px;color:var(--muted)}
.player .go{background:var(--accent);color:#241000;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer;font-family:inherit}
.player iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:12px;margin-top:12px}
.player audio{width:100%;margin-top:10px}
.sharebar .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;cursor:pointer;font-family:inherit;font-weight:700;background:var(--accent);color:#241000;text-decoration:none}
.sharebar .btn:hover{filter:brightness(1.06)}
.scratch-wrap{min-height:180px}
.sharebar{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;padding:10px 0 30px}
.sharebar .btn{border-radius:999px;padding:12px 18px;font-size:14px}
.qrbox{display:none;justify-content:center;padding:6px 0 24px}
.qrbox.show{display:flex}
.qrbox .inner{background:#fff;padding:12px;border-radius:16px}
.foot{color:var(--muted);text-align:center;font-size:12.5px;padding:10px 0 34px}
.gate{min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 50% 0%,var(--bg2),var(--bg) 60%)}
.gate .box{width:min(420px,100%);background:var(--card);border-radius:24px;padding:28px 24px;box-shadow:0 40px 70px -40px #000,inset 0 0 0 1px rgba(255,255,255,.09);text-align:center}
.gate .lock{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-size:26px;margin:0 auto 14px;background:radial-gradient(circle at 35% 30%,#ffe6a8,var(--gold) 60%,#8d6f14);color:#3a2600}
.gate h1{font-family:var(--display),Cairo,serif;font-weight:400;font-size:26px;margin:0 0 6px}
.gate p{color:var(--muted);font-size:14px;margin:0 0 18px}
.gate input{background:rgba(255,255,255,.06);border:1.5px solid rgba(255,255,255,.18);color:var(--ink);text-align:center;letter-spacing:3px;font-size:18px}
.gate input::placeholder{letter-spacing:0;color:var(--muted)}
.gate button{margin-top:12px;width:100%;background:var(--accent);color:#241000;border:0;border-radius:999px;padding:14px;font-weight:800;font-size:16px;cursor:pointer;font-family:inherit}
.gate .err{background:rgba(255,90,120,.14);color:#ffb3c1;border-radius:12px;padding:10px;font-size:13.5px;margin-bottom:12px}
.gate .brand{font-family:Lalezar,Cairo,sans-serif;font-size:14px;color:var(--muted);margin-top:18px}
`;
function gatePage({ theme, toName, slug, error = "" }) {
  const t = themeByKey(theme);
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>\u0647\u062F\u064A\u0629 \u0645\u0642\u0641\u0648\u0644\u0629 \xB7 ${esc(SITE.brand)}</title>
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Lalezar&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>${GIFT_CSS}</style></head>
<body class="gift-page" style="${varsCss(t)}">
<div class="gate"><form class="box" method="post" action="/g/${esc(slug)}/unlock">
  <div class="lock">\u{1F512}</div>
  <h1>\u0641\u064A \u0647\u062F\u064A\u0629 \u0645\u0633\u062A\u0646\u064A\u0627\u0643</h1>
  <p>${toName ? `\u0627\u0644\u0647\u062F\u064A\u0629 \u062F\u064A \u0627\u062A\u0639\u0645\u0644\u062A \u0645\u062E\u0635\u0648\u0635 \u0644\u0640 <b>${esc(toName)}</b>.<br>` : ""}\u0627\u0643\u062A\u0628 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u0644\u064A \u0648\u0635\u0644\u0643 \u0639\u0634\u0627\u0646 \u062A\u0641\u062A\u062D\u0647\u0627.</p>
  ${error ? `<div class="err">${esc(error)}</div>` : ""}
  <input type="password" name="password" placeholder="\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F" autocomplete="current-password" required autofocus>
  <button type="submit">\u0627\u0641\u062A\u062D \u0627\u0644\u0647\u062F\u064A\u0629</button>
  <div class="brand">\u2709 ${esc(SITE.brand)}</div>
</form></div></body></html>`;
}
function giftPage({ gift, url, qr = "", demo = false }) {
  const t = themeByKey(gift.template);
  const photos = (gift.photos || []).map((p) => `<div class="frame"><img src="${p}" alt="" loading="lazy"></div>`).join("");
  const promises = (gift.promises && gift.promises.length ? gift.promises : t.promises).map((p, i) => `<div class="promise"><span class="rib">\u0648\u0639\u062F ${i + 1}</span><p>${esc(p)}</p></div>`).join("");
  const surprise = gift.surprise || t.surprise;
  const song = gift.song || { type: "none", value: "" };
  const player = songPlayer(song, t);
  const shareBar = demo ? `<div class="sharebar"><a class="btn" href="/new?template=${t.key}">\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u0629 \u0632\u064A \u062F\u064A</a></div>` : `<div class="sharebar">
        <a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("\u0647\u062F\u064A\u062A\u0643 \u062C\u0627\u0647\u0632\u0629 \u2709\n" + url + "\n\u0627\u0641\u062A\u062D\u0647\u0627 \u0628\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u0644\u064A \u0628\u0639\u062A\u0651\u0647\u0648\u0644\u0643")}">\u0634\u0627\u0631\u0643 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628</a>
        <button class="btn ghost" type="button" id="qr-toggle" style="background:rgba(255,255,255,.08);color:var(--ink);border:0">\u0643\u0648\u062F QR</button>
        <button class="btn ghost" type="button" id="copy-link" style="background:rgba(255,255,255,.08);color:var(--ink);border:0">\u0627\u0646\u0633\u062E \u0627\u0644\u0644\u064A\u0646\u0643</button>
      </div>
      <div class="qrbox" id="qrbox"><div class="inner">${qr}</div></div>`;
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>\u0647\u062F\u064A\u0629 \u0644\u0640 ${esc(gift.toName || "")} \xB7 ${esc(SITE.brand)}</title>
<meta name="robots" content="noindex">
<meta property="og:title" content="\u0647\u062F\u064A\u0629 \u0644\u0640 ${esc(gift.toName || "")}"><meta property="og:description" content="\u0641\u064A \u0647\u062F\u064A\u0629 \u0631\u0642\u0645\u064A\u0629 \u0645\u0633\u062A\u0646\u064A\u0627\u0643 \u0639\u0644\u0649 ${esc(SITE.brand)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Lalezar&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>${GIFT_CSS}</style></head>
<body class="gift-page" style="${varsCss(t)}">
<div class="wrap">
  <div class="hero">
    <div class="kicker">${esc(t.name)}</div>
    <p class="to">\u0625\u0644\u0649 ${esc(gift.toName || "\u0627\u0644\u063A\u0627\u0644\u064A")}</p>
    <p class="from">\u0645\u0646 ${esc(gift.fromName || "\u062D\u062F \u0628\u064A\u062D\u0628\u0643")}</p>
  </div>

  <div class="env-stage">
    <div class="env" id="env" role="button" tabindex="0" aria-label="\u0627\u0641\u062A\u062D \u0627\u0644\u0638\u0631\u0641">
      <div class="env-front"></div>
      <div class="flap"></div>
      <button class="seal" id="seal" type="button" aria-label="\u0627\u0641\u062A\u062D">${esc(t.seal)}</button>
    </div>
  </div>
  <p class="env-hint" id="env-hint">\u062F\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u062E\u062A\u0645 \u062A\u0641\u062A\u062D \u0627\u0644\u0631\u0633\u0627\u0644\u0629</p>

  <div class="msg-card" id="msg">
    <div class="from-line">\u0631\u0633\u0627\u0644\u0629 \u0645\u0646 ${esc(gift.fromName || "\u062D\u062F \u0628\u064A\u062D\u0628\u0643")}</div>
    <div class="body">${esc(gift.message || "")}</div>
  </div>

  ${photos ? `<section><h2>\u0623\u0644\u0628\u0648\u0645 <span>\u0627\u0644\u0635\u0648\u0631</span></h2><div class="film"><div class="track">${photos}</div></div></section>` : ""}

  <section>
    <h2>\u0639\u062F\u0651\u0627\u062F <span>\u0627\u0644\u0630\u0643\u0631\u064A\u0627\u062A</span></h2>
    <div class="counter" id="counter">
      <div class="cell"><div class="num" data-k="y">0</div><div class="lab">\u0633\u0646\u0629</div></div>
      <div class="cell"><div class="num" data-k="m">0</div><div class="lab">\u0634\u0647\u0631</div></div>
      <div class="cell"><div class="num" data-k="d">0</div><div class="lab">\u064A\u0648\u0645</div></div>
      <div class="cell"><div class="num" data-k="h">0</div><div class="lab">\u0633\u0627\u0639\u0629</div></div>
      <div class="cell"><div class="num" data-k="i">0</div><div class="lab">\u062F\u0642\u064A\u0642\u0629</div></div>
      <div class="cell"><div class="num" data-k="s">0</div><div class="lab">\u062B\u0627\u0646\u064A\u0629</div></div>
    </div>
  </section>

  <section>
    <h2>\u0643\u0627\u0631\u062A <span>\u0627\u0644\u062E\u062F\u0634</span></h2>
    <div class="scratch-wrap" id="scratch-wrap">
      <div class="prize">${esc(surprise)}</div>
      <canvas id="scratch" width="600" height="180"></canvas>
    </div>
    <p class="scratch-note">\u0627\u062E\u062F\u0634 \u0628\u0625\u0635\u0628\u0639\u0643 \u0639\u0644\u0649 \u0627\u0644\u0643\u0627\u0631\u062A \u{1F446}</p>
  </section>

  ${promises ? `<section><h2>\u0643\u0631\u0648\u062A <span>\u0648\u0639\u0648\u062F</span></h2><div class="promises">${promises}</div></section>` : ""}

  ${player ? `<section><h2>\u0623\u063A\u0646\u064A\u0629 <span>\u0627\u0644\u0647\u062F\u064A\u0629</span></h2>${player}</section>` : ""}

  ${shareBar}
  <div class="foot">\u0627\u062A\u0639\u0645\u0644\u062A \u0628\u0640 \u2709 ${esc(SITE.brand)} \xB7 ${esc(SITE.tagline)}</div>
</div>
<script>${giftScript(gift)}<\/script>
</body></html>`;
}
function songPlayer(song, t) {
  if (!song || song.type === "none" || !song.value) return "";
  if (song.type === "youtube") {
    return `<div class="player" id="player">
      <div class="disc">\u{1F3B5}</div>
      <div class="info"><b>\u0623\u063A\u0646\u064A\u0629 \u0627\u0644\u0647\u062F\u064A\u0629</b><span>\u062F\u0648\u0633 \u062A\u0634\u063A\u064A\u0644 \u062A\u0633\u0645\u0639\u0647\u0627</span></div>
      <button class="go" type="button" id="play">\u0634\u063A\u0651\u0644</button>
    </div>`;
  }
  return `<div class="player"><div class="disc">\u{1F3B5}</div>
    <div class="info"><b>\u0623\u063A\u0646\u064A\u0629 \u0627\u0644\u0647\u062F\u064A\u0629</b><span>\u062F\u0648\u0633 \u062A\u0634\u063A\u064A\u0644</span>
    <audio controls preload="none" src="${esc(song.value)}"></audio></div></div>`;
}
function giftScript(gift) {
  const start = JSON.stringify(gift.start || "2024-01-01");
  const yt = gift.song && gift.song.type === "youtube" ? JSON.stringify(gift.song.value) : "null";
  return `
const START=new Date(${start}+'T00:00:00');
const YT=${yt};
const env=document.getElementById('env'),msg=document.getElementById('msg'),hint=document.getElementById('env-hint');
function openEnv(){
  if(env.classList.contains('open'))return;
  env.classList.add('open');
  setTimeout(()=>msg.classList.add('show'),260);
  if(hint)hint.textContent='\u0627\u062A\u0641\u0636\u0644\u060C \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u062A\u062D\u062A \u{1F447}';
}
env.addEventListener('click',openEnv);
env.addEventListener('keydown',(e)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openEnv();}});

function pad(n){return String(n).padStart(2,'0')}
function calc(){
  const now=new Date();
  let y=now.getFullYear()-START.getFullYear(),m=now.getMonth()-START.getMonth(),d=now.getDate()-START.getDate(),
      h=now.getHours()-START.getHours(),i=now.getMinutes()-START.getMinutes(),s=now.getSeconds()-START.getSeconds();
  if(s<0){s+=60;i--} if(i<0){i+=60;h--} if(h<0){h+=24;d--}
  if(d<0){const pm=new Date(now.getFullYear(),now.getMonth(),0).getDate();d+=pm;m--}
  if(m<0){m+=12;y--}
  return {y:y,m:m,d:d,h:h,i:i,s:s};
}
function tick(){
  const v=calc(),box=document.getElementById('counter');
  if(!box)return;
  Object.keys(v).forEach((k)=>{const el=box.querySelector('[data-k="'+k+'"]');if(el)el.textContent=(k==='y'||k==='m'||k==='d')?v[k]:pad(v[k]);});
}
tick();setInterval(tick,1000);

(function scratchInit(){
  const c=document.getElementById('scratch');if(!c)return;
  const ctx=c.getContext('2d');const W=c.width,H=c.height;
  function paint(){
    const g=ctx.createLinearGradient(0,0,W,H);
    g.addColorStop(0,'#cbb089');g.addColorStop(.35,'#f0e0c0');g.addColorStop(.6,'#b99a6d');g.addColorStop(1,'#e8d3ab');
    ctx.globalCompositeOperation='source-over';ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    ctx.fillStyle='rgba(255,255,255,.35)';
    for(let k=0;k<160;k++){ctx.fillRect(Math.random()*W,Math.random()*H,2,2);}
    ctx.fillStyle='rgba(60,36,10,.75)';ctx.font='bold 26px Cairo,sans-serif';ctx.textAlign='center';
    ctx.fillText('\u0627\u062E\u062F\u0634 \u0647\u0646\u0627 \u{1F446}',W/2,H/2+9);
  }
  paint();
  let drawing=false,moves=0,revealed=false;
  function pos(e){
    const r=c.getBoundingClientRect();
    const x=(e.clientX-r.left)*(W/r.width),y=(e.clientY-r.top)*(H/r.height);
    return {x:x,y:y};
  }
  function hole(p){
    ctx.globalCompositeOperation='destination-out';
    ctx.beginPath();ctx.arc(p.x,p.y,34,0,Math.PI*2);ctx.fill();
  }
  function progress(){
    try{
      const data=ctx.getImageData(0,0,W,H).data;let clear=0,total=0;
      for(let k=3;k<data.length;k+=4*24){total++;if(data[k]<40)clear++;}
      return clear/total;
    }catch(_){return 0}
  }
  function move(e){
    if(!drawing)return;e.preventDefault();
    hole(pos(e));moves++;
    if(moves%10===0&&!revealed&&progress()>0.42){
      revealed=true;c.style.opacity='0';setTimeout(()=>{c.style.visibility='hidden'},650);
    }
  }
  c.addEventListener('pointerdown',(e)=>{drawing=true;c.setPointerCapture(e.pointerId);hole(pos(e));});
  c.addEventListener('pointermove',move);
  c.addEventListener('pointerup',()=>{drawing=false});
  c.addEventListener('pointercancel',()=>{drawing=false});
  c.addEventListener('touchmove',(e)=>e.preventDefault(),{passive:false});
})();

const play=document.getElementById('play');
if(play&&YT){
  play.addEventListener('click',()=>{
    const box=document.getElementById('player');
    box.innerHTML='<div style="width:100%"><iframe src="https://www.youtube-nocookie.com/embed/'+YT+'?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="\u0623\u063A\u0646\u064A\u0629 \u0627\u0644\u0647\u062F\u064A\u0629"></iframe></div>';
  });
}

const qt=document.getElementById('qr-toggle');
if(qt){qt.addEventListener('click',()=>document.getElementById('qrbox').classList.toggle('show'));}
const cl=document.getElementById('copy-link');
if(cl){cl.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);cl.textContent='\u0627\u062A\u0646\u0633\u062E \u2713';}catch(_){}});}`;
}

// src/orders.js
init_data();
var STATUS = {
  unpaid: { key: "unpaid", label: "\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u062F\u0641\u0639", cls: "wait", desc: "\u0627\u0644\u0637\u0644\u0628 \u0627\u062A\u0633\u062C\u0644 \u0628\u0633 \u0627\u0644\u062F\u0641\u0639 \u0644\u0633\u0647 \u0645\u0627\u0648\u0635\u0644\u0646\u0627\u0634. \u062D\u0648\u0651\u0644 \u0627\u0644\u0645\u0628\u0644\u063A \u0648\u0628\u0639\u062F\u064A\u0646 \u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u062D\u0648\u064A\u0644." },
  waiting: { key: "waiting", label: "\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062F\u0641\u0639", cls: "wait", desc: "\u0648\u0635\u0644\u0646\u0627 \u0625\u062B\u0628\u0627\u062A \u0627\u0644\u062A\u062D\u0648\u064A\u0644\u060C \u0648\u0628\u0646\u062A\u0623\u0643\u062F \u0645\u0646\u0647. \u0639\u0627\u062F\u0629 \u0628\u064A\u0627\u062E\u062F \u0623\u0642\u0644 \u0645\u0646 \u0633\u0627\u0639\u0629 \u0641\u064A \u0648\u0642\u062A \u0627\u0644\u0634\u063A\u0644." },
  paid: { key: "paid", label: "\u0645\u062F\u0641\u0648\u0639 - \u0642\u064A\u062F \u0627\u0644\u062A\u0646\u0641\u064A\u0630", cls: "ok", desc: "\u0627\u0644\u062F\u0641\u0639 \u0627\u062A\u0623\u0643\u062F \u0648\u0647\u0646\u0628\u062F\u0623 \u0646\u062C\u0647\u0632 \u0627\u0644\u0647\u062F\u064A\u0629. \u0647\u062A\u0648\u0635\u0644\u0643 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 \u0623\u0648\u0644 \u0645\u0627 \u062A\u062E\u0644\u0635." },
  rejected: { key: "rejected", label: "\u0627\u0644\u062F\u0641\u0639 \u0645\u0634 \u0645\u062A\u0623\u0643\u062F", cls: "bad", desc: "\u0645\u0634 \u0642\u0627\u062F\u0631\u064A\u0646 \u0646\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u062A\u062D\u0648\u064A\u0644. \u0631\u0627\u062C\u0639 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0648\u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u062A\u0627\u0646\u064A\u0629." }
};
var stOf = (k) => STATUS[k] || STATUS.unpaid;
var stPill = (k) => {
  const s = stOf(k);
  return `<span class="pill ${s.cls}">${esc(s.label)}</span>`;
};
var money = (n) => n + " \u062C.\u0645";
var pkg = (id) => PACKAGES.find((p) => p.id === id) || PACKAGES[1];
var ALNUM = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
var rnd = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((x) => ALNUM[x % ALNUM.length]).join("");
var newRef = () => "ML-" + rnd(6);
var newToken = () => rnd(14).toLowerCase();
var cache = /* @__PURE__ */ new Map();
function cached(store) {
  if (!store) return null;
  return {
    async get(k) {
      if (cache.has(k)) return cache.get(k);
      const v = await store.get(k);
      if (v != null) cache.set(k, v);
      return v;
    },
    async put(k, v) {
      cache.set(k, v);
      try {
        if (store.putAsync) await store.putAsync(k, v);
        else await store.put(k, v);
      } catch (e) {
        setTimeout(() => {
          Promise.resolve().then(() => store.put(k, v)).catch(() => {
          });
        }, 1500);
      }
    },
    async putSync(k, v) {
      cache.set(k, v);
      await store.put(k, v);
    }
  };
}
async function readIndex(s) {
  try {
    return JSON.parse(await s.get("orders:index") || "[]");
  } catch (e) {
    return [];
  }
}
async function addIndex(s, ref) {
  const list = await readIndex(s);
  if (!list.includes(ref)) list.unshift(ref);
  await s.put("orders:index", JSON.stringify(list.slice(0, 300)));
}
var getOrder = async (s, ref) => {
  const raw = await s.get("order:" + ref);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
};
var saveOrder = (s, o) => s.put("order:" + o.ref, JSON.stringify(o));
function startPage(selected = "plus") {
  const opts = PACKAGES.map((p) => `<option value="${p.id}"${p.id === selected ? " selected" : ""}>${esc(p.name)} \xB7 ${p.price} \u062C</option>`).join("");
  const tplOpts = THEMES.map((t) => `<option value="${t.key}">${esc(t.name)}</option>`).join("");
  return layout({
    title: `\u0627\u0637\u0644\u0628 \u0647\u062F\u064A\u062A\u0643 \xB7 ${SITE.brand}`,
    desc: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0628\u0627\u0642\u0629 \u0648\u0627\u0643\u062A\u0628 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644\u060C \u0648\u0628\u0639\u062F\u0647\u0627 \u0627\u062F\u0641\u0639 \u0648\u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u062D\u0648\u064A\u0644.",
    body: `<section class="tight"><div class="wrap" style="max-width:720px">
      <div class="kicker">\u062E\u0637\u0648\u0629 1 \u0645\u0646 3</div><h1>\u0627\u0637\u0644\u0628 \u0647\u062F\u064A\u062A\u0643</h1>
      <p style="color:var(--ink-soft)">\u0627\u0643\u062A\u0628 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644\u060C \u0648\u0628\u0639\u062F\u0647\u0627 \u0647\u062A\u0644\u0627\u0642\u064A \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u0641\u0639 \u0648\u0643\u0648\u062F \u0627\u0644\u0637\u0644\u0628. \u0627\u0644\u0637\u0644\u0628 \u0645\u0627\u064A\u062A\u0628\u0639\u062A\u0634 \u0644\u0646\u0627 \u063A\u064A\u0631 \u0628\u0639\u062F \u0627\u0644\u062F\u0641\u0639 \u0648\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u062D\u0648\u064A\u0644.</p>
      <form id="order" class="card" style="margin-top:18px" novalidate>
        <div class="row two">
          <div class="field"><label for="o-name">\u0627\u0633\u0645\u0643</label><input id="o-name" required placeholder="\u0645\u062B\u0627\u0644: \u0645\u062D\u0645\u0648\u062F"></div>
          <div class="field"><label for="o-phone">\u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628</label><input id="o-phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
        </div>
        <div class="row two">
          <div class="field"><label for="o-package">\u0627\u0644\u0628\u0627\u0642\u0629</label><select id="o-package">${opts}</select></div>
          <div class="field"><label for="o-template">\u0627\u0644\u0642\u0627\u0644\u0628</label><select id="o-template">${tplOpts}</select></div>
        </div>
        <div class="row two">
          <div class="field"><label for="o-to">\u0627\u0644\u0647\u062F\u064A\u0629 \u0644\u0645\u064A\u0646</label><input id="o-to" placeholder="\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u0644\u0645"></div>
          <div class="field"><label for="o-date">\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (\u0644\u0644\u0639\u062F\u0651\u0627\u062F)</label><input id="o-date" type="date"></div>
        </div>
        <div class="field"><label for="o-notes">\u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644</label><textarea id="o-notes" placeholder="\u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F\u060C \u0630\u0643\u0631\u0649 \u062C\u0648\u0627\u0632\u060C \u0643\u0644\u0627\u0645 \u0639\u0627\u064A\u0632 \u062A\u0642\u0648\u0644\u0647..."></textarea></div>
        <div class="alert ok" id="o-summary"></div>
        <div class="alert err" id="o-err" style="display:none"></div>
        <button class="btn block" type="submit" id="o-go">\u0643\u0645\u0651\u0644 \u0644\u0644\u062F\u0641\u0639</button>
        <p class="hint center" style="margin-top:12px;color:#8a6b78">\u0627\u0644\u062F\u0641\u0639 \u0627\u0644\u0623\u0648\u0644: \u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634 \u0623\u0648 \u0627\u0646\u0633\u062A\u0627\u0628\u0627\u064A \u0623\u0648 \u0643\u0627\u0634. \u0645\u0634 \u0628\u0646\u0628\u062F\u0623 \u0641\u064A \u0627\u0644\u0647\u062F\u064A\u0629 \u063A\u064A\u0631 \u0628\u0639\u062F \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062F\u0641\u0639.</p>
      </form>
    </div></section><script>${startScript()}<\/script>`
  });
}
function startScript() {
  return `
const PKG=${JSON.stringify(PACKAGES.map((p) => ({ id: p.id, name: p.name, price: p.price })))};
const sel=document.getElementById('o-package'), sum=document.getElementById('o-summary'), err=document.getElementById('o-err'), go=document.getElementById('o-go');
function refresh(){const p=PKG.find(x=>x.id===sel.value)||PKG[1];sum.innerHTML='<b>\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A:</b> '+p.name+' \xB7 '+p.price+' \u062C.\u0645<br><span style="font-size:13px">\u0647\u062A\u062F\u0641\u0639 \u0627\u0644\u0645\u0628\u0644\u063A \u062F\u0647 \u0627\u0644\u0623\u0648\u0644\u060C \u0648\u0628\u0639\u062F\u0647\u0627 \u062A\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u062D\u0648\u064A\u0644.</span>';}
sel.addEventListener('change',refresh);refresh();
document.getElementById('order').addEventListener('submit',async(e)=>{
  e.preventDefault();
  const g=(id)=>document.getElementById(id).value.trim();
  const tpl=document.getElementById('o-template').value;
  if(!g('o-name')||!g('o-phone')){err.style.display='block';err.textContent='\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643 \u0648\u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628.';return;}
  go.disabled=true;go.textContent='\u0644\u062D\u0638\u0629...';err.style.display='none';
  try{
    const r=await fetch('/api/order/start',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({
      name:g('o-name'),phone:g('o-phone'),package:sel.value,template:tpl,toName:g('o-to'),start:g('o-date'),notes:g('o-notes')})});
    const j=await r.json();
    if(!r.ok) throw new Error(j.error||'\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629');
    location.href='/pay/'+j.ref+'?t='+j.token;
  }catch(ex){err.style.display='block';err.textContent=ex.message;go.disabled=false;go.textContent='\u0643\u0645\u0651\u0644 \u0644\u0644\u062F\u0641\u0639';}
});`;
}
function payPage(o, token) {
  const p = pkg(o.package);
  const done = o.status !== "unpaid";
  return layout({
    title: `\u0627\u0644\u062F\u0641\u0639 \xB7 ${o.ref} \xB7 ${SITE.brand}`,
    desc: "\u062D\u0648\u0651\u0644 \u0627\u0644\u0645\u0628\u0644\u063A\u060C \u0648\u0628\u0639\u062F\u0647\u0627 \u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u062D\u0648\u064A\u0644.",
    body: `<section class="tight"><div class="wrap" style="max-width:720px">
      <div class="kicker">\u062E\u0637\u0648\u0629 2 \u0645\u0646 3</div><h1>\u0627\u062F\u0641\u0639 \u0627\u0644\u0623\u0648\u0644</h1>
      <p style="color:var(--ink-soft)">\u062D\u0648\u0651\u0644 <b>${money(p.price)}</b> \u0648\u0627\u0643\u062A\u0628 \u0643\u0648\u062F \u0627\u0644\u0637\u0644\u0628 <b>${esc(o.ref)}</b> \u0641\u064A \u062E\u0627\u0646\u0629 \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A/\u0627\u0644\u0648\u0635\u0641 \u0641\u064A \u0627\u0644\u062A\u062D\u0648\u064A\u0644\u060C \u0648\u0628\u0639\u062F\u0647\u0627 \u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0647\u0646\u0627.</p>
      <div class="card" style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <div><div class="small" style="color:#8a6b78">\u0643\u0648\u062F \u0627\u0644\u0637\u0644\u0628</div><div style="font-family:Lalezar,Cairo;font-size:26px;letter-spacing:1px">${esc(o.ref)}</div></div>
          <div style="text-align:end"><div class="small" style="color:#8a6b78">\u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062F\u0641\u0639\u0647</div><div style="font-family:Lalezar,Cairo;font-size:30px;color:var(--rose)">${money(p.price)}</div></div>
        </div>
        <hr style="border:0;border-top:1px solid var(--line);margin:14px 0">
        <div class="field"><label>\u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634</label><div><b style="font-size:19px;letter-spacing:1px" dir="ltr">${esc(SITE.pay.vodafone)}</b> \xB7 \u0627\u0644\u0627\u0633\u0645 \u0639\u0644\u0649 \u0627\u0644\u0645\u062D\u0641\u0638\u0629 \u0647\u064A\u0638\u0647\u0631 \u0644\u0643 \u0641\u064A \u0627\u0644\u062A\u0637\u0628\u064A\u0642</div></div>
        <div class="field"><label>\u0627\u0646\u0633\u062A\u0627\u0628\u0627\u064A</label><div><b style="font-size:19px;letter-spacing:1px" dir="ltr">${esc(SITE.pay.instapay)}</b> \xB7 \u062D\u0648\u0651\u0644 \u0639\u0644\u0649 \u0627\u0644\u0631\u0642\u0645 \u062F\u0647 \u0645\u0646 \u062A\u0637\u0628\u064A\u0642 \u0628\u0646\u0643\u0643</div></div>
        <div class="field"><label>\u0643\u0627\u0634</label><div>\u0644\u0648 \u0647\u062A\u062F\u0641\u0639 \u0643\u0627\u0634\u060C \u0643\u0644\u0651\u0645\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 <a href="https://wa.me/${SITE.ownerWhatsApp}" target="_blank" rel="noopener" style="color:var(--rose);font-weight:700">${esc(SITE.pay.vodafone)}</a> \u0648\u0646\u062D\u062F\u062F \u0645\u0639\u0627\u062F \u0627\u0644\u062A\u0633\u0644\u064A\u0645\u060C \u0648\u0628\u0639\u062F\u0647\u0627 \u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0625\u064A\u0635\u0627\u0644 \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645.</div></div>
        <p class="small" style="color:#8a6b78;margin:0">\u0645\u0647\u0645: \u0627\u0643\u062A\u0628 \u0643\u0648\u062F \u0627\u0644\u0637\u0644\u0628 ${esc(o.ref)} \u0641\u064A \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0639\u0634\u0627\u0646 \u0646\u0639\u0631\u0641 \u062A\u062D\u0648\u064A\u0644\u0643 \u0639\u0644\u0649 \u0637\u0648\u0644.</p>
      </div>
      ${done ? `<div class="alert ok">\u0627\u0644\u0637\u0644\u0628 \u062F\u0647 \u0645\u0631\u0641\u0648\u0639 \u0628\u0627\u0644\u0641\u0639\u0644 \u0648\u062D\u0627\u0644\u062A\u0647: ${esc(stOf(o.status).label)}. <a href="/o/${o.ref}?t=${encodeURIComponent(token)}" style="font-weight:700">\u0634\u0648\u0641 \u062D\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628</a></div>` : `<form id="proof" class="card" novalidate>
        <div class="kicker">\u062E\u0637\u0648\u0629 3 \u0645\u0646 3</div>
        <h3>\u0627\u0631\u0641\u0639 \u0625\u062B\u0628\u0627\u062A \u0627\u0644\u062F\u0641\u0639</h3>
        <div class="field"><label for="p-file">\u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 (\u0633\u0643\u0631\u064A\u0646 \u0634\u0648\u062A \u0623\u0648 \u0635\u0648\u0631\u0629 \u0627\u0644\u0625\u064A\u0635\u0627\u0644)</label>
          <input id="p-file" type="file" accept="image/*" capture="environment" required>
          <span class="hint">\u0635\u0648\u0631\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u0648\u0647\u0646\u0636\u063A\u0637\u0647\u0627 \u062A\u0644\u0642\u0627\u0626\u064A \u0642\u0628\u0644 \u0627\u0644\u0631\u0641\u0639.</span></div>
        <div class="row two">
          <div class="field"><label for="p-txn">\u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0644\u064A\u0629 / \u0627\u0644\u0645\u0631\u062C\u0639</label><input id="p-txn" inputmode="text" placeholder="\u0645\u062B\u0627\u0644: 123456789" required></div>
          <div class="field"><label for="p-from">\u0627\u0633\u0645 \u0627\u0644\u0644\u064A \u062D\u0648\u0651\u0644</label><input id="p-from" placeholder="\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0644\u064A \u0641\u064A \u0627\u0644\u062A\u062D\u0648\u064A\u0644" required></div>
        </div>
        <div class="alert err" id="p-err" style="display:none"></div>
        <button class="btn block" type="submit" id="p-go">\u0627\u0628\u0639\u062A \u0625\u062B\u0628\u0627\u062A \u0627\u0644\u062F\u0641\u0639</button>
      </form>`}
    </div></section><script>${proofScript(o.ref, token)}<\/script>`
  });
}
function proofScript(ref, token) {
  return `
const f=document.getElementById('p-file'), err=document.getElementById('p-err'), go=document.getElementById('p-go');
const form=document.getElementById('proof');
function shrink(file){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{
  const max=1400, sc=Math.min(1,max/Math.max(im.width,im.height));
  const c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',0.72));};im.onerror=rej;im.src=fr.result;};fr.onerror=rej;fr.readAsDataURL(file);});}
form.addEventListener('submit',async(e)=>{
  e.preventDefault();
  const txn=document.getElementById('p-txn').value.trim(), from=document.getElementById('p-from').value.trim();
  if(!f.files[0]){err.style.display='block';err.textContent='\u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0623\u0648\u0644.';return;}
  if(!txn||!from){err.style.display='block';err.textContent='\u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0644\u064A\u0629 \u0648\u0627\u0633\u0645 \u0627\u0644\u0644\u064A \u062D\u0648\u0651\u0644.';return;}
  go.disabled=true;go.textContent='\u0628\u0646\u0631\u0641\u0639...';err.style.display='none';
  try{
    const img=await shrink(f.files[0]);
    const r=await fetch('/api/order/'+${JSON.stringify(ref)}+'/proof',{method:'POST',headers:{'content-type':'application/json'},
      body:JSON.stringify({t:${JSON.stringify(token)},txn:txn,from:from,image:img})});
    const j=await r.json();
    if(!r.ok) throw new Error(j.error||'\u0645\u0634 \u0642\u0627\u062F\u0631\u064A\u0646 \u0646\u0631\u0641\u0639 \u0627\u0644\u0635\u0648\u0631\u0629');
    location.href='/o/'+${JSON.stringify(ref)}+'?t='+encodeURIComponent(${JSON.stringify(token)});
  }catch(ex){err.style.display='block';err.textContent=ex.message;go.disabled=false;go.textContent='\u0627\u0628\u0639\u062A \u0625\u062B\u0628\u0627\u062A \u0627\u0644\u062F\u0641\u0639';}
});`;
}
function statusPage(o, token) {
  const p = pkg(o.package);
  const s = stOf(o.status);
  const steps = [["unpaid", "\u0627\u0644\u062F\u0641\u0639"], ["waiting", "\u0627\u0644\u062A\u0623\u0643\u064A\u062F"], ["paid", "\u0627\u0644\u062A\u0646\u0641\u064A\u0630"]];
  const order = ["unpaid", "waiting", "paid"];
  const at = order.indexOf(o.status === "rejected" ? "waiting" : o.status);
  const bar = steps.map(([k, lab], i) => `<div class="stp ${i <= at ? "on" : ""}"><span>${i + 1}</span>${lab}</div>`).join("");
  return layout({
    title: `\u062D\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628 ${o.ref} \xB7 ${SITE.brand}`,
    desc: "\u062A\u0627\u0628\u0639 \u062D\u0627\u0644\u0629 \u0637\u0644\u0628 \u0647\u062F\u064A\u062A\u0643.",
    body: `<section class="tight"><div class="wrap" style="max-width:720px">
      <div class="kicker">\u0637\u0644\u0628 ${esc(o.ref)}</div><h1>\u062D\u0627\u0644\u0629 \u0637\u0644\u0628\u0643</h1>
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <div>${stPill(o.status)}</div><div class="small" style="color:#8a6b78">${esc(new Date(o.createdAt).toLocaleString("ar-EG"))}</div>
        </div>
        <p style="margin:14px 0 0;color:var(--ink-soft)">${esc(s.desc)}</p>
        ${o.status === "rejected" && o.reason ? `<div class="alert err" style="margin-top:12px">\u0627\u0644\u0633\u0628\u0628: ${esc(o.reason)}</div>` : ""}
        <div class="track">${bar}</div>
        <hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
        <div class="small" style="color:#8a6b78">\u0627\u0644\u0628\u0627\u0642\u0629</div><div><b>${esc(p.name)}</b> \xB7 ${money(p.price)}</div>
        <div class="small" style="color:#8a6b78;margin-top:10px">\u0627\u0644\u0647\u062F\u064A\u0629 \u0644\u0640</div><div>${esc(o.toName || "\u2014")}</div>
        ${o.proof ? `<div class="small" style="color:#8a6b78;margin-top:10px">\u0625\u062B\u0628\u0627\u062A \u0627\u0644\u062F\u0641\u0639</div><div>\u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0644\u064A\u0629: <b dir="ltr">${esc(o.proof.txn)}</b> \xB7 \u0645\u0646: ${esc(o.proof.from)}</div>` : ""}
        ${o.status === "unpaid" ? `<a class="btn block" style="margin-top:16px" href="/pay/${o.ref}?t=${encodeURIComponent(token)}">\u0643\u0645\u0651\u0644 \u0627\u0644\u062F\u0641\u0639</a>` : ""}
        ${o.status === "rejected" ? `<a class="btn block" style="margin-top:16px" href="/pay/${o.ref}?t=${encodeURIComponent(token)}">\u0627\u0631\u0641\u0639 \u0625\u062B\u0628\u0627\u062A \u062A\u0627\u0646\u064A</a>` : ""}
        <a class="btn ghost block" style="margin-top:10px" href="https://wa.me/${SITE.ownerWhatsApp}?text=${encodeURIComponent("\u0628\u062E\u0635\u0648\u0635 \u0627\u0644\u0637\u0644\u0628 " + o.ref)}" target="_blank" rel="noopener">\u0643\u0644\u0651\u0645\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628</a>
      </div>
      <p class="hint center" style="margin-top:14px;color:#8a6b78">\u0627\u062D\u0641\u0638 \u0627\u0644\u0644\u064A\u0646\u0643 \u062F\u0647\u060C \u062A\u0642\u062F\u0631 \u062A\u0631\u062C\u0639 \u062A\u0634\u0648\u0641 \u062D\u0627\u0644\u0629 \u0637\u0644\u0628\u0643 \u0641\u064A \u0623\u064A \u0648\u0642\u062A.</p>
    </div></section>`
  });
}
function adminLoginPage(error) {
  return layout({
    title: `\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \xB7 ${SITE.brand}`,
    body: `<section class="tight"><div class="wrap" style="max-width:420px">
      <h1>\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062A</h1>
      ${error ? `<div class="alert err">${esc(error)}</div>` : ""}
      <form method="post" action="/admin/login" class="card">
        <div class="field"><label for="a-pass">\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F</label><input id="a-pass" name="password" type="password" required></div>
        <button class="btn block" type="submit">\u062F\u062E\u0648\u0644</button>
      </form></div></section>`
  });
}
function adminListPage(orders, counts) {
  const rows = orders.map((o) => `<a class="orow" href="/admin/order/${esc(o.ref)}">
      <div><b dir="ltr">${esc(o.ref)}</b> ${stPill(o.status)}</div>
      <div class="small" style="color:#6b5162">${esc(o.name)} \xB7 ${esc(o.phone)} \xB7 ${esc(pkg(o.package).name)} \xB7 ${money(pkg(o.package).price)}</div>
      <div class="small" style="color:#9a7f8c">${esc(new Date(o.createdAt).toLocaleString("ar-EG"))}</div>
    </a>`).join("");
  const chips = Object.entries(STATUS).map(([k, s]) => `<span class="pill ${s.cls}">${esc(s.label)}: <b>${counts[k] || 0}</b></span>`).join(" ");
  return layout({
    title: `\u0627\u0644\u0637\u0644\u0628\u0627\u062A \xB7 ${SITE.brand}`,
    body: `<section class="tight"><div class="wrap" style="max-width:820px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <h1 style="margin:0">\u0627\u0644\u0637\u0644\u0628\u0627\u062A (${orders.length})</h1>
        <form method="post" action="/admin/logout"><button class="btn ghost sm" type="submit">\u062E\u0631\u0648\u062C</button></form>
      </div>
      <div style="margin:14px 0;display:flex;gap:8px;flex-wrap:wrap">${chips}</div>
      <div class="olist">${rows || '<div class="card center">\u0645\u0641\u064A\u0634 \u0637\u0644\u0628\u0627\u062A \u0644\u0633\u0647.</div>'}</div>
    </div></section>`
  });
}
function adminDetailPage(o) {
  const p = pkg(o.package);
  const proofImg = o.proof && o.proof.imageKey ? `<img class="proofimg" src="/admin/proof/${esc(o.ref)}" alt="\u0625\u062B\u0628\u0627\u062A \u0627\u0644\u062F\u0641\u0639">` : '<div class="card center">\u0645\u0641\u064A\u0634 \u0635\u0648\u0631\u0629 \u0645\u0631\u0641\u0648\u0639\u0629.</div>';
  return layout({
    title: `\u0637\u0644\u0628 ${o.ref} \xB7 ${SITE.brand}`,
    body: `<section class="tight"><div class="wrap" style="max-width:820px">
      <a href="/admin/orders" class="small" style="color:var(--rose)">\u2192 \u0643\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A</a>
      <h1 style="margin:8px 0">${esc(o.ref)} ${stPill(o.status)}</h1>
      <div class="card">
        <div class="row two">
          <div><div class="small" style="color:#8a6b78">\u0627\u0644\u0639\u0645\u064A\u0644</div><div><b>${esc(o.name)}</b> \xB7 <a dir="ltr" href="https://wa.me/2${esc(o.phone.replace(/^0/, ""))}" target="_blank" rel="noopener" style="color:var(--rose)">${esc(o.phone)}</a></div></div>
          <div><div class="small" style="color:#8a6b78">\u0627\u0644\u0628\u0627\u0642\u0629</div><div><b>${esc(p.name)}</b> \xB7 ${money(p.price)}</div></div>
          <div><div class="small" style="color:#8a6b78">\u0627\u0644\u0642\u0627\u0644\u0628</div><div>${esc(themeByKey(o.template).name)}</div></div>
          <div><div class="small" style="color:#8a6b78">\u0627\u0644\u0647\u062F\u064A\u0629 \u0644\u0640</div><div>${esc(o.toName || "\u2014")}</div></div>
          <div><div class="small" style="color:#8a6b78">\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0628\u062F\u0627\u064A\u0629</div><div>${esc(o.start || "\u2014")}</div></div>
          <div><div class="small" style="color:#8a6b78">\u0648\u0642\u062A \u0627\u0644\u0637\u0644\u0628</div><div>${esc(new Date(o.createdAt).toLocaleString("ar-EG"))}</div></div>
        </div>
        ${o.notes ? `<div class="small" style="color:#8a6b78;margin-top:12px">\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644</div><div>${esc(o.notes)}</div>` : ""}
        ${o.proof ? `<hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
          <div class="row two">
            <div><div class="small" style="color:#8a6b78">\u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0644\u064A\u0629</div><div><b dir="ltr">${esc(o.proof.txn)}</b></div></div>
            <div><div class="small" style="color:#8a6b78">\u0627\u0633\u0645 \u0627\u0644\u0644\u064A \u062D\u0648\u0651\u0644</div><div><b>${esc(o.proof.from)}</b></div></div>
          </div>` : ""}
      </div>
      <div style="margin:16px 0">${proofImg}</div>
      <div class="row two">
        <form method="post" action="/admin/order/${esc(o.ref)}/confirm"><button class="btn block" type="submit">\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062F\u0641\u0639</button></form>
        <form method="post" action="/admin/order/${esc(o.ref)}/reject" class="card" style="padding:14px">
          <div class="field" style="margin:0"><label for="r">\u0633\u0628\u0628 \u0627\u0644\u0631\u0641\u0636</label><input id="r" name="reason" placeholder="\u0645\u062B\u0627\u0644: \u0645\u0641\u064A\u0634 \u062A\u062D\u0648\u064A\u0644 \u0628\u0627\u0644\u0643\u0648\u062F \u062F\u0647"></div>
          <button class="btn ghost block" type="submit" style="margin-top:10px">\u0631\u0641\u0636 \u0627\u0644\u062F\u0641\u0639</button>
        </form>
      </div>
      ${(o.history || []).length ? `<div class="card" style="margin-top:16px"><b>\u0627\u0644\u0633\u062C\u0644</b>${o.history.map((h) => `<div class="small" style="color:#6b5162;margin-top:6px">${esc(new Date(h.at).toLocaleString("ar-EG"))} \xB7 ${esc(h.what)}</div>`).join("")}</div>` : ""}
    </div></section>`
  });
}
async function startOrder(store, body, origin, env) {
  const s = (v, n) => String(v == null ? "" : v).trim().slice(0, n);
  const name = s(body.name, 60), phone = s(body.phone, 20);
  if (!name) return { error: "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643." };
  if (!/^0?1[0-9]{9}$/.test(phone.replace(/\s|-/g, ""))) return { error: "\u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0634 \u0645\u0638\u0628\u0648\u0637 (\u0645\u062B\u0627\u0644: 01012345678)." };
  const p = PACKAGES.find((x) => x.id === body.package) || PACKAGES[1];
  const ref = newRef(), token = newToken();
  const o = {
    ref,
    token,
    name,
    phone,
    package: p.id,
    price: p.price,
    template: themeByKey(s(body.template, 20)).key,
    toName: s(body.toName, 40),
    start: /^\d{4}-\d{2}-\d{2}$/.test(String(body.start)) ? body.start : "",
    notes: s(body.notes, 800),
    status: "unpaid",
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    history: [{ at: (/* @__PURE__ */ new Date()).toISOString(), what: "\u0627\u0644\u0637\u0644\u0628 \u0627\u062A\u0633\u062C\u0644 \u2014 \u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u062F\u0641\u0639" }]
  };
  await saveOrder(store, o);
  await addIndex(store, ref);
  try {
    const { notifyAsync: notifyAsync2 } = await Promise.resolve().then(() => (init_notify(), notify_exports));
    notifyAsync2(env, store, o, "new", origin);
  } catch (e) {
  }
  return { ref, token, url: origin + "/pay/" + ref + "?t=" + token };
}
async function saveProof(store, ref, body, origin, env) {
  const o = await getOrder(store, ref);
  if (!o) return { error: "\u0627\u0644\u0637\u0644\u0628 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F.", code: 404 };
  if (!body || body.t !== o.token) return { error: "\u0644\u064A\u0646\u0643 \u0627\u0644\u0637\u0644\u0628 \u0645\u0634 \u0635\u062D.", code: 403 };
  if (o.status === "paid") return { error: "\u0627\u0644\u0637\u0644\u0628 \u062F\u0647 \u0627\u062A\u0623\u0643\u062F \u062E\u0644\u0627\u0635.", code: 409 };
  const txn = String(body.txn || "").trim().slice(0, 40);
  const from = String(body.from || "").trim().slice(0, 60);
  const img = String(body.image || "");
  if (!/^data:image\/(jpeg|png|webp);base64,/.test(img)) return { error: "\u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 (JPG \u0623\u0648 PNG).", code: 400 };
  if (img.length > 4 * 1024 * 1024) return { error: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0628\u064A\u0631\u0629 \u0623\u0648\u064A\u060C \u062C\u0631\u0628 \u0635\u0648\u0631\u0629 \u0623\u0635\u063A\u0631.", code: 413 };
  if (txn.length < 3) return { error: "\u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0644\u064A\u0629.", code: 400 };
  if (!from) return { error: "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0644\u064A \u062D\u0648\u0651\u0644.", code: 400 };
  await store.put("proof:" + ref, img);
  o.proof = { txn, from, imageKey: "proof:" + ref, at: (/* @__PURE__ */ new Date()).toISOString() };
  o.status = "waiting";
  o.history = (o.history || []).concat({ at: (/* @__PURE__ */ new Date()).toISOString(), what: "\u0627\u0644\u0639\u0645\u064A\u0644 \u0631\u0641\u0639 \u0625\u062B\u0628\u0627\u062A \u0627\u0644\u062F\u0641\u0639" });
  await saveOrder(store, o);
  try {
    const { notifyAsync: notifyAsync2 } = await Promise.resolve().then(() => (init_notify(), notify_exports));
    notifyAsync2(env, store, o, "proof", origin);
  } catch (e) {
  }
  return { ok: true, status: o.status };
}
async function listOrders(store) {
  const idx = await readIndex(store);
  const out = [];
  for (const ref of idx.slice(0, 60)) {
    const o = await getOrder(store, ref);
    if (o) out.push(o);
  }
  return out;
}
function countByStatus(orders) {
  const c = {};
  for (const o of orders) c[o.status] = (c[o.status] || 0) + 1;
  return c;
}
async function setStatus(store, ref, status, reason) {
  const o = await getOrder(store, ref);
  if (!o) return null;
  if (status === "paid" && !o.proof) return null;
  o.status = status;
  if (reason) o.reason = reason;
  o.history = (o.history || []).concat({ at: (/* @__PURE__ */ new Date()).toISOString(), what: status === "paid" ? "\u0627\u0644\u0645\u0634\u0631\u0641 \u0623\u0643\u062F \u0627\u0644\u062F\u0641\u0639" : "\u0627\u0644\u0645\u0634\u0631\u0641 \u0631\u0641\u0636 \u0627\u0644\u062F\u0641\u0639: " + (reason || "") });
  await saveOrder(store, o);
  return o;
}
async function proofImage(store, ref) {
  return store.get("proof:" + ref);
}
var ADMIN_HASH = "57562f12b653ac4ed2ab72d5dedd0466c674600d81fcea9423a6d0f5c147b495";
async function sha256hex(str) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}

// src/app.js
var enc = new TextEncoder();
var b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
var ALPHA = "abcdefghjkmnpqrstuvwxyz23456789";
function slugify(n = 7) {
  const a = crypto.getRandomValues(new Uint8Array(n));
  return [...a].map((x) => ALPHA[x % ALPHA.length]).join("");
}
async function hashPassword(password, saltB64) {
  const salt = Uint8Array.from(atob(saltB64), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 6e4, hash: "SHA-256" }, key, 256);
  return b64(bits);
}
async function hmac(secret, data) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return b64(sig).replace(/[+/=]/g, "");
}
async function sessionCookie(slug, secret) {
  const exp = Date.now() + 7 * 24 * 3600 * 1e3;
  const sig = await hmac(secret, slug + "." + exp);
  return { name: "ml_" + slug, value: exp + "." + sig, exp };
}
async function validSession(slug, cookieHeader, secret) {
  if (!cookieHeader) return false;
  const m = cookieHeader.match(new RegExp("(?:^|; )ml_" + slug + "=([^;]+)"));
  if (!m) return false;
  const [expRaw, sig] = decodeURIComponent(m[1]).split(".");
  const exp = Number(expRaw);
  if (!exp || exp < Date.now() || !sig) return false;
  return await hmac(secret, slug + "." + exp) === sig;
}
async function adminOk(cookieHeader, secret) {
  if (!cookieHeader) return false;
  const m = cookieHeader.match(/(?:^|; )ml_admin=([^;]+)/);
  if (!m) return false;
  const [expRaw, sig] = decodeURIComponent(m[1]).split(".");
  const exp = Number(expRaw);
  if (!exp || exp < Date.now() || !sig) return false;
  return await hmac(secret, "admin." + exp) === sig;
}
var adminCookie = async (secret) => {
  const exp = Date.now() + 7 * 24 * 3600 * 1e3;
  const sig = await hmac(secret, "admin." + exp);
  return `ml_admin=${exp}.${sig}; Path=/; Max-Age=604800; HttpOnly; Secure; SameSite=Lax`;
};
var redirect = (to, headers = {}) => new Response(null, { status: 303, headers: { location: to, ...headers } });
var kvPromise = null;
async function getStore(env) {
  if (env && env.GIFTS) {
    return {
      get: (k) => env.GIFTS.get(k),
      put: (k, v, o) => env.GIFTS.put(k, v, o)
    };
  }
  if (env && env.GITHUB_TOKEN && env.GIFTS_REPO) {
    const repo = env.GIFTS_REPO;
    const hdr = { authorization: "token " + env.GITHUB_TOKEN, accept: "application/vnd.github+json" };
    const api = (k) => "https://api.github.com/repos/" + repo + "/contents/" + encodeURIComponent(String(k).replace(/[^a-zA-Z0-9_-]/g, "_") + ".json");
    const toB64 = (str) => {
      const bytes = enc.encode(str);
      let bin = "";
      for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
      return btoa(bin);
    };
    const fromB64 = (b642) => {
      const bin = atob(b642.replace(/\s/g, ""));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    };
    return {
      get: async (k) => {
        const r = await fetch(api(k), { headers: hdr });
        if (!r.ok) return null;
        const j = await r.json();
        return fromB64(j.content || "");
      },
      put: async (k, v) => {
        const putOnce = async () => {
          let sha;
          const e = await fetch(api(k), { headers: hdr });
          if (e.ok) sha = (await e.json()).sha;
          const body = { message: "update " + k, content: toB64(v) };
          if (sha) body.sha = sha;
          const r = await fetch(api(k), { method: "PUT", headers: { ...hdr, "content-type": "application/json" }, body: JSON.stringify(body) });
          return r.status;
        };
        let status = await putOnce();
        if (status === 409 || status === 422) {
          await new Promise((r) => setTimeout(r, 400));
          status = await putOnce();
        }
        if (status >= 300) throw new Error("github store failed " + status);
      }
    };
  }
  if (env && env.HF_TOKEN && env.HF_REPO) {
    const repo = env.HF_REPO;
    const tok = env.HF_TOKEN;
    const fname = (k) => "kv_" + String(k).replace(/[^a-zA-Z0-9_-]/g, "_") + ".json";
    const meta = (k, v, summary) => JSON.stringify({ key: "header", value: { summary } }) + "\n" + JSON.stringify({ key: "file", value: { path: fname(k), content: v, encoding: "utf-8" } }) + "\n";
    return {
      get: async (k) => {
        const r = await fetch("https://huggingface.co/datasets/" + repo + "/resolve/main/" + fname(k), {
          headers: { authorization: "Bearer " + tok }
        });
        if (!r.ok) return null;
        return await r.text();
      },
      putAsync: (k, v) => {
        fetch("https://huggingface.co/api/datasets/" + repo + "/commit/main", {
          method: "POST",
          headers: { authorization: "Bearer " + tok, "content-type": "application/x-ndjson" },
          body: meta(k, v, "update " + fname(k))
        }).catch(() => {
        });
      },
      put: async (k, v) => {
        const r = await fetch("https://huggingface.co/api/datasets/" + repo + "/commit/main", {
          method: "POST",
          headers: { authorization: "Bearer " + tok, "content-type": "application/x-ndjson" },
          body: meta(k, v, "update " + fname(k))
        });
        if (!r.ok) throw new Error("hf put failed " + r.status);
      }
    };
  }
  if (env && env.NETLIFY_BLOBS) {
    try {
      const { getStore: getStore2 } = await import("@netlify/blobs");
      const bs = getStore2("minnilek");
      return {
        get: async (k) => {
          const raw = await bs.get(k, { type: "text" });
          if (!raw) return null;
          try {
            const o = JSON.parse(raw);
            if (o && o.__ttl) return o.exp > Date.now() ? o.v : null;
          } catch (e) {
          }
          return raw;
        },
        put: async (k, v, o) => {
          if (o && o.expirationTtl) await bs.set(k, JSON.stringify({ __ttl: 1, exp: Date.now() + o.expirationTtl * 1e3, v }));
          else await bs.set(k, v);
        }
      };
    } catch (e) {
      return null;
    }
  }
  if (typeof Deno !== "undefined" && Deno.openKv) {
    kvPromise = kvPromise || Deno.openKv();
    const kv = await kvPromise;
    return {
      get: async (k) => {
        const r = await kv.get([k]);
        return r.value ?? null;
      },
      put: async (k, v, o) => {
        const opts = o && o.expirationTtl ? { expireIn: o.expirationTtl * 1e3 } : void 0;
        await kv.set([k], v, opts);
      }
    };
  }
  return null;
}
var json = (obj, status = 200, headers = {}) => new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json; charset=utf-8", ...headers } });
var html = (body, status = 200, headers = {}) => new Response(body, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", ...headers } });
function samplePhoto(emoji, color, i) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="440" viewBox="0 0 600 440">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="#1a0e14"/></linearGradient></defs>
  <rect width="600" height="440" fill="url(#g)"/>
  <circle cx="${120 + i * 90}" cy="${90 + i * 40}" r="70" fill="rgba(255,255,255,.14)"/>
  <circle cx="${470 - i * 40}" cy="${330 - i * 30}" r="110" fill="rgba(255,255,255,.08)"/>
  <text x="300" y="265" font-size="130" text-anchor="middle">${emoji}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function demoGift(key) {
  const t = themeByKey(key);
  return {
    template: t.key,
    fromName: t.sample.from,
    toName: t.sample.to,
    message: t.sample.message,
    start: t.sample.start,
    surprise: t.surprise,
    promises: t.promises,
    song: t.sample.song,
    photos: t.sample.art.map(([e, c], i) => samplePhoto(e, c, i))
  };
}
async function qrSvg(url, size = 190) {
  try {
    return await import_qrcode.default.toString(url, { type: "svg", margin: 1, width: size, color: { dark: "#2b1622", light: "#ffffff" } });
  } catch (e) {
    return "";
  }
}
function notFound() {
  return layout({
    title: "\u0627\u0644\u0635\u0641\u062D\u0629 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F\u0629 \xB7 " + SITE.brand,
    body: `<section><div class="wrap center" style="padding:60px 0">
      <h1>\u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0647\u0646\u0627</h1><p style="color:var(--ink-soft)">\u0627\u0644\u0644\u064A\u0646\u0643 \u0627\u0644\u0644\u064A \u0628\u062A\u062F\u0648\u0631 \u0639\u0644\u064A\u0647 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F \u0623\u0648 \u0627\u062A\u063A\u064A\u0631.</p>
      <a class="btn" href="/">\u0627\u0631\u062C\u0639 \u0644\u0644\u0631\u0626\u064A\u0633\u064A\u0629</a></div></section>`
  });
}
function preparingPage(slug, w) {
  const next = "/g/" + slug + "?w=" + (w + 1);
  return layout({
    title: "\u0627\u0644\u0647\u062F\u064A\u0629 \u0628\u062A\u062A\u062C\u0647\u0632 \xB7 " + SITE.brand,
    body: `<section><div class="wrap center" style="padding:64px 0;max-width:520px">
      <div style="font-size:44px">\u2709</div>
      <h1>\u0627\u0644\u0647\u062F\u064A\u0629 \u0628\u062A\u062A\u062C\u0647\u0632</h1>
      <p style="color:var(--ink-soft)">\u0644\u062D\u0638\u0629 \u0648\u0627\u062D\u062F\u0629 \u0628\u0633\u060C \u0627\u0644\u0635\u0641\u062D\u0629 \u0647\u062A\u0641\u062A\u062D \u0644\u0648\u062D\u062F\u0647\u0627.</p>
      <div style="height:6px;border-radius:99px;background:#f0e2dc;overflow:hidden;margin-top:18px">
        <div style="height:100%;width:40%;background:var(--rose);animation:mlbar 1.2s ease-in-out infinite alternate"></div>
      </div>
      <style>@keyframes mlbar{from{transform:translateX(-40%)}to{transform:translateX(160%)}}</style>
    </div></section>`,
    head: '<meta http-equiv="refresh" content="3;url=' + next + '">'
  });
}
async function createGift(request, env, origin) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ error: "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u0634 \u0645\u0638\u0628\u0648\u0637\u0629." }, 400);
  }
  const s = (v, n) => String(v == null ? "" : v).trim().slice(0, n);
  const tpl = themeByKey(s(body.template, 20)).key;
  const toName = s(body.toName, 40);
  const fromName = s(body.fromName, 40) || "\u062D\u062F \u0628\u064A\u062D\u0628\u0643";
  const message = s(body.message, 1500);
  const start = /^\d{4}-\d{2}-\d{2}$/.test(String(body.start)) ? body.start : "";
  const password = String(body.password || "");
  if (!toName) return json({ error: "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u0644\u0645." }, 400);
  if (message.length < 4) return json({ error: "\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0642\u0635\u064A\u0631\u0629 \u062C\u062F\u064B\u0627." }, 400);
  if (!start) return json({ error: "\u0627\u062E\u062A\u0627\u0631 \u062A\u0627\u0631\u064A\u062E \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u062D\u0643\u0627\u064A\u0629." }, 400);
  if (password.length < 4) return json({ error: "\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0627\u0632\u0645 4 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644." }, 400);
  const photosIn = Array.isArray(body.photos) ? body.photos : [];
  const photos = [];
  let bytes = 0;
  for (const ph of photosIn.slice(0, 10)) {
    const v = String(ph || "");
    if (!/^data:image\/(jpeg|png|webp);base64,/.test(v)) continue;
    bytes += v.length;
    photos.push(v);
  }
  if (bytes > 9 * 1024 * 1024) return json({ error: "\u0627\u0644\u0635\u0648\u0631 \u0643\u0628\u064A\u0631\u0629 \u0623\u0648\u064A\u060C \u0642\u0644\u0644 \u0639\u062F\u062F \u0627\u0644\u0635\u0648\u0631 \u0648\u062C\u0631\u0628 \u062A\u0627\u0646\u064A." }, 413);
  const songRaw = s(body.song, 300);
  let song = { type: "none", value: "" };
  if (songRaw) {
    const yt = songRaw.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
    if (yt) song = { type: "youtube", value: yt[1] };
    else if (/^https?:\/\//.test(songRaw)) song = { type: "audio", value: songRaw };
    else return json({ error: "\u0644\u064A\u0646\u0643 \u0627\u0644\u0623\u063A\u0646\u064A\u0629 \u0645\u0634 \u0645\u0641\u0647\u0648\u0645. \u062D\u0637 \u0644\u064A\u0646\u0643 \u064A\u0648\u062A\u064A\u0648\u0628 \u0623\u0648 \u0645\u0644\u0641 \u0635\u0648\u062A\u064A." }, 400);
  }
  const st = await getStore(env);
  if (st) {
    const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "x";
    const rlKey = "rl:" + ip.split(",")[0] + ":" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 13);
    const n = Number(await st.get(rlKey) || 0);
    if (n > 25) return json({ error: "\u062C\u0631\u0628\u062A \u062A\u0639\u0645\u0644 \u0647\u062F\u0627\u064A\u0627 \u0643\u062A\u064A\u0631 \u062F\u0644\u0648\u0642\u062A\u064A\u060C \u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629 \u0648\u062C\u0631\u0628 \u062A\u0627\u0646\u064A." }, 429);
    Promise.resolve().then(() => st.put(rlKey, String(n + 1), { expirationTtl: 3600 })).catch(() => {
    });
  }
  const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await hashPassword(password, salt);
  const slug = slugify(7);
  const gift = {
    slug,
    template: tpl,
    fromName,
    toName,
    message,
    start,
    surprise: s(body.surprise, 160),
    promises: (Array.isArray(body.promises) ? body.promises : []).map((x) => s(x, 120)).filter(Boolean).slice(0, 8),
    song,
    photos,
    pass: { salt, hash },
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  if (!st) return json({ error: "\u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0645\u0634 \u0645\u062A\u0627\u062D \u062F\u0644\u0648\u0642\u062A\u064A." }, 503);
  const record = JSON.stringify(gift);
  if (st.putAsync) st.putAsync("gift:" + slug, record);
  else await st.put("gift:" + slug, record);
  const link = origin + "/g/" + slug;
  return json({ slug, url: link, qr: await qrSvg(link) });
}
var app_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const secret = env.SESSION_SECRET || "minnilek-dev-secret";
    const origin = url.origin;
    try {
      if (request.method === "GET" && path === "/") return html(homePage());
      if (request.method === "GET" && path === "/demo") return html(demoPage());
      if (request.method === "GET" && path.startsWith("/demo/")) {
        const key = path.slice(6);
        if (!THEMES.some((t) => t.key === key)) return html(notFound(), 404);
        return html(giftPage({ gift: demoGift(key), url: origin + "/demo/" + key, demo: true }));
      }
      if (request.method === "GET" && path === "/new") return html(builderPage());
      if (request.method === "GET" && path === "/new-order") {
        const sel = url.searchParams.get("package") || "plus";
        return html(startPage(["basic", "plus", "full"].includes(sel) ? sel : "plus"));
      }
      const store = cached(await getStore(env));
      if (request.method === "POST" && path === "/api/order/start") {
        let body;
        try {
          body = await request.json();
        } catch (e) {
          return json({ error: "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u0634 \u0645\u0638\u0628\u0648\u0637\u0629." }, 400);
        }
        if (!store) return json({ error: "\u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0645\u0634 \u0645\u062A\u0627\u062D \u062F\u0644\u0648\u0642\u062A\u064A." }, 503);
        const r = await startOrder(store, body, origin, env);
        if (r.error) return json(r, 400);
        return json(r);
      }
      const pay = path.match(/^\/pay\/(ML-[A-Z0-9]{4,8})$/);
      if (pay && request.method === "GET") {
        const o = await getOrder(store, pay[1]);
        if (!o) return html(notFound(), 404);
        const t = url.searchParams.get("t") || "";
        if (t !== o.token) return html(notFound(), 403);
        return html(payPage(o, t));
      }
      const pr = path.match(/^\/api\/order\/(ML-[A-Z0-9]{4,8})\/proof$/);
      if (pr && request.method === "POST") {
        let body;
        try {
          body = await request.json();
        } catch (e) {
          return json({ error: "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u0634 \u0645\u0638\u0628\u0648\u0637\u0629." }, 400);
        }
        const r = await saveProof(store, pr[1], body, origin, env);
        if (r.error) return json({ error: r.error }, r.code || 400);
        return json(r);
      }
      const st = path.match(/^\/o\/(ML-[A-Z0-9]{4,8})$/);
      if (st && request.method === "GET") {
        const o = await getOrder(store, st[1]);
        if (!o) return html(notFound(), 404);
        const t = url.searchParams.get("t") || "";
        if (t !== o.token) return html(notFound(), 403);
        return html(statusPage(o, t));
      }
      const apiAct = path.match(/^\/api\/admin\/orders\/(ML-[A-Z0-9]{4,8})\/(confirm|reject)$/);
      if (apiAct && request.method === "POST") {
        const tok = request.headers.get("x-admin-token") || "";
        if (!env.ADMIN_API_TOKEN || tok !== env.ADMIN_API_TOKEN) return json({ ok: false, error: "unauthorized" }, 401);
        let reason = "";
        try {
          const ct = request.headers.get("content-type") || "";
          if (ct.includes("application/json")) {
            const b = await request.json();
            reason = String(b && b.reason || "").slice(0, 160);
          } else {
            const f = new URLSearchParams(await request.text());
            reason = String(f.get("reason") || "").slice(0, 160);
          }
        } catch (e) {
        }
        const before = await getOrder(store, apiAct[1]);
        if (!before) return json({ ok: false, error: "order_not_found" }, 404);
        if (apiAct[2] === "confirm") {
          if (!before.proof) return json({ ok: false, error: "no_proof", status: before.status }, 409);
          const o2 = await setStatus(store, apiAct[1], "paid");
          return json({ ok: !!o2, code: apiAct[1], status: o2 ? o2.status : before.status });
        }
        const o = await setStatus(store, apiAct[1], "rejected", reason || "\u0645\u0634 \u0642\u0627\u062F\u0631\u064A\u0646 \u0646\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u062A\u062D\u0648\u064A\u0644");
        return json({ ok: !!o, code: apiAct[1], status: o ? o.status : before.status });
      }
      if (path === "/admin" || path === "/admin/orders") {
        if (!await adminOk(request.headers.get("cookie"), secret)) return html(adminLoginPage(url.searchParams.get("e") ? "\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0645\u0634 \u0635\u062D." : ""));
        const list = await listOrders(store);
        return html(adminListPage(list, countByStatus(list)));
      }
      if (request.method === "POST" && path === "/admin/login") {
        const form = new URLSearchParams(await request.text());
        const h = await sha256hex(String(form.get("password") || ""));
        if (h !== ADMIN_HASH) return redirect("/admin?e=1");
        return redirect("/admin/orders", { "set-cookie": await adminCookie(secret) });
      }
      if (request.method === "POST" && path === "/admin/logout") {
        return redirect("/admin", { "set-cookie": "ml_admin=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax" });
      }
      const ad = path.match(/^\/admin\/order\/(ML-[A-Z0-9]{4,8})$/);
      if (ad && request.method === "GET") {
        if (!await adminOk(request.headers.get("cookie"), secret)) return redirect("/admin");
        const o = await getOrder(store, ad[1]);
        if (!o) return html(notFound(), 404);
        return html(adminDetailPage(o));
      }
      const act = path.match(/^\/admin\/order\/(ML-[A-Z0-9]{4,8})\/(confirm|reject)$/);
      if (act && request.method === "POST") {
        if (!await adminOk(request.headers.get("cookie"), secret)) return redirect("/admin");
        if (act[2] === "confirm") await setStatus(store, act[1], "paid");
        else {
          const form = new URLSearchParams(await request.text());
          const reason = String(form.get("reason") || "").trim().slice(0, 160) || "\u0645\u0634 \u0642\u0627\u062F\u0631\u064A\u0646 \u0646\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u062A\u062D\u0648\u064A\u0644";
          await setStatus(store, act[1], "rejected", reason);
        }
        return redirect("/admin/order/" + act[1]);
      }
      const pf = path.match(/^\/admin\/proof\/(ML-[A-Z0-9]{4,8})$/);
      if (pf && request.method === "GET") {
        if (!await adminOk(request.headers.get("cookie"), secret)) return redirect("/admin");
        const img = await proofImage(store, pf[1]);
        if (!img) return new Response("", { status: 404 });
        const m2 = img.match(/^data:(image\/[a-z]+);base64,(.*)$/);
        if (!m2) return new Response("", { status: 404 });
        const bin = Uint8Array.from(atob(m2[2]), (c) => c.charCodeAt(0));
        return new Response(bin, { headers: { "content-type": m2[1], "cache-control": "no-store" } });
      }
      if (request.method === "POST" && path === "/api/gift") return await createGift(request, env, origin);
      const rdy = path.match(/^\/api\/gift\/([a-z0-9]{4,16})\/ready$/);
      if (rdy) {
        const stR = await getStore(env);
        const rawR = stR ? await stR.get("gift:" + rdy[1]) : null;
        return json({ ready: !!rawR }, 200, { "cache-control": "no-store" });
      }
      const m = path.match(/^\/g\/([a-z0-9]{4,16})$/);
      if (m) {
        const slug = m[1];
        const st2 = await getStore(env);
        const raw = st2 ? await st2.get("gift:" + slug) : null;
        if (!raw) {
          const w = Number(url.searchParams.get("w") || 0);
          if (w >= 10) return html(notFound(), 404);
          return html(preparingPage(slug, w));
        }
        const gift = JSON.parse(raw);
        const ok = await validSession(slug, request.headers.get("cookie"), secret);
        if (!ok) return html(gatePage({ theme: gift.template, toName: gift.toName, slug }));
        const link = origin + "/g/" + slug;
        return html(giftPage({ gift, url: link, qr: await qrSvg(link, 170) }));
      }
      const u = path.match(/^\/g\/([a-z0-9]{4,16})\/unlock$/);
      if (u && request.method === "POST") {
        const slug = u[1];
        const st2 = await getStore(env);
        const raw = st2 ? await st2.get("gift:" + slug) : null;
        if (!raw) return html(notFound(), 404);
        const gift = JSON.parse(raw);
        const form = new URLSearchParams(await request.text());
        const pass = String(form.get("password") || "");
        const h = await hashPassword(pass, gift.pass.salt);
        if (h !== gift.pass.hash) {
          return html(gatePage({ theme: gift.template, toName: gift.toName, slug, error: "\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0645\u0634 \u0635\u062D\u060C \u062C\u0631\u0628 \u062A\u0627\u0646\u064A." }), 401);
        }
        const c = await sessionCookie(slug, secret);
        return new Response(null, {
          status: 303,
          headers: {
            location: "/g/" + slug,
            "set-cookie": `${c.name}=${encodeURIComponent(c.value)}; Path=/g/${slug}; Max-Age=604800; HttpOnly; Secure; SameSite=Lax`
          }
        });
      }
      const q = path.match(/^\/g\/([a-z0-9]{4,16})\/qr\.svg$/);
      if (q) {
        const svg = await qrSvg(origin + "/g/" + q[1], 240);
        return new Response(svg, { headers: { "content-type": "image/svg+xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
      }
      if (path === "/robots.txt") return new Response("User-agent: *\nDisallow: /g/\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
      if (path === "/healthz") return json({ ok: true, orders: true, kind: env.GITHUB_TOKEN && env.GIFTS_REPO ? "github" : env.GIFTS ? "kv" : env.HF_TOKEN ? "hf" : env.NETLIFY_BLOBS ? "blobs" : "none", gh: !!env.GITHUB_TOKEN, repo: !!env.GIFTS_REPO });
      return html(notFound(), 404);
    } catch (err) {
      try {
        console.error("worker error:", err && err.stack || String(err));
      } catch (e) {
      }
      return new Response("\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629 \u0645\u0624\u0642\u062A\u0629. \u062C\u0631\u0628 \u062A\u062D\u062F\u0651\u062B \u0627\u0644\u0635\u0641\u062D\u0629.", { status: 500, headers: { "content-type": "text/plain; charset=utf-8" } });
    }
  }
};
export {
  app_default as default
};
