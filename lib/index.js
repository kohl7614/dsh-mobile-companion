import { createRequire as __dshmcCreateRequire } from 'node:module';
const require = __dshmcCreateRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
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

// node_modules/ms/index.js
var require_ms = __commonJS({
  "node_modules/ms/index.js"(exports, module) {
    var s = 1e3;
    var m = s * 60;
    var h = m * 60;
    var d = h * 24;
    var w = d * 7;
    var y = d * 365.25;
    module.exports = function(val, options) {
      options = options || {};
      var type = typeof val;
      if (type === "string" && val.length > 0) {
        return parse(val);
      } else if (type === "number" && isFinite(val)) {
        return options.long ? fmtLong(val) : fmtShort(val);
      }
      throw new Error(
        "val is not a non-empty string or a valid number. val=" + JSON.stringify(val)
      );
    };
    function parse(str) {
      str = String(str);
      if (str.length > 100) {
        return;
      }
      var match = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        str
      );
      if (!match) {
        return;
      }
      var n = parseFloat(match[1]);
      var type = (match[2] || "ms").toLowerCase();
      switch (type) {
        case "years":
        case "year":
        case "yrs":
        case "yr":
        case "y":
          return n * y;
        case "weeks":
        case "week":
        case "w":
          return n * w;
        case "days":
        case "day":
        case "d":
          return n * d;
        case "hours":
        case "hour":
        case "hrs":
        case "hr":
        case "h":
          return n * h;
        case "minutes":
        case "minute":
        case "mins":
        case "min":
        case "m":
          return n * m;
        case "seconds":
        case "second":
        case "secs":
        case "sec":
        case "s":
          return n * s;
        case "milliseconds":
        case "millisecond":
        case "msecs":
        case "msec":
        case "ms":
          return n;
        default:
          return void 0;
      }
    }
    function fmtShort(ms) {
      var msAbs = Math.abs(ms);
      if (msAbs >= d) {
        return Math.round(ms / d) + "d";
      }
      if (msAbs >= h) {
        return Math.round(ms / h) + "h";
      }
      if (msAbs >= m) {
        return Math.round(ms / m) + "m";
      }
      if (msAbs >= s) {
        return Math.round(ms / s) + "s";
      }
      return ms + "ms";
    }
    function fmtLong(ms) {
      var msAbs = Math.abs(ms);
      if (msAbs >= d) {
        return plural(ms, msAbs, d, "day");
      }
      if (msAbs >= h) {
        return plural(ms, msAbs, h, "hour");
      }
      if (msAbs >= m) {
        return plural(ms, msAbs, m, "minute");
      }
      if (msAbs >= s) {
        return plural(ms, msAbs, s, "second");
      }
      return ms + " ms";
    }
    function plural(ms, msAbs, n, name) {
      var isPlural = msAbs >= n * 1.5;
      return Math.round(ms / n) + " " + name + (isPlural ? "s" : "");
    }
  }
});

// node_modules/debug/src/common.js
var require_common = __commonJS({
  "node_modules/debug/src/common.js"(exports, module) {
    function setup(env) {
      createDebug3.debug = createDebug3;
      createDebug3.default = createDebug3;
      createDebug3.coerce = coerce;
      createDebug3.disable = disable;
      createDebug3.enable = enable;
      createDebug3.enabled = enabled;
      createDebug3.humanize = require_ms();
      createDebug3.destroy = destroy;
      Object.keys(env).forEach((key) => {
        createDebug3[key] = env[key];
      });
      createDebug3.names = [];
      createDebug3.skips = [];
      createDebug3.formatters = {};
      function selectColor(namespace) {
        let hash = 0;
        for (let i = 0; i < namespace.length; i++) {
          hash = (hash << 5) - hash + namespace.charCodeAt(i);
          hash |= 0;
        }
        return createDebug3.colors[Math.abs(hash) % createDebug3.colors.length];
      }
      createDebug3.selectColor = selectColor;
      function createDebug3(namespace) {
        let prevTime;
        let enableOverride = null;
        let namespacesCache;
        let enabledCache;
        function debug3(...args) {
          if (!debug3.enabled) {
            return;
          }
          const self = debug3;
          const curr = Number(/* @__PURE__ */ new Date());
          const ms = curr - (prevTime || curr);
          self.diff = ms;
          self.prev = prevTime;
          self.curr = curr;
          prevTime = curr;
          args[0] = createDebug3.coerce(args[0]);
          if (typeof args[0] !== "string") {
            args.unshift("%O");
          }
          let index = 0;
          args[0] = args[0].replace(/%([a-zA-Z%])/g, (match, format) => {
            if (match === "%%") {
              return "%";
            }
            index++;
            const formatter = createDebug3.formatters[format];
            if (typeof formatter === "function") {
              const val = args[index];
              match = formatter.call(self, val);
              args.splice(index, 1);
              index--;
            }
            return match;
          });
          createDebug3.formatArgs.call(self, args);
          const logFn = self.log || createDebug3.log;
          logFn.apply(self, args);
        }
        debug3.namespace = namespace;
        debug3.useColors = createDebug3.useColors();
        debug3.color = createDebug3.selectColor(namespace);
        debug3.extend = extend;
        debug3.destroy = createDebug3.destroy;
        Object.defineProperty(debug3, "enabled", {
          enumerable: true,
          configurable: false,
          get: () => {
            if (enableOverride !== null) {
              return enableOverride;
            }
            if (namespacesCache !== createDebug3.namespaces) {
              namespacesCache = createDebug3.namespaces;
              enabledCache = createDebug3.enabled(namespace);
            }
            return enabledCache;
          },
          set: (v) => {
            enableOverride = v;
          }
        });
        if (typeof createDebug3.init === "function") {
          createDebug3.init(debug3);
        }
        return debug3;
      }
      function extend(namespace, delimiter) {
        const newDebug = createDebug3(this.namespace + (typeof delimiter === "undefined" ? ":" : delimiter) + namespace);
        newDebug.log = this.log;
        return newDebug;
      }
      function enable(namespaces) {
        createDebug3.save(namespaces);
        createDebug3.namespaces = namespaces;
        createDebug3.names = [];
        createDebug3.skips = [];
        const split = (typeof namespaces === "string" ? namespaces : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
        for (const ns of split) {
          if (ns[0] === "-") {
            createDebug3.skips.push(ns.slice(1));
          } else {
            createDebug3.names.push(ns);
          }
        }
      }
      function matchesTemplate(search, template) {
        let searchIndex = 0;
        let templateIndex = 0;
        let starIndex = -1;
        let matchIndex = 0;
        while (searchIndex < search.length) {
          if (templateIndex < template.length && (template[templateIndex] === search[searchIndex] || template[templateIndex] === "*")) {
            if (template[templateIndex] === "*") {
              starIndex = templateIndex;
              matchIndex = searchIndex;
              templateIndex++;
            } else {
              searchIndex++;
              templateIndex++;
            }
          } else if (starIndex !== -1) {
            templateIndex = starIndex + 1;
            matchIndex++;
            searchIndex = matchIndex;
          } else {
            return false;
          }
        }
        while (templateIndex < template.length && template[templateIndex] === "*") {
          templateIndex++;
        }
        return templateIndex === template.length;
      }
      function disable() {
        const namespaces = [
          ...createDebug3.names,
          ...createDebug3.skips.map((namespace) => "-" + namespace)
        ].join(",");
        createDebug3.enable("");
        return namespaces;
      }
      function enabled(name) {
        for (const skip of createDebug3.skips) {
          if (matchesTemplate(name, skip)) {
            return false;
          }
        }
        for (const ns of createDebug3.names) {
          if (matchesTemplate(name, ns)) {
            return true;
          }
        }
        return false;
      }
      function coerce(val) {
        if (val instanceof Error) {
          return val.stack || val.message;
        }
        return val;
      }
      function destroy() {
        console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
      }
      createDebug3.enable(createDebug3.load());
      return createDebug3;
    }
    module.exports = setup;
  }
});

// node_modules/debug/src/browser.js
var require_browser = __commonJS({
  "node_modules/debug/src/browser.js"(exports, module) {
    exports.formatArgs = formatArgs;
    exports.save = save;
    exports.load = load;
    exports.useColors = useColors;
    exports.storage = localstorage();
    exports.destroy = /* @__PURE__ */ (() => {
      let warned = false;
      return () => {
        if (!warned) {
          warned = true;
          console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
        }
      };
    })();
    exports.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function useColors() {
      if (typeof window !== "undefined" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) {
        return true;
      }
      if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
        return false;
      }
      let m;
      return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
      typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator !== "undefined" && navigator.userAgent && (m = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(m[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
      typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function formatArgs(args) {
      args[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + args[0] + (this.useColors ? "%c " : " ") + "+" + module.exports.humanize(this.diff);
      if (!this.useColors) {
        return;
      }
      const c = "color: " + this.color;
      args.splice(1, 0, c, "color: inherit");
      let index = 0;
      let lastC = 0;
      args[0].replace(/%[a-zA-Z%]/g, (match) => {
        if (match === "%%") {
          return;
        }
        index++;
        if (match === "%c") {
          lastC = index;
        }
      });
      args.splice(lastC, 0, c);
    }
    exports.log = console.debug || console.log || (() => {
    });
    function save(namespaces) {
      try {
        if (namespaces) {
          exports.storage.setItem("debug", namespaces);
        } else {
          exports.storage.removeItem("debug");
        }
      } catch (error) {
      }
    }
    function load() {
      let r;
      try {
        r = exports.storage.getItem("debug") || exports.storage.getItem("DEBUG");
      } catch (error) {
      }
      if (!r && typeof process !== "undefined" && "env" in process) {
        r = process.env.DEBUG;
      }
      return r;
    }
    function localstorage() {
      try {
        return localStorage;
      } catch (error) {
      }
    }
    module.exports = require_common()(exports);
    var { formatters } = module.exports;
    formatters.j = function(v) {
      try {
        return JSON.stringify(v);
      } catch (error) {
        return "[UnexpectedJSONParseError]: " + error.message;
      }
    };
  }
});

// node_modules/debug/src/node.js
var require_node = __commonJS({
  "node_modules/debug/src/node.js"(exports, module) {
    var tty = __require("tty");
    var util = __require("util");
    exports.init = init;
    exports.log = log;
    exports.formatArgs = formatArgs;
    exports.save = save;
    exports.load = load;
    exports.useColors = useColors;
    exports.destroy = util.deprecate(
      () => {
      },
      "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
    );
    exports.colors = [6, 2, 3, 4, 5, 1];
    try {
      const supportsColor = __require("supports-color");
      if (supportsColor && (supportsColor.stderr || supportsColor).level >= 2) {
        exports.colors = [
          20,
          21,
          26,
          27,
          32,
          33,
          38,
          39,
          40,
          41,
          42,
          43,
          44,
          45,
          56,
          57,
          62,
          63,
          68,
          69,
          74,
          75,
          76,
          77,
          78,
          79,
          80,
          81,
          92,
          93,
          98,
          99,
          112,
          113,
          128,
          129,
          134,
          135,
          148,
          149,
          160,
          161,
          162,
          163,
          164,
          165,
          166,
          167,
          168,
          169,
          170,
          171,
          172,
          173,
          178,
          179,
          184,
          185,
          196,
          197,
          198,
          199,
          200,
          201,
          202,
          203,
          204,
          205,
          206,
          207,
          208,
          209,
          214,
          215,
          220,
          221
        ];
      }
    } catch (error) {
    }
    exports.inspectOpts = Object.keys(process.env).filter((key) => {
      return /^debug_/i.test(key);
    }).reduce((obj, key) => {
      const prop = key.substring(6).toLowerCase().replace(/_([a-z])/g, (_, k) => {
        return k.toUpperCase();
      });
      let val = process.env[key];
      if (/^(yes|on|true|enabled)$/i.test(val)) {
        val = true;
      } else if (/^(no|off|false|disabled)$/i.test(val)) {
        val = false;
      } else if (val === "null") {
        val = null;
      } else {
        val = Number(val);
      }
      obj[prop] = val;
      return obj;
    }, {});
    function useColors() {
      return "colors" in exports.inspectOpts ? Boolean(exports.inspectOpts.colors) : tty.isatty(process.stderr.fd);
    }
    function formatArgs(args) {
      const { namespace: name, useColors: useColors2 } = this;
      if (useColors2) {
        const c = this.color;
        const colorCode = "\x1B[3" + (c < 8 ? c : "8;5;" + c);
        const prefix = `  ${colorCode};1m${name} \x1B[0m`;
        args[0] = prefix + args[0].split("\n").join("\n" + prefix);
        args.push(colorCode + "m+" + module.exports.humanize(this.diff) + "\x1B[0m");
      } else {
        args[0] = getDate() + name + " " + args[0];
      }
    }
    function getDate() {
      if (exports.inspectOpts.hideDate) {
        return "";
      }
      return (/* @__PURE__ */ new Date()).toISOString() + " ";
    }
    function log(...args) {
      return process.stderr.write(util.formatWithOptions(exports.inspectOpts, ...args) + "\n");
    }
    function save(namespaces) {
      if (namespaces) {
        process.env.DEBUG = namespaces;
      } else {
        delete process.env.DEBUG;
      }
    }
    function load() {
      return process.env.DEBUG;
    }
    function init(debug3) {
      debug3.inspectOpts = {};
      const keys = Object.keys(exports.inspectOpts);
      for (let i = 0; i < keys.length; i++) {
        debug3.inspectOpts[keys[i]] = exports.inspectOpts[keys[i]];
      }
    }
    module.exports = require_common()(exports);
    var { formatters } = module.exports;
    formatters.o = function(v) {
      this.inspectOpts.colors = this.useColors;
      return util.inspect(v, this.inspectOpts).split("\n").map((str) => str.trim()).join(" ");
    };
    formatters.O = function(v) {
      this.inspectOpts.colors = this.useColors;
      return util.inspect(v, this.inspectOpts);
    };
  }
});

// node_modules/debug/src/index.js
var require_src = __commonJS({
  "node_modules/debug/src/index.js"(exports, module) {
    if (typeof process === "undefined" || process.type === "renderer" || process.browser === true || process.__nwjs) {
      module.exports = require_browser();
    } else {
      module.exports = require_node();
    }
  }
});

// node_modules/bn.js/lib/bn.js
var require_bn = __commonJS({
  "node_modules/bn.js/lib/bn.js"(exports, module) {
    (function(module2, exports2) {
      "use strict";
      function assert2(val, msg) {
        if (!val) throw new Error(msg || "Assertion failed");
      }
      function inherits(ctor, superCtor) {
        ctor.super_ = superCtor;
        var TempCtor = function() {
        };
        TempCtor.prototype = superCtor.prototype;
        ctor.prototype = new TempCtor();
        ctor.prototype.constructor = ctor;
      }
      function BN(number, base, endian) {
        if (BN.isBN(number)) {
          return number;
        }
        this.negative = 0;
        this.words = null;
        this.length = 0;
        this.red = null;
        if (number !== null) {
          if (base === "le" || base === "be") {
            endian = base;
            base = 10;
          }
          this._init(number || 0, base || 10, endian || "be");
        }
      }
      if (typeof module2 === "object") {
        module2.exports = BN;
      } else {
        exports2.BN = BN;
      }
      BN.BN = BN;
      BN.wordSize = 26;
      var Buffer2;
      try {
        if (typeof window !== "undefined" && typeof window.Buffer !== "undefined") {
          Buffer2 = window.Buffer;
        } else {
          Buffer2 = __require("buffer").Buffer;
        }
      } catch (e) {
      }
      BN.isBN = function isBN(num) {
        if (num instanceof BN) {
          return true;
        }
        return num !== null && typeof num === "object" && num.constructor.wordSize === BN.wordSize && Array.isArray(num.words);
      };
      BN.max = function max(left, right) {
        if (left.cmp(right) > 0) return left;
        return right;
      };
      BN.min = function min(left, right) {
        if (left.cmp(right) < 0) return left;
        return right;
      };
      BN.prototype._init = function init(number, base, endian) {
        if (typeof number === "number") {
          return this._initNumber(number, base, endian);
        }
        if (typeof number === "object") {
          return this._initArray(number, base, endian);
        }
        if (base === "hex") {
          base = 16;
        }
        assert2(base === (base | 0) && base >= 2 && base <= 36);
        number = number.toString().replace(/\s+/g, "");
        var start = 0;
        if (number[0] === "-") {
          start++;
          this.negative = 1;
        }
        if (start < number.length) {
          if (base === 16) {
            this._parseHex(number, start, endian);
          } else {
            this._parseBase(number, base, start);
            if (endian === "le") {
              this._initArray(this.toArray(), base, endian);
            }
          }
        }
      };
      BN.prototype._initNumber = function _initNumber(number, base, endian) {
        if (number < 0) {
          this.negative = 1;
          number = -number;
        }
        if (number < 67108864) {
          this.words = [number & 67108863];
          this.length = 1;
        } else if (number < 4503599627370496) {
          this.words = [
            number & 67108863,
            number / 67108864 & 67108863
          ];
          this.length = 2;
        } else {
          assert2(number < 9007199254740992);
          this.words = [
            number & 67108863,
            number / 67108864 & 67108863,
            1
          ];
          this.length = 3;
        }
        if (endian !== "le") return;
        this._initArray(this.toArray(), base, endian);
      };
      BN.prototype._initArray = function _initArray(number, base, endian) {
        assert2(typeof number.length === "number");
        if (number.length <= 0) {
          this.words = [0];
          this.length = 1;
          return this;
        }
        this.length = Math.ceil(number.length / 3);
        this.words = new Array(this.length);
        for (var i = 0; i < this.length; i++) {
          this.words[i] = 0;
        }
        var j, w;
        var off = 0;
        if (endian === "be") {
          for (i = number.length - 1, j = 0; i >= 0; i -= 3) {
            w = number[i] | number[i - 1] << 8 | number[i - 2] << 16;
            this.words[j] |= w << off & 67108863;
            this.words[j + 1] = w >>> 26 - off & 67108863;
            off += 24;
            if (off >= 26) {
              off -= 26;
              j++;
            }
          }
        } else if (endian === "le") {
          for (i = 0, j = 0; i < number.length; i += 3) {
            w = number[i] | number[i + 1] << 8 | number[i + 2] << 16;
            this.words[j] |= w << off & 67108863;
            this.words[j + 1] = w >>> 26 - off & 67108863;
            off += 24;
            if (off >= 26) {
              off -= 26;
              j++;
            }
          }
        }
        return this.strip();
      };
      function parseHex4Bits(string, index) {
        var c = string.charCodeAt(index);
        if (c >= 65 && c <= 70) {
          return c - 55;
        } else if (c >= 97 && c <= 102) {
          return c - 87;
        } else {
          return c - 48 & 15;
        }
      }
      function parseHexByte(string, lowerBound, index) {
        var r = parseHex4Bits(string, index);
        if (index - 1 >= lowerBound) {
          r |= parseHex4Bits(string, index - 1) << 4;
        }
        return r;
      }
      BN.prototype._parseHex = function _parseHex(number, start, endian) {
        this.length = Math.ceil((number.length - start) / 6);
        this.words = new Array(this.length);
        for (var i = 0; i < this.length; i++) {
          this.words[i] = 0;
        }
        var off = 0;
        var j = 0;
        var w;
        if (endian === "be") {
          for (i = number.length - 1; i >= start; i -= 2) {
            w = parseHexByte(number, start, i) << off;
            this.words[j] |= w & 67108863;
            if (off >= 18) {
              off -= 18;
              j += 1;
              this.words[j] |= w >>> 26;
            } else {
              off += 8;
            }
          }
        } else {
          var parseLength = number.length - start;
          for (i = parseLength % 2 === 0 ? start + 1 : start; i < number.length; i += 2) {
            w = parseHexByte(number, start, i) << off;
            this.words[j] |= w & 67108863;
            if (off >= 18) {
              off -= 18;
              j += 1;
              this.words[j] |= w >>> 26;
            } else {
              off += 8;
            }
          }
        }
        this.strip();
      };
      function parseBase(str, start, end, mul) {
        var r = 0;
        var len = Math.min(str.length, end);
        for (var i = start; i < len; i++) {
          var c = str.charCodeAt(i) - 48;
          r *= mul;
          if (c >= 49) {
            r += c - 49 + 10;
          } else if (c >= 17) {
            r += c - 17 + 10;
          } else {
            r += c;
          }
        }
        return r;
      }
      BN.prototype._parseBase = function _parseBase(number, base, start) {
        this.words = [0];
        this.length = 1;
        for (var limbLen = 0, limbPow = 1; limbPow <= 67108863; limbPow *= base) {
          limbLen++;
        }
        limbLen--;
        limbPow = limbPow / base | 0;
        var total = number.length - start;
        var mod = total % limbLen;
        var end = Math.min(total, total - mod) + start;
        var word = 0;
        for (var i = start; i < end; i += limbLen) {
          word = parseBase(number, i, i + limbLen, base);
          this.imuln(limbPow);
          if (this.words[0] + word < 67108864) {
            this.words[0] += word;
          } else {
            this._iaddn(word);
          }
        }
        if (mod !== 0) {
          var pow = 1;
          word = parseBase(number, i, number.length, base);
          for (i = 0; i < mod; i++) {
            pow *= base;
          }
          this.imuln(pow);
          if (this.words[0] + word < 67108864) {
            this.words[0] += word;
          } else {
            this._iaddn(word);
          }
        }
        this.strip();
      };
      BN.prototype.copy = function copy(dest) {
        dest.words = new Array(this.length);
        for (var i = 0; i < this.length; i++) {
          dest.words[i] = this.words[i];
        }
        dest.length = this.length;
        dest.negative = this.negative;
        dest.red = this.red;
      };
      BN.prototype.clone = function clone() {
        var r = new BN(null);
        this.copy(r);
        return r;
      };
      BN.prototype._expand = function _expand(size) {
        while (this.length < size) {
          this.words[this.length++] = 0;
        }
        return this;
      };
      BN.prototype.strip = function strip() {
        while (this.length > 1 && this.words[this.length - 1] === 0) {
          this.length--;
        }
        return this._normSign();
      };
      BN.prototype._normSign = function _normSign() {
        if (this.length === 1 && this.words[0] === 0) {
          this.negative = 0;
        }
        return this;
      };
      BN.prototype.inspect = function inspect() {
        return (this.red ? "<BN-R: " : "<BN: ") + this.toString(16) + ">";
      };
      var zeros = [
        "",
        "0",
        "00",
        "000",
        "0000",
        "00000",
        "000000",
        "0000000",
        "00000000",
        "000000000",
        "0000000000",
        "00000000000",
        "000000000000",
        "0000000000000",
        "00000000000000",
        "000000000000000",
        "0000000000000000",
        "00000000000000000",
        "000000000000000000",
        "0000000000000000000",
        "00000000000000000000",
        "000000000000000000000",
        "0000000000000000000000",
        "00000000000000000000000",
        "000000000000000000000000",
        "0000000000000000000000000"
      ];
      var groupSizes = [
        0,
        0,
        25,
        16,
        12,
        11,
        10,
        9,
        8,
        8,
        7,
        7,
        7,
        7,
        6,
        6,
        6,
        6,
        6,
        6,
        6,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5
      ];
      var groupBases = [
        0,
        0,
        33554432,
        43046721,
        16777216,
        48828125,
        60466176,
        40353607,
        16777216,
        43046721,
        1e7,
        19487171,
        35831808,
        62748517,
        7529536,
        11390625,
        16777216,
        24137569,
        34012224,
        47045881,
        64e6,
        4084101,
        5153632,
        6436343,
        7962624,
        9765625,
        11881376,
        14348907,
        17210368,
        20511149,
        243e5,
        28629151,
        33554432,
        39135393,
        45435424,
        52521875,
        60466176
      ];
      BN.prototype.toString = function toString(base, padding) {
        base = base || 10;
        padding = padding | 0 || 1;
        var out;
        if (base === 16 || base === "hex") {
          out = "";
          var off = 0;
          var carry = 0;
          for (var i = 0; i < this.length; i++) {
            var w = this.words[i];
            var word = ((w << off | carry) & 16777215).toString(16);
            carry = w >>> 24 - off & 16777215;
            off += 2;
            if (off >= 26) {
              off -= 26;
              i--;
            }
            if (carry !== 0 || i !== this.length - 1) {
              out = zeros[6 - word.length] + word + out;
            } else {
              out = word + out;
            }
          }
          if (carry !== 0) {
            out = carry.toString(16) + out;
          }
          while (out.length % padding !== 0) {
            out = "0" + out;
          }
          if (this.negative !== 0) {
            out = "-" + out;
          }
          return out;
        }
        if (base === (base | 0) && base >= 2 && base <= 36) {
          var groupSize = groupSizes[base];
          var groupBase = groupBases[base];
          out = "";
          var c = this.clone();
          c.negative = 0;
          while (!c.isZero()) {
            var r = c.modn(groupBase).toString(base);
            c = c.idivn(groupBase);
            if (!c.isZero()) {
              out = zeros[groupSize - r.length] + r + out;
            } else {
              out = r + out;
            }
          }
          if (this.isZero()) {
            out = "0" + out;
          }
          while (out.length % padding !== 0) {
            out = "0" + out;
          }
          if (this.negative !== 0) {
            out = "-" + out;
          }
          return out;
        }
        assert2(false, "Base should be between 2 and 36");
      };
      BN.prototype.toNumber = function toNumber() {
        var ret = this.words[0];
        if (this.length === 2) {
          ret += this.words[1] * 67108864;
        } else if (this.length === 3 && this.words[2] === 1) {
          ret += 4503599627370496 + this.words[1] * 67108864;
        } else if (this.length > 2) {
          assert2(false, "Number can only safely store up to 53 bits");
        }
        return this.negative !== 0 ? -ret : ret;
      };
      BN.prototype.toJSON = function toJSON() {
        return this.toString(16);
      };
      BN.prototype.toBuffer = function toBuffer(endian, length) {
        assert2(typeof Buffer2 !== "undefined");
        return this.toArrayLike(Buffer2, endian, length);
      };
      BN.prototype.toArray = function toArray(endian, length) {
        return this.toArrayLike(Array, endian, length);
      };
      BN.prototype.toArrayLike = function toArrayLike(ArrayType, endian, length) {
        var byteLength = this.byteLength();
        var reqLength = length || Math.max(1, byteLength);
        assert2(byteLength <= reqLength, "byte array longer than desired length");
        assert2(reqLength > 0, "Requested array length <= 0");
        this.strip();
        var littleEndian = endian === "le";
        var res = new ArrayType(reqLength);
        var b, i;
        var q = this.clone();
        if (!littleEndian) {
          for (i = 0; i < reqLength - byteLength; i++) {
            res[i] = 0;
          }
          for (i = 0; !q.isZero(); i++) {
            b = q.andln(255);
            q.iushrn(8);
            res[reqLength - i - 1] = b;
          }
        } else {
          for (i = 0; !q.isZero(); i++) {
            b = q.andln(255);
            q.iushrn(8);
            res[i] = b;
          }
          for (; i < reqLength; i++) {
            res[i] = 0;
          }
        }
        return res;
      };
      if (Math.clz32) {
        BN.prototype._countBits = function _countBits(w) {
          return 32 - Math.clz32(w);
        };
      } else {
        BN.prototype._countBits = function _countBits(w) {
          var t = w;
          var r = 0;
          if (t >= 4096) {
            r += 13;
            t >>>= 13;
          }
          if (t >= 64) {
            r += 7;
            t >>>= 7;
          }
          if (t >= 8) {
            r += 4;
            t >>>= 4;
          }
          if (t >= 2) {
            r += 2;
            t >>>= 2;
          }
          return r + t;
        };
      }
      BN.prototype._zeroBits = function _zeroBits(w) {
        if (w === 0) return 26;
        var t = w;
        var r = 0;
        if ((t & 8191) === 0) {
          r += 13;
          t >>>= 13;
        }
        if ((t & 127) === 0) {
          r += 7;
          t >>>= 7;
        }
        if ((t & 15) === 0) {
          r += 4;
          t >>>= 4;
        }
        if ((t & 3) === 0) {
          r += 2;
          t >>>= 2;
        }
        if ((t & 1) === 0) {
          r++;
        }
        return r;
      };
      BN.prototype.bitLength = function bitLength() {
        var w = this.words[this.length - 1];
        var hi = this._countBits(w);
        return (this.length - 1) * 26 + hi;
      };
      function toBitArray(num) {
        var w = new Array(num.bitLength());
        for (var bit = 0; bit < w.length; bit++) {
          var off = bit / 26 | 0;
          var wbit = bit % 26;
          w[bit] = (num.words[off] & 1 << wbit) >>> wbit;
        }
        return w;
      }
      BN.prototype.zeroBits = function zeroBits() {
        if (this.isZero()) return 0;
        var r = 0;
        for (var i = 0; i < this.length; i++) {
          var b = this._zeroBits(this.words[i]);
          r += b;
          if (b !== 26) break;
        }
        return r;
      };
      BN.prototype.byteLength = function byteLength() {
        return Math.ceil(this.bitLength() / 8);
      };
      BN.prototype.toTwos = function toTwos(width) {
        if (this.negative !== 0) {
          return this.abs().inotn(width).iaddn(1);
        }
        return this.clone();
      };
      BN.prototype.fromTwos = function fromTwos(width) {
        if (this.testn(width - 1)) {
          return this.notn(width).iaddn(1).ineg();
        }
        return this.clone();
      };
      BN.prototype.isNeg = function isNeg() {
        return this.negative !== 0;
      };
      BN.prototype.neg = function neg() {
        return this.clone().ineg();
      };
      BN.prototype.ineg = function ineg() {
        if (!this.isZero()) {
          this.negative ^= 1;
        }
        return this;
      };
      BN.prototype.iuor = function iuor(num) {
        while (this.length < num.length) {
          this.words[this.length++] = 0;
        }
        for (var i = 0; i < num.length; i++) {
          this.words[i] = this.words[i] | num.words[i];
        }
        return this.strip();
      };
      BN.prototype.ior = function ior(num) {
        assert2((this.negative | num.negative) === 0);
        return this.iuor(num);
      };
      BN.prototype.or = function or(num) {
        if (this.length > num.length) return this.clone().ior(num);
        return num.clone().ior(this);
      };
      BN.prototype.uor = function uor(num) {
        if (this.length > num.length) return this.clone().iuor(num);
        return num.clone().iuor(this);
      };
      BN.prototype.iuand = function iuand(num) {
        var b;
        if (this.length > num.length) {
          b = num;
        } else {
          b = this;
        }
        for (var i = 0; i < b.length; i++) {
          this.words[i] = this.words[i] & num.words[i];
        }
        this.length = b.length;
        return this.strip();
      };
      BN.prototype.iand = function iand(num) {
        assert2((this.negative | num.negative) === 0);
        return this.iuand(num);
      };
      BN.prototype.and = function and(num) {
        if (this.length > num.length) return this.clone().iand(num);
        return num.clone().iand(this);
      };
      BN.prototype.uand = function uand(num) {
        if (this.length > num.length) return this.clone().iuand(num);
        return num.clone().iuand(this);
      };
      BN.prototype.iuxor = function iuxor(num) {
        var a;
        var b;
        if (this.length > num.length) {
          a = this;
          b = num;
        } else {
          a = num;
          b = this;
        }
        for (var i = 0; i < b.length; i++) {
          this.words[i] = a.words[i] ^ b.words[i];
        }
        if (this !== a) {
          for (; i < a.length; i++) {
            this.words[i] = a.words[i];
          }
        }
        this.length = a.length;
        return this.strip();
      };
      BN.prototype.ixor = function ixor(num) {
        assert2((this.negative | num.negative) === 0);
        return this.iuxor(num);
      };
      BN.prototype.xor = function xor(num) {
        if (this.length > num.length) return this.clone().ixor(num);
        return num.clone().ixor(this);
      };
      BN.prototype.uxor = function uxor(num) {
        if (this.length > num.length) return this.clone().iuxor(num);
        return num.clone().iuxor(this);
      };
      BN.prototype.inotn = function inotn(width) {
        assert2(typeof width === "number" && width >= 0);
        var bytesNeeded = Math.ceil(width / 26) | 0;
        var bitsLeft = width % 26;
        this._expand(bytesNeeded);
        if (bitsLeft > 0) {
          bytesNeeded--;
        }
        for (var i = 0; i < bytesNeeded; i++) {
          this.words[i] = ~this.words[i] & 67108863;
        }
        if (bitsLeft > 0) {
          this.words[i] = ~this.words[i] & 67108863 >> 26 - bitsLeft;
          i++;
        }
        for (; i < this.length; i++) {
          this.words[i] = 0;
        }
        return this.strip();
      };
      BN.prototype.notn = function notn(width) {
        return this.clone().inotn(width);
      };
      BN.prototype.setn = function setn(bit, val) {
        assert2(typeof bit === "number" && bit >= 0);
        var off = bit / 26 | 0;
        var wbit = bit % 26;
        this._expand(off + 1);
        if (val) {
          this.words[off] = this.words[off] | 1 << wbit;
        } else {
          this.words[off] = this.words[off] & ~(1 << wbit);
        }
        return this.strip();
      };
      BN.prototype.iadd = function iadd(num) {
        var r;
        if (this.negative !== 0 && num.negative === 0) {
          this.negative = 0;
          r = this.isub(num);
          this.negative ^= 1;
          return this._normSign();
        } else if (this.negative === 0 && num.negative !== 0) {
          num.negative = 0;
          r = this.isub(num);
          num.negative = 1;
          return r._normSign();
        }
        var a, b;
        if (this.length > num.length) {
          a = this;
          b = num;
        } else {
          a = num;
          b = this;
        }
        var carry = 0;
        for (var i = 0; i < b.length; i++) {
          r = (a.words[i] | 0) + (b.words[i] | 0) + carry;
          this.words[i] = r & 67108863;
          carry = r >>> 26;
        }
        for (; carry !== 0 && i < a.length; i++) {
          r = (a.words[i] | 0) + carry;
          this.words[i] = r & 67108863;
          carry = r >>> 26;
        }
        this.length = a.length;
        if (carry !== 0) {
          this.words[this.length] = carry;
          this.length++;
        } else if (a !== this) {
          for (; i < a.length; i++) {
            this.words[i] = a.words[i];
          }
        }
        return this;
      };
      BN.prototype.add = function add(num) {
        var res;
        if (num.negative !== 0 && this.negative === 0) {
          num.negative = 0;
          res = this.sub(num);
          num.negative ^= 1;
          return res;
        } else if (num.negative === 0 && this.negative !== 0) {
          this.negative = 0;
          res = num.sub(this);
          this.negative = 1;
          return res;
        }
        if (this.length > num.length) return this.clone().iadd(num);
        return num.clone().iadd(this);
      };
      BN.prototype.isub = function isub(num) {
        if (num.negative !== 0) {
          num.negative = 0;
          var r = this.iadd(num);
          num.negative = 1;
          return r._normSign();
        } else if (this.negative !== 0) {
          this.negative = 0;
          this.iadd(num);
          this.negative = 1;
          return this._normSign();
        }
        var cmp = this.cmp(num);
        if (cmp === 0) {
          this.negative = 0;
          this.length = 1;
          this.words[0] = 0;
          return this;
        }
        var a, b;
        if (cmp > 0) {
          a = this;
          b = num;
        } else {
          a = num;
          b = this;
        }
        var carry = 0;
        for (var i = 0; i < b.length; i++) {
          r = (a.words[i] | 0) - (b.words[i] | 0) + carry;
          carry = r >> 26;
          this.words[i] = r & 67108863;
        }
        for (; carry !== 0 && i < a.length; i++) {
          r = (a.words[i] | 0) + carry;
          carry = r >> 26;
          this.words[i] = r & 67108863;
        }
        if (carry === 0 && i < a.length && a !== this) {
          for (; i < a.length; i++) {
            this.words[i] = a.words[i];
          }
        }
        this.length = Math.max(this.length, i);
        if (a !== this) {
          this.negative = 1;
        }
        return this.strip();
      };
      BN.prototype.sub = function sub(num) {
        return this.clone().isub(num);
      };
      function smallMulTo(self, num, out) {
        out.negative = num.negative ^ self.negative;
        var len = self.length + num.length | 0;
        out.length = len;
        len = len - 1 | 0;
        var a = self.words[0] | 0;
        var b = num.words[0] | 0;
        var r = a * b;
        var lo = r & 67108863;
        var carry = r / 67108864 | 0;
        out.words[0] = lo;
        for (var k = 1; k < len; k++) {
          var ncarry = carry >>> 26;
          var rword = carry & 67108863;
          var maxJ = Math.min(k, num.length - 1);
          for (var j = Math.max(0, k - self.length + 1); j <= maxJ; j++) {
            var i = k - j | 0;
            a = self.words[i] | 0;
            b = num.words[j] | 0;
            r = a * b + rword;
            ncarry += r / 67108864 | 0;
            rword = r & 67108863;
          }
          out.words[k] = rword | 0;
          carry = ncarry | 0;
        }
        if (carry !== 0) {
          out.words[k] = carry | 0;
        } else {
          out.length--;
        }
        return out.strip();
      }
      var comb10MulTo = function comb10MulTo2(self, num, out) {
        var a = self.words;
        var b = num.words;
        var o = out.words;
        var c = 0;
        var lo;
        var mid;
        var hi;
        var a0 = a[0] | 0;
        var al0 = a0 & 8191;
        var ah0 = a0 >>> 13;
        var a1 = a[1] | 0;
        var al1 = a1 & 8191;
        var ah1 = a1 >>> 13;
        var a2 = a[2] | 0;
        var al2 = a2 & 8191;
        var ah2 = a2 >>> 13;
        var a3 = a[3] | 0;
        var al3 = a3 & 8191;
        var ah3 = a3 >>> 13;
        var a4 = a[4] | 0;
        var al4 = a4 & 8191;
        var ah4 = a4 >>> 13;
        var a5 = a[5] | 0;
        var al5 = a5 & 8191;
        var ah5 = a5 >>> 13;
        var a6 = a[6] | 0;
        var al6 = a6 & 8191;
        var ah6 = a6 >>> 13;
        var a7 = a[7] | 0;
        var al7 = a7 & 8191;
        var ah7 = a7 >>> 13;
        var a8 = a[8] | 0;
        var al8 = a8 & 8191;
        var ah8 = a8 >>> 13;
        var a9 = a[9] | 0;
        var al9 = a9 & 8191;
        var ah9 = a9 >>> 13;
        var b0 = b[0] | 0;
        var bl0 = b0 & 8191;
        var bh0 = b0 >>> 13;
        var b1 = b[1] | 0;
        var bl1 = b1 & 8191;
        var bh1 = b1 >>> 13;
        var b2 = b[2] | 0;
        var bl2 = b2 & 8191;
        var bh2 = b2 >>> 13;
        var b3 = b[3] | 0;
        var bl3 = b3 & 8191;
        var bh3 = b3 >>> 13;
        var b4 = b[4] | 0;
        var bl4 = b4 & 8191;
        var bh4 = b4 >>> 13;
        var b5 = b[5] | 0;
        var bl5 = b5 & 8191;
        var bh5 = b5 >>> 13;
        var b6 = b[6] | 0;
        var bl6 = b6 & 8191;
        var bh6 = b6 >>> 13;
        var b7 = b[7] | 0;
        var bl7 = b7 & 8191;
        var bh7 = b7 >>> 13;
        var b8 = b[8] | 0;
        var bl8 = b8 & 8191;
        var bh8 = b8 >>> 13;
        var b9 = b[9] | 0;
        var bl9 = b9 & 8191;
        var bh9 = b9 >>> 13;
        out.negative = self.negative ^ num.negative;
        out.length = 19;
        lo = Math.imul(al0, bl0);
        mid = Math.imul(al0, bh0);
        mid = mid + Math.imul(ah0, bl0) | 0;
        hi = Math.imul(ah0, bh0);
        var w0 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w0 >>> 26) | 0;
        w0 &= 67108863;
        lo = Math.imul(al1, bl0);
        mid = Math.imul(al1, bh0);
        mid = mid + Math.imul(ah1, bl0) | 0;
        hi = Math.imul(ah1, bh0);
        lo = lo + Math.imul(al0, bl1) | 0;
        mid = mid + Math.imul(al0, bh1) | 0;
        mid = mid + Math.imul(ah0, bl1) | 0;
        hi = hi + Math.imul(ah0, bh1) | 0;
        var w1 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w1 >>> 26) | 0;
        w1 &= 67108863;
        lo = Math.imul(al2, bl0);
        mid = Math.imul(al2, bh0);
        mid = mid + Math.imul(ah2, bl0) | 0;
        hi = Math.imul(ah2, bh0);
        lo = lo + Math.imul(al1, bl1) | 0;
        mid = mid + Math.imul(al1, bh1) | 0;
        mid = mid + Math.imul(ah1, bl1) | 0;
        hi = hi + Math.imul(ah1, bh1) | 0;
        lo = lo + Math.imul(al0, bl2) | 0;
        mid = mid + Math.imul(al0, bh2) | 0;
        mid = mid + Math.imul(ah0, bl2) | 0;
        hi = hi + Math.imul(ah0, bh2) | 0;
        var w2 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w2 >>> 26) | 0;
        w2 &= 67108863;
        lo = Math.imul(al3, bl0);
        mid = Math.imul(al3, bh0);
        mid = mid + Math.imul(ah3, bl0) | 0;
        hi = Math.imul(ah3, bh0);
        lo = lo + Math.imul(al2, bl1) | 0;
        mid = mid + Math.imul(al2, bh1) | 0;
        mid = mid + Math.imul(ah2, bl1) | 0;
        hi = hi + Math.imul(ah2, bh1) | 0;
        lo = lo + Math.imul(al1, bl2) | 0;
        mid = mid + Math.imul(al1, bh2) | 0;
        mid = mid + Math.imul(ah1, bl2) | 0;
        hi = hi + Math.imul(ah1, bh2) | 0;
        lo = lo + Math.imul(al0, bl3) | 0;
        mid = mid + Math.imul(al0, bh3) | 0;
        mid = mid + Math.imul(ah0, bl3) | 0;
        hi = hi + Math.imul(ah0, bh3) | 0;
        var w3 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w3 >>> 26) | 0;
        w3 &= 67108863;
        lo = Math.imul(al4, bl0);
        mid = Math.imul(al4, bh0);
        mid = mid + Math.imul(ah4, bl0) | 0;
        hi = Math.imul(ah4, bh0);
        lo = lo + Math.imul(al3, bl1) | 0;
        mid = mid + Math.imul(al3, bh1) | 0;
        mid = mid + Math.imul(ah3, bl1) | 0;
        hi = hi + Math.imul(ah3, bh1) | 0;
        lo = lo + Math.imul(al2, bl2) | 0;
        mid = mid + Math.imul(al2, bh2) | 0;
        mid = mid + Math.imul(ah2, bl2) | 0;
        hi = hi + Math.imul(ah2, bh2) | 0;
        lo = lo + Math.imul(al1, bl3) | 0;
        mid = mid + Math.imul(al1, bh3) | 0;
        mid = mid + Math.imul(ah1, bl3) | 0;
        hi = hi + Math.imul(ah1, bh3) | 0;
        lo = lo + Math.imul(al0, bl4) | 0;
        mid = mid + Math.imul(al0, bh4) | 0;
        mid = mid + Math.imul(ah0, bl4) | 0;
        hi = hi + Math.imul(ah0, bh4) | 0;
        var w4 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w4 >>> 26) | 0;
        w4 &= 67108863;
        lo = Math.imul(al5, bl0);
        mid = Math.imul(al5, bh0);
        mid = mid + Math.imul(ah5, bl0) | 0;
        hi = Math.imul(ah5, bh0);
        lo = lo + Math.imul(al4, bl1) | 0;
        mid = mid + Math.imul(al4, bh1) | 0;
        mid = mid + Math.imul(ah4, bl1) | 0;
        hi = hi + Math.imul(ah4, bh1) | 0;
        lo = lo + Math.imul(al3, bl2) | 0;
        mid = mid + Math.imul(al3, bh2) | 0;
        mid = mid + Math.imul(ah3, bl2) | 0;
        hi = hi + Math.imul(ah3, bh2) | 0;
        lo = lo + Math.imul(al2, bl3) | 0;
        mid = mid + Math.imul(al2, bh3) | 0;
        mid = mid + Math.imul(ah2, bl3) | 0;
        hi = hi + Math.imul(ah2, bh3) | 0;
        lo = lo + Math.imul(al1, bl4) | 0;
        mid = mid + Math.imul(al1, bh4) | 0;
        mid = mid + Math.imul(ah1, bl4) | 0;
        hi = hi + Math.imul(ah1, bh4) | 0;
        lo = lo + Math.imul(al0, bl5) | 0;
        mid = mid + Math.imul(al0, bh5) | 0;
        mid = mid + Math.imul(ah0, bl5) | 0;
        hi = hi + Math.imul(ah0, bh5) | 0;
        var w5 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w5 >>> 26) | 0;
        w5 &= 67108863;
        lo = Math.imul(al6, bl0);
        mid = Math.imul(al6, bh0);
        mid = mid + Math.imul(ah6, bl0) | 0;
        hi = Math.imul(ah6, bh0);
        lo = lo + Math.imul(al5, bl1) | 0;
        mid = mid + Math.imul(al5, bh1) | 0;
        mid = mid + Math.imul(ah5, bl1) | 0;
        hi = hi + Math.imul(ah5, bh1) | 0;
        lo = lo + Math.imul(al4, bl2) | 0;
        mid = mid + Math.imul(al4, bh2) | 0;
        mid = mid + Math.imul(ah4, bl2) | 0;
        hi = hi + Math.imul(ah4, bh2) | 0;
        lo = lo + Math.imul(al3, bl3) | 0;
        mid = mid + Math.imul(al3, bh3) | 0;
        mid = mid + Math.imul(ah3, bl3) | 0;
        hi = hi + Math.imul(ah3, bh3) | 0;
        lo = lo + Math.imul(al2, bl4) | 0;
        mid = mid + Math.imul(al2, bh4) | 0;
        mid = mid + Math.imul(ah2, bl4) | 0;
        hi = hi + Math.imul(ah2, bh4) | 0;
        lo = lo + Math.imul(al1, bl5) | 0;
        mid = mid + Math.imul(al1, bh5) | 0;
        mid = mid + Math.imul(ah1, bl5) | 0;
        hi = hi + Math.imul(ah1, bh5) | 0;
        lo = lo + Math.imul(al0, bl6) | 0;
        mid = mid + Math.imul(al0, bh6) | 0;
        mid = mid + Math.imul(ah0, bl6) | 0;
        hi = hi + Math.imul(ah0, bh6) | 0;
        var w6 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w6 >>> 26) | 0;
        w6 &= 67108863;
        lo = Math.imul(al7, bl0);
        mid = Math.imul(al7, bh0);
        mid = mid + Math.imul(ah7, bl0) | 0;
        hi = Math.imul(ah7, bh0);
        lo = lo + Math.imul(al6, bl1) | 0;
        mid = mid + Math.imul(al6, bh1) | 0;
        mid = mid + Math.imul(ah6, bl1) | 0;
        hi = hi + Math.imul(ah6, bh1) | 0;
        lo = lo + Math.imul(al5, bl2) | 0;
        mid = mid + Math.imul(al5, bh2) | 0;
        mid = mid + Math.imul(ah5, bl2) | 0;
        hi = hi + Math.imul(ah5, bh2) | 0;
        lo = lo + Math.imul(al4, bl3) | 0;
        mid = mid + Math.imul(al4, bh3) | 0;
        mid = mid + Math.imul(ah4, bl3) | 0;
        hi = hi + Math.imul(ah4, bh3) | 0;
        lo = lo + Math.imul(al3, bl4) | 0;
        mid = mid + Math.imul(al3, bh4) | 0;
        mid = mid + Math.imul(ah3, bl4) | 0;
        hi = hi + Math.imul(ah3, bh4) | 0;
        lo = lo + Math.imul(al2, bl5) | 0;
        mid = mid + Math.imul(al2, bh5) | 0;
        mid = mid + Math.imul(ah2, bl5) | 0;
        hi = hi + Math.imul(ah2, bh5) | 0;
        lo = lo + Math.imul(al1, bl6) | 0;
        mid = mid + Math.imul(al1, bh6) | 0;
        mid = mid + Math.imul(ah1, bl6) | 0;
        hi = hi + Math.imul(ah1, bh6) | 0;
        lo = lo + Math.imul(al0, bl7) | 0;
        mid = mid + Math.imul(al0, bh7) | 0;
        mid = mid + Math.imul(ah0, bl7) | 0;
        hi = hi + Math.imul(ah0, bh7) | 0;
        var w7 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w7 >>> 26) | 0;
        w7 &= 67108863;
        lo = Math.imul(al8, bl0);
        mid = Math.imul(al8, bh0);
        mid = mid + Math.imul(ah8, bl0) | 0;
        hi = Math.imul(ah8, bh0);
        lo = lo + Math.imul(al7, bl1) | 0;
        mid = mid + Math.imul(al7, bh1) | 0;
        mid = mid + Math.imul(ah7, bl1) | 0;
        hi = hi + Math.imul(ah7, bh1) | 0;
        lo = lo + Math.imul(al6, bl2) | 0;
        mid = mid + Math.imul(al6, bh2) | 0;
        mid = mid + Math.imul(ah6, bl2) | 0;
        hi = hi + Math.imul(ah6, bh2) | 0;
        lo = lo + Math.imul(al5, bl3) | 0;
        mid = mid + Math.imul(al5, bh3) | 0;
        mid = mid + Math.imul(ah5, bl3) | 0;
        hi = hi + Math.imul(ah5, bh3) | 0;
        lo = lo + Math.imul(al4, bl4) | 0;
        mid = mid + Math.imul(al4, bh4) | 0;
        mid = mid + Math.imul(ah4, bl4) | 0;
        hi = hi + Math.imul(ah4, bh4) | 0;
        lo = lo + Math.imul(al3, bl5) | 0;
        mid = mid + Math.imul(al3, bh5) | 0;
        mid = mid + Math.imul(ah3, bl5) | 0;
        hi = hi + Math.imul(ah3, bh5) | 0;
        lo = lo + Math.imul(al2, bl6) | 0;
        mid = mid + Math.imul(al2, bh6) | 0;
        mid = mid + Math.imul(ah2, bl6) | 0;
        hi = hi + Math.imul(ah2, bh6) | 0;
        lo = lo + Math.imul(al1, bl7) | 0;
        mid = mid + Math.imul(al1, bh7) | 0;
        mid = mid + Math.imul(ah1, bl7) | 0;
        hi = hi + Math.imul(ah1, bh7) | 0;
        lo = lo + Math.imul(al0, bl8) | 0;
        mid = mid + Math.imul(al0, bh8) | 0;
        mid = mid + Math.imul(ah0, bl8) | 0;
        hi = hi + Math.imul(ah0, bh8) | 0;
        var w8 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w8 >>> 26) | 0;
        w8 &= 67108863;
        lo = Math.imul(al9, bl0);
        mid = Math.imul(al9, bh0);
        mid = mid + Math.imul(ah9, bl0) | 0;
        hi = Math.imul(ah9, bh0);
        lo = lo + Math.imul(al8, bl1) | 0;
        mid = mid + Math.imul(al8, bh1) | 0;
        mid = mid + Math.imul(ah8, bl1) | 0;
        hi = hi + Math.imul(ah8, bh1) | 0;
        lo = lo + Math.imul(al7, bl2) | 0;
        mid = mid + Math.imul(al7, bh2) | 0;
        mid = mid + Math.imul(ah7, bl2) | 0;
        hi = hi + Math.imul(ah7, bh2) | 0;
        lo = lo + Math.imul(al6, bl3) | 0;
        mid = mid + Math.imul(al6, bh3) | 0;
        mid = mid + Math.imul(ah6, bl3) | 0;
        hi = hi + Math.imul(ah6, bh3) | 0;
        lo = lo + Math.imul(al5, bl4) | 0;
        mid = mid + Math.imul(al5, bh4) | 0;
        mid = mid + Math.imul(ah5, bl4) | 0;
        hi = hi + Math.imul(ah5, bh4) | 0;
        lo = lo + Math.imul(al4, bl5) | 0;
        mid = mid + Math.imul(al4, bh5) | 0;
        mid = mid + Math.imul(ah4, bl5) | 0;
        hi = hi + Math.imul(ah4, bh5) | 0;
        lo = lo + Math.imul(al3, bl6) | 0;
        mid = mid + Math.imul(al3, bh6) | 0;
        mid = mid + Math.imul(ah3, bl6) | 0;
        hi = hi + Math.imul(ah3, bh6) | 0;
        lo = lo + Math.imul(al2, bl7) | 0;
        mid = mid + Math.imul(al2, bh7) | 0;
        mid = mid + Math.imul(ah2, bl7) | 0;
        hi = hi + Math.imul(ah2, bh7) | 0;
        lo = lo + Math.imul(al1, bl8) | 0;
        mid = mid + Math.imul(al1, bh8) | 0;
        mid = mid + Math.imul(ah1, bl8) | 0;
        hi = hi + Math.imul(ah1, bh8) | 0;
        lo = lo + Math.imul(al0, bl9) | 0;
        mid = mid + Math.imul(al0, bh9) | 0;
        mid = mid + Math.imul(ah0, bl9) | 0;
        hi = hi + Math.imul(ah0, bh9) | 0;
        var w9 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w9 >>> 26) | 0;
        w9 &= 67108863;
        lo = Math.imul(al9, bl1);
        mid = Math.imul(al9, bh1);
        mid = mid + Math.imul(ah9, bl1) | 0;
        hi = Math.imul(ah9, bh1);
        lo = lo + Math.imul(al8, bl2) | 0;
        mid = mid + Math.imul(al8, bh2) | 0;
        mid = mid + Math.imul(ah8, bl2) | 0;
        hi = hi + Math.imul(ah8, bh2) | 0;
        lo = lo + Math.imul(al7, bl3) | 0;
        mid = mid + Math.imul(al7, bh3) | 0;
        mid = mid + Math.imul(ah7, bl3) | 0;
        hi = hi + Math.imul(ah7, bh3) | 0;
        lo = lo + Math.imul(al6, bl4) | 0;
        mid = mid + Math.imul(al6, bh4) | 0;
        mid = mid + Math.imul(ah6, bl4) | 0;
        hi = hi + Math.imul(ah6, bh4) | 0;
        lo = lo + Math.imul(al5, bl5) | 0;
        mid = mid + Math.imul(al5, bh5) | 0;
        mid = mid + Math.imul(ah5, bl5) | 0;
        hi = hi + Math.imul(ah5, bh5) | 0;
        lo = lo + Math.imul(al4, bl6) | 0;
        mid = mid + Math.imul(al4, bh6) | 0;
        mid = mid + Math.imul(ah4, bl6) | 0;
        hi = hi + Math.imul(ah4, bh6) | 0;
        lo = lo + Math.imul(al3, bl7) | 0;
        mid = mid + Math.imul(al3, bh7) | 0;
        mid = mid + Math.imul(ah3, bl7) | 0;
        hi = hi + Math.imul(ah3, bh7) | 0;
        lo = lo + Math.imul(al2, bl8) | 0;
        mid = mid + Math.imul(al2, bh8) | 0;
        mid = mid + Math.imul(ah2, bl8) | 0;
        hi = hi + Math.imul(ah2, bh8) | 0;
        lo = lo + Math.imul(al1, bl9) | 0;
        mid = mid + Math.imul(al1, bh9) | 0;
        mid = mid + Math.imul(ah1, bl9) | 0;
        hi = hi + Math.imul(ah1, bh9) | 0;
        var w10 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w10 >>> 26) | 0;
        w10 &= 67108863;
        lo = Math.imul(al9, bl2);
        mid = Math.imul(al9, bh2);
        mid = mid + Math.imul(ah9, bl2) | 0;
        hi = Math.imul(ah9, bh2);
        lo = lo + Math.imul(al8, bl3) | 0;
        mid = mid + Math.imul(al8, bh3) | 0;
        mid = mid + Math.imul(ah8, bl3) | 0;
        hi = hi + Math.imul(ah8, bh3) | 0;
        lo = lo + Math.imul(al7, bl4) | 0;
        mid = mid + Math.imul(al7, bh4) | 0;
        mid = mid + Math.imul(ah7, bl4) | 0;
        hi = hi + Math.imul(ah7, bh4) | 0;
        lo = lo + Math.imul(al6, bl5) | 0;
        mid = mid + Math.imul(al6, bh5) | 0;
        mid = mid + Math.imul(ah6, bl5) | 0;
        hi = hi + Math.imul(ah6, bh5) | 0;
        lo = lo + Math.imul(al5, bl6) | 0;
        mid = mid + Math.imul(al5, bh6) | 0;
        mid = mid + Math.imul(ah5, bl6) | 0;
        hi = hi + Math.imul(ah5, bh6) | 0;
        lo = lo + Math.imul(al4, bl7) | 0;
        mid = mid + Math.imul(al4, bh7) | 0;
        mid = mid + Math.imul(ah4, bl7) | 0;
        hi = hi + Math.imul(ah4, bh7) | 0;
        lo = lo + Math.imul(al3, bl8) | 0;
        mid = mid + Math.imul(al3, bh8) | 0;
        mid = mid + Math.imul(ah3, bl8) | 0;
        hi = hi + Math.imul(ah3, bh8) | 0;
        lo = lo + Math.imul(al2, bl9) | 0;
        mid = mid + Math.imul(al2, bh9) | 0;
        mid = mid + Math.imul(ah2, bl9) | 0;
        hi = hi + Math.imul(ah2, bh9) | 0;
        var w11 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w11 >>> 26) | 0;
        w11 &= 67108863;
        lo = Math.imul(al9, bl3);
        mid = Math.imul(al9, bh3);
        mid = mid + Math.imul(ah9, bl3) | 0;
        hi = Math.imul(ah9, bh3);
        lo = lo + Math.imul(al8, bl4) | 0;
        mid = mid + Math.imul(al8, bh4) | 0;
        mid = mid + Math.imul(ah8, bl4) | 0;
        hi = hi + Math.imul(ah8, bh4) | 0;
        lo = lo + Math.imul(al7, bl5) | 0;
        mid = mid + Math.imul(al7, bh5) | 0;
        mid = mid + Math.imul(ah7, bl5) | 0;
        hi = hi + Math.imul(ah7, bh5) | 0;
        lo = lo + Math.imul(al6, bl6) | 0;
        mid = mid + Math.imul(al6, bh6) | 0;
        mid = mid + Math.imul(ah6, bl6) | 0;
        hi = hi + Math.imul(ah6, bh6) | 0;
        lo = lo + Math.imul(al5, bl7) | 0;
        mid = mid + Math.imul(al5, bh7) | 0;
        mid = mid + Math.imul(ah5, bl7) | 0;
        hi = hi + Math.imul(ah5, bh7) | 0;
        lo = lo + Math.imul(al4, bl8) | 0;
        mid = mid + Math.imul(al4, bh8) | 0;
        mid = mid + Math.imul(ah4, bl8) | 0;
        hi = hi + Math.imul(ah4, bh8) | 0;
        lo = lo + Math.imul(al3, bl9) | 0;
        mid = mid + Math.imul(al3, bh9) | 0;
        mid = mid + Math.imul(ah3, bl9) | 0;
        hi = hi + Math.imul(ah3, bh9) | 0;
        var w12 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w12 >>> 26) | 0;
        w12 &= 67108863;
        lo = Math.imul(al9, bl4);
        mid = Math.imul(al9, bh4);
        mid = mid + Math.imul(ah9, bl4) | 0;
        hi = Math.imul(ah9, bh4);
        lo = lo + Math.imul(al8, bl5) | 0;
        mid = mid + Math.imul(al8, bh5) | 0;
        mid = mid + Math.imul(ah8, bl5) | 0;
        hi = hi + Math.imul(ah8, bh5) | 0;
        lo = lo + Math.imul(al7, bl6) | 0;
        mid = mid + Math.imul(al7, bh6) | 0;
        mid = mid + Math.imul(ah7, bl6) | 0;
        hi = hi + Math.imul(ah7, bh6) | 0;
        lo = lo + Math.imul(al6, bl7) | 0;
        mid = mid + Math.imul(al6, bh7) | 0;
        mid = mid + Math.imul(ah6, bl7) | 0;
        hi = hi + Math.imul(ah6, bh7) | 0;
        lo = lo + Math.imul(al5, bl8) | 0;
        mid = mid + Math.imul(al5, bh8) | 0;
        mid = mid + Math.imul(ah5, bl8) | 0;
        hi = hi + Math.imul(ah5, bh8) | 0;
        lo = lo + Math.imul(al4, bl9) | 0;
        mid = mid + Math.imul(al4, bh9) | 0;
        mid = mid + Math.imul(ah4, bl9) | 0;
        hi = hi + Math.imul(ah4, bh9) | 0;
        var w13 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w13 >>> 26) | 0;
        w13 &= 67108863;
        lo = Math.imul(al9, bl5);
        mid = Math.imul(al9, bh5);
        mid = mid + Math.imul(ah9, bl5) | 0;
        hi = Math.imul(ah9, bh5);
        lo = lo + Math.imul(al8, bl6) | 0;
        mid = mid + Math.imul(al8, bh6) | 0;
        mid = mid + Math.imul(ah8, bl6) | 0;
        hi = hi + Math.imul(ah8, bh6) | 0;
        lo = lo + Math.imul(al7, bl7) | 0;
        mid = mid + Math.imul(al7, bh7) | 0;
        mid = mid + Math.imul(ah7, bl7) | 0;
        hi = hi + Math.imul(ah7, bh7) | 0;
        lo = lo + Math.imul(al6, bl8) | 0;
        mid = mid + Math.imul(al6, bh8) | 0;
        mid = mid + Math.imul(ah6, bl8) | 0;
        hi = hi + Math.imul(ah6, bh8) | 0;
        lo = lo + Math.imul(al5, bl9) | 0;
        mid = mid + Math.imul(al5, bh9) | 0;
        mid = mid + Math.imul(ah5, bl9) | 0;
        hi = hi + Math.imul(ah5, bh9) | 0;
        var w14 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w14 >>> 26) | 0;
        w14 &= 67108863;
        lo = Math.imul(al9, bl6);
        mid = Math.imul(al9, bh6);
        mid = mid + Math.imul(ah9, bl6) | 0;
        hi = Math.imul(ah9, bh6);
        lo = lo + Math.imul(al8, bl7) | 0;
        mid = mid + Math.imul(al8, bh7) | 0;
        mid = mid + Math.imul(ah8, bl7) | 0;
        hi = hi + Math.imul(ah8, bh7) | 0;
        lo = lo + Math.imul(al7, bl8) | 0;
        mid = mid + Math.imul(al7, bh8) | 0;
        mid = mid + Math.imul(ah7, bl8) | 0;
        hi = hi + Math.imul(ah7, bh8) | 0;
        lo = lo + Math.imul(al6, bl9) | 0;
        mid = mid + Math.imul(al6, bh9) | 0;
        mid = mid + Math.imul(ah6, bl9) | 0;
        hi = hi + Math.imul(ah6, bh9) | 0;
        var w15 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w15 >>> 26) | 0;
        w15 &= 67108863;
        lo = Math.imul(al9, bl7);
        mid = Math.imul(al9, bh7);
        mid = mid + Math.imul(ah9, bl7) | 0;
        hi = Math.imul(ah9, bh7);
        lo = lo + Math.imul(al8, bl8) | 0;
        mid = mid + Math.imul(al8, bh8) | 0;
        mid = mid + Math.imul(ah8, bl8) | 0;
        hi = hi + Math.imul(ah8, bh8) | 0;
        lo = lo + Math.imul(al7, bl9) | 0;
        mid = mid + Math.imul(al7, bh9) | 0;
        mid = mid + Math.imul(ah7, bl9) | 0;
        hi = hi + Math.imul(ah7, bh9) | 0;
        var w16 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w16 >>> 26) | 0;
        w16 &= 67108863;
        lo = Math.imul(al9, bl8);
        mid = Math.imul(al9, bh8);
        mid = mid + Math.imul(ah9, bl8) | 0;
        hi = Math.imul(ah9, bh8);
        lo = lo + Math.imul(al8, bl9) | 0;
        mid = mid + Math.imul(al8, bh9) | 0;
        mid = mid + Math.imul(ah8, bl9) | 0;
        hi = hi + Math.imul(ah8, bh9) | 0;
        var w17 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w17 >>> 26) | 0;
        w17 &= 67108863;
        lo = Math.imul(al9, bl9);
        mid = Math.imul(al9, bh9);
        mid = mid + Math.imul(ah9, bl9) | 0;
        hi = Math.imul(ah9, bh9);
        var w18 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
        c = (hi + (mid >>> 13) | 0) + (w18 >>> 26) | 0;
        w18 &= 67108863;
        o[0] = w0;
        o[1] = w1;
        o[2] = w2;
        o[3] = w3;
        o[4] = w4;
        o[5] = w5;
        o[6] = w6;
        o[7] = w7;
        o[8] = w8;
        o[9] = w9;
        o[10] = w10;
        o[11] = w11;
        o[12] = w12;
        o[13] = w13;
        o[14] = w14;
        o[15] = w15;
        o[16] = w16;
        o[17] = w17;
        o[18] = w18;
        if (c !== 0) {
          o[19] = c;
          out.length++;
        }
        return out;
      };
      if (!Math.imul) {
        comb10MulTo = smallMulTo;
      }
      function bigMulTo(self, num, out) {
        out.negative = num.negative ^ self.negative;
        out.length = self.length + num.length;
        var carry = 0;
        var hncarry = 0;
        for (var k = 0; k < out.length - 1; k++) {
          var ncarry = hncarry;
          hncarry = 0;
          var rword = carry & 67108863;
          var maxJ = Math.min(k, num.length - 1);
          for (var j = Math.max(0, k - self.length + 1); j <= maxJ; j++) {
            var i = k - j;
            var a = self.words[i] | 0;
            var b = num.words[j] | 0;
            var r = a * b;
            var lo = r & 67108863;
            ncarry = ncarry + (r / 67108864 | 0) | 0;
            lo = lo + rword | 0;
            rword = lo & 67108863;
            ncarry = ncarry + (lo >>> 26) | 0;
            hncarry += ncarry >>> 26;
            ncarry &= 67108863;
          }
          out.words[k] = rword;
          carry = ncarry;
          ncarry = hncarry;
        }
        if (carry !== 0) {
          out.words[k] = carry;
        } else {
          out.length--;
        }
        return out.strip();
      }
      function jumboMulTo(self, num, out) {
        var fftm = new FFTM();
        return fftm.mulp(self, num, out);
      }
      BN.prototype.mulTo = function mulTo(num, out) {
        var res;
        var len = this.length + num.length;
        if (this.length === 10 && num.length === 10) {
          res = comb10MulTo(this, num, out);
        } else if (len < 63) {
          res = smallMulTo(this, num, out);
        } else if (len < 1024) {
          res = bigMulTo(this, num, out);
        } else {
          res = jumboMulTo(this, num, out);
        }
        return res;
      };
      function FFTM(x, y) {
        this.x = x;
        this.y = y;
      }
      FFTM.prototype.makeRBT = function makeRBT(N) {
        var t = new Array(N);
        var l = BN.prototype._countBits(N) - 1;
        for (var i = 0; i < N; i++) {
          t[i] = this.revBin(i, l, N);
        }
        return t;
      };
      FFTM.prototype.revBin = function revBin(x, l, N) {
        if (x === 0 || x === N - 1) return x;
        var rb = 0;
        for (var i = 0; i < l; i++) {
          rb |= (x & 1) << l - i - 1;
          x >>= 1;
        }
        return rb;
      };
      FFTM.prototype.permute = function permute(rbt, rws, iws, rtws, itws, N) {
        for (var i = 0; i < N; i++) {
          rtws[i] = rws[rbt[i]];
          itws[i] = iws[rbt[i]];
        }
      };
      FFTM.prototype.transform = function transform(rws, iws, rtws, itws, N, rbt) {
        this.permute(rbt, rws, iws, rtws, itws, N);
        for (var s = 1; s < N; s <<= 1) {
          var l = s << 1;
          var rtwdf = Math.cos(2 * Math.PI / l);
          var itwdf = Math.sin(2 * Math.PI / l);
          for (var p = 0; p < N; p += l) {
            var rtwdf_ = rtwdf;
            var itwdf_ = itwdf;
            for (var j = 0; j < s; j++) {
              var re = rtws[p + j];
              var ie = itws[p + j];
              var ro = rtws[p + j + s];
              var io = itws[p + j + s];
              var rx = rtwdf_ * ro - itwdf_ * io;
              io = rtwdf_ * io + itwdf_ * ro;
              ro = rx;
              rtws[p + j] = re + ro;
              itws[p + j] = ie + io;
              rtws[p + j + s] = re - ro;
              itws[p + j + s] = ie - io;
              if (j !== l) {
                rx = rtwdf * rtwdf_ - itwdf * itwdf_;
                itwdf_ = rtwdf * itwdf_ + itwdf * rtwdf_;
                rtwdf_ = rx;
              }
            }
          }
        }
      };
      FFTM.prototype.guessLen13b = function guessLen13b(n, m) {
        var N = Math.max(m, n) | 1;
        var odd = N & 1;
        var i = 0;
        for (N = N / 2 | 0; N; N = N >>> 1) {
          i++;
        }
        return 1 << i + 1 + odd;
      };
      FFTM.prototype.conjugate = function conjugate(rws, iws, N) {
        if (N <= 1) return;
        for (var i = 0; i < N / 2; i++) {
          var t = rws[i];
          rws[i] = rws[N - i - 1];
          rws[N - i - 1] = t;
          t = iws[i];
          iws[i] = -iws[N - i - 1];
          iws[N - i - 1] = -t;
        }
      };
      FFTM.prototype.normalize13b = function normalize13b(ws, N) {
        var carry = 0;
        for (var i = 0; i < N / 2; i++) {
          var w = Math.round(ws[2 * i + 1] / N) * 8192 + Math.round(ws[2 * i] / N) + carry;
          ws[i] = w & 67108863;
          if (w < 67108864) {
            carry = 0;
          } else {
            carry = w / 67108864 | 0;
          }
        }
        return ws;
      };
      FFTM.prototype.convert13b = function convert13b(ws, len, rws, N) {
        var carry = 0;
        for (var i = 0; i < len; i++) {
          carry = carry + (ws[i] | 0);
          rws[2 * i] = carry & 8191;
          carry = carry >>> 13;
          rws[2 * i + 1] = carry & 8191;
          carry = carry >>> 13;
        }
        for (i = 2 * len; i < N; ++i) {
          rws[i] = 0;
        }
        assert2(carry === 0);
        assert2((carry & ~8191) === 0);
      };
      FFTM.prototype.stub = function stub(N) {
        var ph = new Array(N);
        for (var i = 0; i < N; i++) {
          ph[i] = 0;
        }
        return ph;
      };
      FFTM.prototype.mulp = function mulp(x, y, out) {
        var N = 2 * this.guessLen13b(x.length, y.length);
        var rbt = this.makeRBT(N);
        var _ = this.stub(N);
        var rws = new Array(N);
        var rwst = new Array(N);
        var iwst = new Array(N);
        var nrws = new Array(N);
        var nrwst = new Array(N);
        var niwst = new Array(N);
        var rmws = out.words;
        rmws.length = N;
        this.convert13b(x.words, x.length, rws, N);
        this.convert13b(y.words, y.length, nrws, N);
        this.transform(rws, _, rwst, iwst, N, rbt);
        this.transform(nrws, _, nrwst, niwst, N, rbt);
        for (var i = 0; i < N; i++) {
          var rx = rwst[i] * nrwst[i] - iwst[i] * niwst[i];
          iwst[i] = rwst[i] * niwst[i] + iwst[i] * nrwst[i];
          rwst[i] = rx;
        }
        this.conjugate(rwst, iwst, N);
        this.transform(rwst, iwst, rmws, _, N, rbt);
        this.conjugate(rmws, _, N);
        this.normalize13b(rmws, N);
        out.negative = x.negative ^ y.negative;
        out.length = x.length + y.length;
        return out.strip();
      };
      BN.prototype.mul = function mul(num) {
        var out = new BN(null);
        out.words = new Array(this.length + num.length);
        return this.mulTo(num, out);
      };
      BN.prototype.mulf = function mulf(num) {
        var out = new BN(null);
        out.words = new Array(this.length + num.length);
        return jumboMulTo(this, num, out);
      };
      BN.prototype.imul = function imul(num) {
        return this.clone().mulTo(num, this);
      };
      BN.prototype.imuln = function imuln(num) {
        assert2(typeof num === "number");
        assert2(num < 67108864);
        var carry = 0;
        for (var i = 0; i < this.length; i++) {
          var w = (this.words[i] | 0) * num;
          var lo = (w & 67108863) + (carry & 67108863);
          carry >>= 26;
          carry += w / 67108864 | 0;
          carry += lo >>> 26;
          this.words[i] = lo & 67108863;
        }
        if (carry !== 0) {
          this.words[i] = carry;
          this.length++;
        }
        if (num === 0) {
          this.length = 1;
          this._normSign();
        }
        return this;
      };
      BN.prototype.muln = function muln(num) {
        return this.clone().imuln(num);
      };
      BN.prototype.sqr = function sqr() {
        return this.mul(this);
      };
      BN.prototype.isqr = function isqr() {
        return this.imul(this.clone());
      };
      BN.prototype.pow = function pow(num) {
        var w = toBitArray(num);
        if (w.length === 0) return new BN(1);
        var res = this;
        for (var i = 0; i < w.length; i++, res = res.sqr()) {
          if (w[i] !== 0) break;
        }
        if (++i < w.length) {
          for (var q = res.sqr(); i < w.length; i++, q = q.sqr()) {
            if (w[i] === 0) continue;
            res = res.mul(q);
          }
        }
        return res;
      };
      BN.prototype.iushln = function iushln(bits) {
        assert2(typeof bits === "number" && bits >= 0);
        var r = bits % 26;
        var s = (bits - r) / 26;
        var carryMask = 67108863 >>> 26 - r << 26 - r;
        var i;
        if (r !== 0) {
          var carry = 0;
          for (i = 0; i < this.length; i++) {
            var newCarry = this.words[i] & carryMask;
            var c = (this.words[i] | 0) - newCarry << r;
            this.words[i] = c | carry;
            carry = newCarry >>> 26 - r;
          }
          if (carry) {
            this.words[i] = carry;
            this.length++;
          }
        }
        if (s !== 0) {
          for (i = this.length - 1; i >= 0; i--) {
            this.words[i + s] = this.words[i];
          }
          for (i = 0; i < s; i++) {
            this.words[i] = 0;
          }
          this.length += s;
        }
        return this.strip();
      };
      BN.prototype.ishln = function ishln(bits) {
        assert2(this.negative === 0);
        return this.iushln(bits);
      };
      BN.prototype.iushrn = function iushrn(bits, hint, extended) {
        assert2(typeof bits === "number" && bits >= 0);
        var h;
        if (hint) {
          h = (hint - hint % 26) / 26;
        } else {
          h = 0;
        }
        var r = bits % 26;
        var s = Math.min((bits - r) / 26, this.length);
        var mask = 67108863 ^ 67108863 >>> r << r;
        var maskedWords = extended;
        h -= s;
        h = Math.max(0, h);
        if (maskedWords) {
          for (var i = 0; i < s; i++) {
            maskedWords.words[i] = this.words[i];
          }
          maskedWords.length = s;
        }
        if (s === 0) {
        } else if (this.length > s) {
          this.length -= s;
          for (i = 0; i < this.length; i++) {
            this.words[i] = this.words[i + s];
          }
        } else {
          this.words[0] = 0;
          this.length = 1;
        }
        var carry = 0;
        for (i = this.length - 1; i >= 0 && (carry !== 0 || i >= h); i--) {
          var word = this.words[i] | 0;
          this.words[i] = carry << 26 - r | word >>> r;
          carry = word & mask;
        }
        if (maskedWords && carry !== 0) {
          maskedWords.words[maskedWords.length++] = carry;
        }
        if (this.length === 0) {
          this.words[0] = 0;
          this.length = 1;
        }
        return this.strip();
      };
      BN.prototype.ishrn = function ishrn(bits, hint, extended) {
        assert2(this.negative === 0);
        return this.iushrn(bits, hint, extended);
      };
      BN.prototype.shln = function shln(bits) {
        return this.clone().ishln(bits);
      };
      BN.prototype.ushln = function ushln(bits) {
        return this.clone().iushln(bits);
      };
      BN.prototype.shrn = function shrn(bits) {
        return this.clone().ishrn(bits);
      };
      BN.prototype.ushrn = function ushrn(bits) {
        return this.clone().iushrn(bits);
      };
      BN.prototype.testn = function testn(bit) {
        assert2(typeof bit === "number" && bit >= 0);
        var r = bit % 26;
        var s = (bit - r) / 26;
        var q = 1 << r;
        if (this.length <= s) return false;
        var w = this.words[s];
        return !!(w & q);
      };
      BN.prototype.imaskn = function imaskn(bits) {
        assert2(typeof bits === "number" && bits >= 0);
        var r = bits % 26;
        var s = (bits - r) / 26;
        assert2(this.negative === 0, "imaskn works only with positive numbers");
        if (this.length <= s) {
          return this;
        }
        if (r !== 0) {
          s++;
        }
        this.length = Math.min(s, this.length);
        if (r !== 0) {
          var mask = 67108863 ^ 67108863 >>> r << r;
          this.words[this.length - 1] &= mask;
        }
        if (this.length === 0) {
          this.words[0] = 0;
          this.length = 1;
        }
        return this.strip();
      };
      BN.prototype.maskn = function maskn(bits) {
        return this.clone().imaskn(bits);
      };
      BN.prototype.iaddn = function iaddn(num) {
        assert2(typeof num === "number");
        assert2(num < 67108864);
        if (num < 0) return this.isubn(-num);
        if (this.negative !== 0) {
          if (this.length === 1 && (this.words[0] | 0) < num) {
            this.words[0] = num - (this.words[0] | 0);
            this.negative = 0;
            return this;
          }
          this.negative = 0;
          this.isubn(num);
          this.negative = 1;
          return this;
        }
        return this._iaddn(num);
      };
      BN.prototype._iaddn = function _iaddn(num) {
        this.words[0] += num;
        for (var i = 0; i < this.length && this.words[i] >= 67108864; i++) {
          this.words[i] -= 67108864;
          if (i === this.length - 1) {
            this.words[i + 1] = 1;
          } else {
            this.words[i + 1]++;
          }
        }
        this.length = Math.max(this.length, i + 1);
        return this;
      };
      BN.prototype.isubn = function isubn(num) {
        assert2(typeof num === "number");
        assert2(num < 67108864);
        if (num < 0) return this.iaddn(-num);
        if (this.negative !== 0) {
          this.negative = 0;
          this.iaddn(num);
          this.negative = 1;
          return this;
        }
        this.words[0] -= num;
        if (this.length === 1 && this.words[0] < 0) {
          this.words[0] = -this.words[0];
          this.negative = 1;
        } else {
          for (var i = 0; i < this.length && this.words[i] < 0; i++) {
            this.words[i] += 67108864;
            this.words[i + 1] -= 1;
          }
        }
        return this.strip();
      };
      BN.prototype.addn = function addn(num) {
        return this.clone().iaddn(num);
      };
      BN.prototype.subn = function subn(num) {
        return this.clone().isubn(num);
      };
      BN.prototype.iabs = function iabs() {
        this.negative = 0;
        return this;
      };
      BN.prototype.abs = function abs() {
        return this.clone().iabs();
      };
      BN.prototype._ishlnsubmul = function _ishlnsubmul(num, mul, shift) {
        var len = num.length + shift;
        var i;
        this._expand(len);
        var w;
        var carry = 0;
        for (i = 0; i < num.length; i++) {
          w = (this.words[i + shift] | 0) + carry;
          var right = (num.words[i] | 0) * mul;
          w -= right & 67108863;
          carry = (w >> 26) - (right / 67108864 | 0);
          this.words[i + shift] = w & 67108863;
        }
        for (; i < this.length - shift; i++) {
          w = (this.words[i + shift] | 0) + carry;
          carry = w >> 26;
          this.words[i + shift] = w & 67108863;
        }
        if (carry === 0) return this.strip();
        assert2(carry === -1);
        carry = 0;
        for (i = 0; i < this.length; i++) {
          w = -(this.words[i] | 0) + carry;
          carry = w >> 26;
          this.words[i] = w & 67108863;
        }
        this.negative = 1;
        return this.strip();
      };
      BN.prototype._wordDiv = function _wordDiv(num, mode) {
        var shift = this.length - num.length;
        var a = this.clone();
        var b = num;
        var bhi = b.words[b.length - 1] | 0;
        var bhiBits = this._countBits(bhi);
        shift = 26 - bhiBits;
        if (shift !== 0) {
          b = b.ushln(shift);
          a.iushln(shift);
          bhi = b.words[b.length - 1] | 0;
        }
        var m = a.length - b.length;
        var q;
        if (mode !== "mod") {
          q = new BN(null);
          q.length = m + 1;
          q.words = new Array(q.length);
          for (var i = 0; i < q.length; i++) {
            q.words[i] = 0;
          }
        }
        var diff = a.clone()._ishlnsubmul(b, 1, m);
        if (diff.negative === 0) {
          a = diff;
          if (q) {
            q.words[m] = 1;
          }
        }
        for (var j = m - 1; j >= 0; j--) {
          var qj = (a.words[b.length + j] | 0) * 67108864 + (a.words[b.length + j - 1] | 0);
          qj = Math.min(qj / bhi | 0, 67108863);
          a._ishlnsubmul(b, qj, j);
          while (a.negative !== 0) {
            qj--;
            a.negative = 0;
            a._ishlnsubmul(b, 1, j);
            if (!a.isZero()) {
              a.negative ^= 1;
            }
          }
          if (q) {
            q.words[j] = qj;
          }
        }
        if (q) {
          q.strip();
        }
        a.strip();
        if (mode !== "div" && shift !== 0) {
          a.iushrn(shift);
        }
        return {
          div: q || null,
          mod: a
        };
      };
      BN.prototype.divmod = function divmod(num, mode, positive) {
        assert2(!num.isZero());
        if (this.isZero()) {
          return {
            div: new BN(0),
            mod: new BN(0)
          };
        }
        var div, mod, res;
        if (this.negative !== 0 && num.negative === 0) {
          res = this.neg().divmod(num, mode);
          if (mode !== "mod") {
            div = res.div.neg();
          }
          if (mode !== "div") {
            mod = res.mod.neg();
            if (positive && mod.negative !== 0) {
              mod.iadd(num);
            }
          }
          return {
            div,
            mod
          };
        }
        if (this.negative === 0 && num.negative !== 0) {
          res = this.divmod(num.neg(), mode);
          if (mode !== "mod") {
            div = res.div.neg();
          }
          return {
            div,
            mod: res.mod
          };
        }
        if ((this.negative & num.negative) !== 0) {
          res = this.neg().divmod(num.neg(), mode);
          if (mode !== "div") {
            mod = res.mod.neg();
            if (positive && mod.negative !== 0) {
              mod.isub(num);
            }
          }
          return {
            div: res.div,
            mod
          };
        }
        if (num.length > this.length || this.cmp(num) < 0) {
          return {
            div: new BN(0),
            mod: this
          };
        }
        if (num.length === 1) {
          if (mode === "div") {
            return {
              div: this.divn(num.words[0]),
              mod: null
            };
          }
          if (mode === "mod") {
            return {
              div: null,
              mod: new BN(this.modn(num.words[0]))
            };
          }
          return {
            div: this.divn(num.words[0]),
            mod: new BN(this.modn(num.words[0]))
          };
        }
        return this._wordDiv(num, mode);
      };
      BN.prototype.div = function div(num) {
        return this.divmod(num, "div", false).div;
      };
      BN.prototype.mod = function mod(num) {
        return this.divmod(num, "mod", false).mod;
      };
      BN.prototype.umod = function umod(num) {
        return this.divmod(num, "mod", true).mod;
      };
      BN.prototype.divRound = function divRound(num) {
        var dm = this.divmod(num);
        if (dm.mod.isZero()) return dm.div;
        var mod = dm.mod.abs();
        var half = num.abs().iushrn(1);
        var r2 = num.words[0] & 1;
        var cmp = mod.cmp(half);
        if (cmp < 0 || r2 === 1 && cmp === 0) return dm.div;
        var up = new BN(1);
        up.negative = this.negative ^ num.negative;
        return dm.div.iadd(up);
      };
      BN.prototype.modn = function modn(num) {
        assert2(num <= 67108863);
        var p = (1 << 26) % num;
        var acc = 0;
        for (var i = this.length - 1; i >= 0; i--) {
          acc = (p * acc + (this.words[i] | 0)) % num;
        }
        return acc;
      };
      BN.prototype.idivn = function idivn(num) {
        assert2(num <= 67108863);
        var carry = 0;
        for (var i = this.length - 1; i >= 0; i--) {
          var w = (this.words[i] | 0) + carry * 67108864;
          this.words[i] = w / num | 0;
          carry = w % num;
        }
        return this.strip();
      };
      BN.prototype.divn = function divn(num) {
        return this.clone().idivn(num);
      };
      BN.prototype.egcd = function egcd(p) {
        assert2(p.negative === 0);
        assert2(!p.isZero());
        var x = this;
        var y = p.clone();
        if (x.negative !== 0) {
          x = x.umod(p);
        } else {
          x = x.clone();
        }
        var A = new BN(1);
        var B = new BN(0);
        var C = new BN(0);
        var D = new BN(1);
        var g = 0;
        while (x.isEven() && y.isEven()) {
          x.iushrn(1);
          y.iushrn(1);
          ++g;
        }
        var yp = y.clone();
        var xp = x.clone();
        while (!x.isZero()) {
          for (var i = 0, im = 1; (x.words[0] & im) === 0 && i < 26; ++i, im <<= 1) ;
          if (i > 0) {
            x.iushrn(i);
            while (i-- > 0) {
              if (A.isOdd() || B.isOdd()) {
                A.iadd(yp);
                B.isub(xp);
              }
              A.iushrn(1);
              B.iushrn(1);
            }
          }
          for (var j = 0, jm = 1; (y.words[0] & jm) === 0 && j < 26; ++j, jm <<= 1) ;
          if (j > 0) {
            y.iushrn(j);
            while (j-- > 0) {
              if (C.isOdd() || D.isOdd()) {
                C.iadd(yp);
                D.isub(xp);
              }
              C.iushrn(1);
              D.iushrn(1);
            }
          }
          if (x.cmp(y) >= 0) {
            x.isub(y);
            A.isub(C);
            B.isub(D);
          } else {
            y.isub(x);
            C.isub(A);
            D.isub(B);
          }
        }
        return {
          a: C,
          b: D,
          gcd: y.iushln(g)
        };
      };
      BN.prototype._invmp = function _invmp(p) {
        assert2(p.negative === 0);
        assert2(!p.isZero());
        var a = this;
        var b = p.clone();
        if (a.negative !== 0) {
          a = a.umod(p);
        } else {
          a = a.clone();
        }
        var x1 = new BN(1);
        var x2 = new BN(0);
        var delta = b.clone();
        while (a.cmpn(1) > 0 && b.cmpn(1) > 0) {
          for (var i = 0, im = 1; (a.words[0] & im) === 0 && i < 26; ++i, im <<= 1) ;
          if (i > 0) {
            a.iushrn(i);
            while (i-- > 0) {
              if (x1.isOdd()) {
                x1.iadd(delta);
              }
              x1.iushrn(1);
            }
          }
          for (var j = 0, jm = 1; (b.words[0] & jm) === 0 && j < 26; ++j, jm <<= 1) ;
          if (j > 0) {
            b.iushrn(j);
            while (j-- > 0) {
              if (x2.isOdd()) {
                x2.iadd(delta);
              }
              x2.iushrn(1);
            }
          }
          if (a.cmp(b) >= 0) {
            a.isub(b);
            x1.isub(x2);
          } else {
            b.isub(a);
            x2.isub(x1);
          }
        }
        var res;
        if (a.cmpn(1) === 0) {
          res = x1;
        } else {
          res = x2;
        }
        if (res.cmpn(0) < 0) {
          res.iadd(p);
        }
        return res;
      };
      BN.prototype.gcd = function gcd(num) {
        if (this.isZero()) return num.abs();
        if (num.isZero()) return this.abs();
        var a = this.clone();
        var b = num.clone();
        a.negative = 0;
        b.negative = 0;
        for (var shift = 0; a.isEven() && b.isEven(); shift++) {
          a.iushrn(1);
          b.iushrn(1);
        }
        do {
          while (a.isEven()) {
            a.iushrn(1);
          }
          while (b.isEven()) {
            b.iushrn(1);
          }
          var r = a.cmp(b);
          if (r < 0) {
            var t = a;
            a = b;
            b = t;
          } else if (r === 0 || b.cmpn(1) === 0) {
            break;
          }
          a.isub(b);
        } while (true);
        return b.iushln(shift);
      };
      BN.prototype.invm = function invm(num) {
        return this.egcd(num).a.umod(num);
      };
      BN.prototype.isEven = function isEven() {
        return (this.words[0] & 1) === 0;
      };
      BN.prototype.isOdd = function isOdd() {
        return (this.words[0] & 1) === 1;
      };
      BN.prototype.andln = function andln(num) {
        return this.words[0] & num;
      };
      BN.prototype.bincn = function bincn(bit) {
        assert2(typeof bit === "number");
        var r = bit % 26;
        var s = (bit - r) / 26;
        var q = 1 << r;
        if (this.length <= s) {
          this._expand(s + 1);
          this.words[s] |= q;
          return this;
        }
        var carry = q;
        for (var i = s; carry !== 0 && i < this.length; i++) {
          var w = this.words[i] | 0;
          w += carry;
          carry = w >>> 26;
          w &= 67108863;
          this.words[i] = w;
        }
        if (carry !== 0) {
          this.words[i] = carry;
          this.length++;
        }
        return this;
      };
      BN.prototype.isZero = function isZero() {
        return this.length === 1 && this.words[0] === 0;
      };
      BN.prototype.cmpn = function cmpn(num) {
        var negative = num < 0;
        if (this.negative !== 0 && !negative) return -1;
        if (this.negative === 0 && negative) return 1;
        this.strip();
        var res;
        if (this.length > 1) {
          res = 1;
        } else {
          if (negative) {
            num = -num;
          }
          assert2(num <= 67108863, "Number is too big");
          var w = this.words[0] | 0;
          res = w === num ? 0 : w < num ? -1 : 1;
        }
        if (this.negative !== 0) return -res | 0;
        return res;
      };
      BN.prototype.cmp = function cmp(num) {
        if (this.negative !== 0 && num.negative === 0) return -1;
        if (this.negative === 0 && num.negative !== 0) return 1;
        var res = this.ucmp(num);
        if (this.negative !== 0) return -res | 0;
        return res;
      };
      BN.prototype.ucmp = function ucmp(num) {
        if (this.length > num.length) return 1;
        if (this.length < num.length) return -1;
        var res = 0;
        for (var i = this.length - 1; i >= 0; i--) {
          var a = this.words[i] | 0;
          var b = num.words[i] | 0;
          if (a === b) continue;
          if (a < b) {
            res = -1;
          } else if (a > b) {
            res = 1;
          }
          break;
        }
        return res;
      };
      BN.prototype.gtn = function gtn(num) {
        return this.cmpn(num) === 1;
      };
      BN.prototype.gt = function gt(num) {
        return this.cmp(num) === 1;
      };
      BN.prototype.gten = function gten(num) {
        return this.cmpn(num) >= 0;
      };
      BN.prototype.gte = function gte(num) {
        return this.cmp(num) >= 0;
      };
      BN.prototype.ltn = function ltn(num) {
        return this.cmpn(num) === -1;
      };
      BN.prototype.lt = function lt(num) {
        return this.cmp(num) === -1;
      };
      BN.prototype.lten = function lten(num) {
        return this.cmpn(num) <= 0;
      };
      BN.prototype.lte = function lte(num) {
        return this.cmp(num) <= 0;
      };
      BN.prototype.eqn = function eqn(num) {
        return this.cmpn(num) === 0;
      };
      BN.prototype.eq = function eq(num) {
        return this.cmp(num) === 0;
      };
      BN.red = function red(num) {
        return new Red(num);
      };
      BN.prototype.toRed = function toRed(ctx) {
        assert2(!this.red, "Already a number in reduction context");
        assert2(this.negative === 0, "red works only with positives");
        return ctx.convertTo(this)._forceRed(ctx);
      };
      BN.prototype.fromRed = function fromRed() {
        assert2(this.red, "fromRed works only with numbers in reduction context");
        return this.red.convertFrom(this);
      };
      BN.prototype._forceRed = function _forceRed(ctx) {
        this.red = ctx;
        return this;
      };
      BN.prototype.forceRed = function forceRed(ctx) {
        assert2(!this.red, "Already a number in reduction context");
        return this._forceRed(ctx);
      };
      BN.prototype.redAdd = function redAdd(num) {
        assert2(this.red, "redAdd works only with red numbers");
        return this.red.add(this, num);
      };
      BN.prototype.redIAdd = function redIAdd(num) {
        assert2(this.red, "redIAdd works only with red numbers");
        return this.red.iadd(this, num);
      };
      BN.prototype.redSub = function redSub(num) {
        assert2(this.red, "redSub works only with red numbers");
        return this.red.sub(this, num);
      };
      BN.prototype.redISub = function redISub(num) {
        assert2(this.red, "redISub works only with red numbers");
        return this.red.isub(this, num);
      };
      BN.prototype.redShl = function redShl(num) {
        assert2(this.red, "redShl works only with red numbers");
        return this.red.shl(this, num);
      };
      BN.prototype.redMul = function redMul(num) {
        assert2(this.red, "redMul works only with red numbers");
        this.red._verify2(this, num);
        return this.red.mul(this, num);
      };
      BN.prototype.redIMul = function redIMul(num) {
        assert2(this.red, "redMul works only with red numbers");
        this.red._verify2(this, num);
        return this.red.imul(this, num);
      };
      BN.prototype.redSqr = function redSqr() {
        assert2(this.red, "redSqr works only with red numbers");
        this.red._verify1(this);
        return this.red.sqr(this);
      };
      BN.prototype.redISqr = function redISqr() {
        assert2(this.red, "redISqr works only with red numbers");
        this.red._verify1(this);
        return this.red.isqr(this);
      };
      BN.prototype.redSqrt = function redSqrt() {
        assert2(this.red, "redSqrt works only with red numbers");
        this.red._verify1(this);
        return this.red.sqrt(this);
      };
      BN.prototype.redInvm = function redInvm() {
        assert2(this.red, "redInvm works only with red numbers");
        this.red._verify1(this);
        return this.red.invm(this);
      };
      BN.prototype.redNeg = function redNeg() {
        assert2(this.red, "redNeg works only with red numbers");
        this.red._verify1(this);
        return this.red.neg(this);
      };
      BN.prototype.redPow = function redPow(num) {
        assert2(this.red && !num.red, "redPow(normalNum)");
        this.red._verify1(this);
        return this.red.pow(this, num);
      };
      var primes = {
        k256: null,
        p224: null,
        p192: null,
        p25519: null
      };
      function MPrime(name, p) {
        this.name = name;
        this.p = new BN(p, 16);
        this.n = this.p.bitLength();
        this.k = new BN(1).iushln(this.n).isub(this.p);
        this.tmp = this._tmp();
      }
      MPrime.prototype._tmp = function _tmp() {
        var tmp = new BN(null);
        tmp.words = new Array(Math.ceil(this.n / 13));
        return tmp;
      };
      MPrime.prototype.ireduce = function ireduce(num) {
        var r = num;
        var rlen;
        do {
          this.split(r, this.tmp);
          r = this.imulK(r);
          r = r.iadd(this.tmp);
          rlen = r.bitLength();
        } while (rlen > this.n);
        var cmp = rlen < this.n ? -1 : r.ucmp(this.p);
        if (cmp === 0) {
          r.words[0] = 0;
          r.length = 1;
        } else if (cmp > 0) {
          r.isub(this.p);
        } else {
          if (r.strip !== void 0) {
            r.strip();
          } else {
            r._strip();
          }
        }
        return r;
      };
      MPrime.prototype.split = function split(input, out) {
        input.iushrn(this.n, 0, out);
      };
      MPrime.prototype.imulK = function imulK(num) {
        return num.imul(this.k);
      };
      function K256() {
        MPrime.call(
          this,
          "k256",
          "ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff fffffffe fffffc2f"
        );
      }
      inherits(K256, MPrime);
      K256.prototype.split = function split(input, output) {
        var mask = 4194303;
        var outLen = Math.min(input.length, 9);
        for (var i = 0; i < outLen; i++) {
          output.words[i] = input.words[i];
        }
        output.length = outLen;
        if (input.length <= 9) {
          input.words[0] = 0;
          input.length = 1;
          return;
        }
        var prev = input.words[9];
        output.words[output.length++] = prev & mask;
        for (i = 10; i < input.length; i++) {
          var next = input.words[i] | 0;
          input.words[i - 10] = (next & mask) << 4 | prev >>> 22;
          prev = next;
        }
        prev >>>= 22;
        input.words[i - 10] = prev;
        if (prev === 0 && input.length > 10) {
          input.length -= 10;
        } else {
          input.length -= 9;
        }
      };
      K256.prototype.imulK = function imulK(num) {
        num.words[num.length] = 0;
        num.words[num.length + 1] = 0;
        num.length += 2;
        var lo = 0;
        for (var i = 0; i < num.length; i++) {
          var w = num.words[i] | 0;
          lo += w * 977;
          num.words[i] = lo & 67108863;
          lo = w * 64 + (lo / 67108864 | 0);
        }
        if (num.words[num.length - 1] === 0) {
          num.length--;
          if (num.words[num.length - 1] === 0) {
            num.length--;
          }
        }
        return num;
      };
      function P224() {
        MPrime.call(
          this,
          "p224",
          "ffffffff ffffffff ffffffff ffffffff 00000000 00000000 00000001"
        );
      }
      inherits(P224, MPrime);
      function P192() {
        MPrime.call(
          this,
          "p192",
          "ffffffff ffffffff ffffffff fffffffe ffffffff ffffffff"
        );
      }
      inherits(P192, MPrime);
      function P25519() {
        MPrime.call(
          this,
          "25519",
          "7fffffffffffffff ffffffffffffffff ffffffffffffffff ffffffffffffffed"
        );
      }
      inherits(P25519, MPrime);
      P25519.prototype.imulK = function imulK(num) {
        var carry = 0;
        for (var i = 0; i < num.length; i++) {
          var hi = (num.words[i] | 0) * 19 + carry;
          var lo = hi & 67108863;
          hi >>>= 26;
          num.words[i] = lo;
          carry = hi;
        }
        if (carry !== 0) {
          num.words[num.length++] = carry;
        }
        return num;
      };
      BN._prime = function prime(name) {
        if (primes[name]) return primes[name];
        var prime2;
        if (name === "k256") {
          prime2 = new K256();
        } else if (name === "p224") {
          prime2 = new P224();
        } else if (name === "p192") {
          prime2 = new P192();
        } else if (name === "p25519") {
          prime2 = new P25519();
        } else {
          throw new Error("Unknown prime " + name);
        }
        primes[name] = prime2;
        return prime2;
      };
      function Red(m) {
        if (typeof m === "string") {
          var prime = BN._prime(m);
          this.m = prime.p;
          this.prime = prime;
        } else {
          assert2(m.gtn(1), "modulus must be greater than 1");
          this.m = m;
          this.prime = null;
        }
      }
      Red.prototype._verify1 = function _verify1(a) {
        assert2(a.negative === 0, "red works only with positives");
        assert2(a.red, "red works only with red numbers");
      };
      Red.prototype._verify2 = function _verify2(a, b) {
        assert2((a.negative | b.negative) === 0, "red works only with positives");
        assert2(
          a.red && a.red === b.red,
          "red works only with red numbers"
        );
      };
      Red.prototype.imod = function imod(a) {
        if (this.prime) return this.prime.ireduce(a)._forceRed(this);
        return a.umod(this.m)._forceRed(this);
      };
      Red.prototype.neg = function neg(a) {
        if (a.isZero()) {
          return a.clone();
        }
        return this.m.sub(a)._forceRed(this);
      };
      Red.prototype.add = function add(a, b) {
        this._verify2(a, b);
        var res = a.add(b);
        if (res.cmp(this.m) >= 0) {
          res.isub(this.m);
        }
        return res._forceRed(this);
      };
      Red.prototype.iadd = function iadd(a, b) {
        this._verify2(a, b);
        var res = a.iadd(b);
        if (res.cmp(this.m) >= 0) {
          res.isub(this.m);
        }
        return res;
      };
      Red.prototype.sub = function sub(a, b) {
        this._verify2(a, b);
        var res = a.sub(b);
        if (res.cmpn(0) < 0) {
          res.iadd(this.m);
        }
        return res._forceRed(this);
      };
      Red.prototype.isub = function isub(a, b) {
        this._verify2(a, b);
        var res = a.isub(b);
        if (res.cmpn(0) < 0) {
          res.iadd(this.m);
        }
        return res;
      };
      Red.prototype.shl = function shl(a, num) {
        this._verify1(a);
        return this.imod(a.ushln(num));
      };
      Red.prototype.imul = function imul(a, b) {
        this._verify2(a, b);
        return this.imod(a.imul(b));
      };
      Red.prototype.mul = function mul(a, b) {
        this._verify2(a, b);
        return this.imod(a.mul(b));
      };
      Red.prototype.isqr = function isqr(a) {
        return this.imul(a, a.clone());
      };
      Red.prototype.sqr = function sqr(a) {
        return this.mul(a, a);
      };
      Red.prototype.sqrt = function sqrt(a) {
        if (a.isZero()) return a.clone();
        var mod3 = this.m.andln(3);
        assert2(mod3 % 2 === 1);
        if (mod3 === 3) {
          var pow = this.m.add(new BN(1)).iushrn(2);
          return this.pow(a, pow);
        }
        var q = this.m.subn(1);
        var s = 0;
        while (!q.isZero() && q.andln(1) === 0) {
          s++;
          q.iushrn(1);
        }
        assert2(!q.isZero());
        var one = new BN(1).toRed(this);
        var nOne = one.redNeg();
        var lpow = this.m.subn(1).iushrn(1);
        var z = this.m.bitLength();
        z = new BN(2 * z * z).toRed(this);
        while (this.pow(z, lpow).cmp(nOne) !== 0) {
          z.redIAdd(nOne);
        }
        var c = this.pow(z, q);
        var r = this.pow(a, q.addn(1).iushrn(1));
        var t = this.pow(a, q);
        var m = s;
        while (t.cmp(one) !== 0) {
          var tmp = t;
          for (var i = 0; tmp.cmp(one) !== 0; i++) {
            tmp = tmp.redSqr();
          }
          assert2(i < m);
          var b = this.pow(c, new BN(1).iushln(m - i - 1));
          r = r.redMul(b);
          c = b.redSqr();
          t = t.redMul(c);
          m = i;
        }
        return r;
      };
      Red.prototype.invm = function invm(a) {
        var inv = a._invmp(this.m);
        if (inv.negative !== 0) {
          inv.negative = 0;
          return this.imod(inv).redNeg();
        } else {
          return this.imod(inv);
        }
      };
      Red.prototype.pow = function pow(a, num) {
        if (num.isZero()) return new BN(1).toRed(this);
        if (num.cmpn(1) === 0) return a.clone();
        var windowSize = 4;
        var wnd = new Array(1 << windowSize);
        wnd[0] = new BN(1).toRed(this);
        wnd[1] = a;
        for (var i = 2; i < wnd.length; i++) {
          wnd[i] = this.mul(wnd[i - 1], a);
        }
        var res = wnd[0];
        var current = 0;
        var currentLen = 0;
        var start = num.bitLength() % 26;
        if (start === 0) {
          start = 26;
        }
        for (i = num.length - 1; i >= 0; i--) {
          var word = num.words[i];
          for (var j = start - 1; j >= 0; j--) {
            var bit = word >> j & 1;
            if (res !== wnd[0]) {
              res = this.sqr(res);
            }
            if (bit === 0 && current === 0) {
              currentLen = 0;
              continue;
            }
            current <<= 1;
            current |= bit;
            currentLen++;
            if (currentLen !== windowSize && (i !== 0 || j !== 0)) continue;
            res = this.mul(res, wnd[current]);
            currentLen = 0;
            current = 0;
          }
          start = 26;
        }
        return res;
      };
      Red.prototype.convertTo = function convertTo(num) {
        var r = num.umod(this.m);
        return r === num ? r.clone() : r;
      };
      Red.prototype.convertFrom = function convertFrom(num) {
        var res = num.clone();
        res.red = null;
        return res;
      };
      BN.mont = function mont(num) {
        return new Mont(num);
      };
      function Mont(m) {
        Red.call(this, m);
        this.shift = this.m.bitLength();
        if (this.shift % 26 !== 0) {
          this.shift += 26 - this.shift % 26;
        }
        this.r = new BN(1).iushln(this.shift);
        this.r2 = this.imod(this.r.sqr());
        this.rinv = this.r._invmp(this.m);
        this.minv = this.rinv.mul(this.r).isubn(1).div(this.m);
        this.minv = this.minv.umod(this.r);
        this.minv = this.r.sub(this.minv);
      }
      inherits(Mont, Red);
      Mont.prototype.convertTo = function convertTo(num) {
        return this.imod(num.ushln(this.shift));
      };
      Mont.prototype.convertFrom = function convertFrom(num) {
        var r = this.imod(num.mul(this.rinv));
        r.red = null;
        return r;
      };
      Mont.prototype.imul = function imul(a, b) {
        if (a.isZero() || b.isZero()) {
          a.words[0] = 0;
          a.length = 1;
          return a;
        }
        var t = a.imul(b);
        var c = t.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m);
        var u = t.isub(c).iushrn(this.shift);
        var res = u;
        if (u.cmp(this.m) >= 0) {
          res = u.isub(this.m);
        } else if (u.cmpn(0) < 0) {
          res = u.iadd(this.m);
        }
        return res._forceRed(this);
      };
      Mont.prototype.mul = function mul(a, b) {
        if (a.isZero() || b.isZero()) return new BN(0)._forceRed(this);
        var t = a.mul(b);
        var c = t.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m);
        var u = t.isub(c).iushrn(this.shift);
        var res = u;
        if (u.cmp(this.m) >= 0) {
          res = u.isub(this.m);
        } else if (u.cmpn(0) < 0) {
          res = u.iadd(this.m);
        }
        return res._forceRed(this);
      };
      Mont.prototype.invm = function invm(a) {
        var res = this.imod(a._invmp(this.m).mul(this.r2));
        return res._forceRed(this);
      };
    })(typeof module === "undefined" || module, exports);
  }
});

// node_modules/inherits/inherits_browser.js
var require_inherits_browser = __commonJS({
  "node_modules/inherits/inherits_browser.js"(exports, module) {
    if (typeof Object.create === "function") {
      module.exports = function inherits(ctor, superCtor) {
        if (superCtor) {
          ctor.super_ = superCtor;
          ctor.prototype = Object.create(superCtor.prototype, {
            constructor: {
              value: ctor,
              enumerable: false,
              writable: true,
              configurable: true
            }
          });
        }
      };
    } else {
      module.exports = function inherits(ctor, superCtor) {
        if (superCtor) {
          ctor.super_ = superCtor;
          var TempCtor = function() {
          };
          TempCtor.prototype = superCtor.prototype;
          ctor.prototype = new TempCtor();
          ctor.prototype.constructor = ctor;
        }
      };
    }
  }
});

// node_modules/inherits/inherits.js
var require_inherits = __commonJS({
  "node_modules/inherits/inherits.js"(exports, module) {
    try {
      util = __require("util");
      if (typeof util.inherits !== "function") throw "";
      module.exports = util.inherits;
    } catch (e) {
      module.exports = require_inherits_browser();
    }
    var util;
  }
});

// node_modules/safer-buffer/safer.js
var require_safer = __commonJS({
  "node_modules/safer-buffer/safer.js"(exports, module) {
    "use strict";
    var buffer = __require("buffer");
    var Buffer2 = buffer.Buffer;
    var safer = {};
    var key;
    for (key in buffer) {
      if (!buffer.hasOwnProperty(key)) continue;
      if (key === "SlowBuffer" || key === "Buffer") continue;
      safer[key] = buffer[key];
    }
    var Safer = safer.Buffer = {};
    for (key in Buffer2) {
      if (!Buffer2.hasOwnProperty(key)) continue;
      if (key === "allocUnsafe" || key === "allocUnsafeSlow") continue;
      Safer[key] = Buffer2[key];
    }
    safer.Buffer.prototype = Buffer2.prototype;
    if (!Safer.from || Safer.from === Uint8Array.from) {
      Safer.from = function(value, encodingOrOffset, length) {
        if (typeof value === "number") {
          throw new TypeError('The "value" argument must not be of type number. Received type ' + typeof value);
        }
        if (value && typeof value.length === "undefined") {
          throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value);
        }
        return Buffer2(value, encodingOrOffset, length);
      };
    }
    if (!Safer.alloc) {
      Safer.alloc = function(size, fill, encoding) {
        if (typeof size !== "number") {
          throw new TypeError('The "size" argument must be of type number. Received type ' + typeof size);
        }
        if (size < 0 || size >= 2 * (1 << 30)) {
          throw new RangeError('The value "' + size + '" is invalid for option "size"');
        }
        var buf = Buffer2(size);
        if (!fill || fill.length === 0) {
          buf.fill(0);
        } else if (typeof encoding === "string") {
          buf.fill(fill, encoding);
        } else {
          buf.fill(fill);
        }
        return buf;
      };
    }
    if (!safer.kStringMaxLength) {
      try {
        safer.kStringMaxLength = process.binding("buffer").kStringMaxLength;
      } catch (e) {
      }
    }
    if (!safer.constants) {
      safer.constants = {
        MAX_LENGTH: safer.kMaxLength
      };
      if (safer.kStringMaxLength) {
        safer.constants.MAX_STRING_LENGTH = safer.kStringMaxLength;
      }
    }
    module.exports = safer;
  }
});

// node_modules/asn1.js/lib/asn1/base/reporter.js
var require_reporter = __commonJS({
  "node_modules/asn1.js/lib/asn1/base/reporter.js"(exports) {
    "use strict";
    var inherits = require_inherits();
    function Reporter(options) {
      this._reporterState = {
        obj: null,
        path: [],
        options: options || {},
        errors: []
      };
    }
    exports.Reporter = Reporter;
    Reporter.prototype.isError = function isError(obj) {
      return obj instanceof ReporterError;
    };
    Reporter.prototype.save = function save() {
      const state = this._reporterState;
      return { obj: state.obj, pathLen: state.path.length };
    };
    Reporter.prototype.restore = function restore(data) {
      const state = this._reporterState;
      state.obj = data.obj;
      state.path = state.path.slice(0, data.pathLen);
    };
    Reporter.prototype.enterKey = function enterKey(key) {
      return this._reporterState.path.push(key);
    };
    Reporter.prototype.exitKey = function exitKey(index) {
      const state = this._reporterState;
      state.path = state.path.slice(0, index - 1);
    };
    Reporter.prototype.leaveKey = function leaveKey(index, key, value) {
      const state = this._reporterState;
      this.exitKey(index);
      if (state.obj !== null)
        state.obj[key] = value;
    };
    Reporter.prototype.path = function path5() {
      return this._reporterState.path.join("/");
    };
    Reporter.prototype.enterObject = function enterObject() {
      const state = this._reporterState;
      const prev = state.obj;
      state.obj = {};
      return prev;
    };
    Reporter.prototype.leaveObject = function leaveObject(prev) {
      const state = this._reporterState;
      const now = state.obj;
      state.obj = prev;
      return now;
    };
    Reporter.prototype.error = function error(msg) {
      let err;
      const state = this._reporterState;
      const inherited = msg instanceof ReporterError;
      if (inherited) {
        err = msg;
      } else {
        err = new ReporterError(state.path.map(function(elem) {
          return "[" + JSON.stringify(elem) + "]";
        }).join(""), msg.message || msg, msg.stack);
      }
      if (!state.options.partial)
        throw err;
      if (!inherited)
        state.errors.push(err);
      return err;
    };
    Reporter.prototype.wrapResult = function wrapResult(result) {
      const state = this._reporterState;
      if (!state.options.partial)
        return result;
      return {
        result: this.isError(result) ? null : result,
        errors: state.errors
      };
    };
    function ReporterError(path5, msg) {
      this.path = path5;
      this.rethrow(msg);
    }
    inherits(ReporterError, Error);
    ReporterError.prototype.rethrow = function rethrow(msg) {
      this.message = msg + " at: " + (this.path || "(shallow)");
      if (Error.captureStackTrace)
        Error.captureStackTrace(this, ReporterError);
      if (!this.stack) {
        try {
          throw new Error(this.message);
        } catch (e) {
          this.stack = e.stack;
        }
      }
      return this;
    };
  }
});

// node_modules/asn1.js/lib/asn1/base/buffer.js
var require_buffer = __commonJS({
  "node_modules/asn1.js/lib/asn1/base/buffer.js"(exports) {
    "use strict";
    var inherits = require_inherits();
    var Reporter = require_reporter().Reporter;
    var Buffer2 = require_safer().Buffer;
    function DecoderBuffer(base, options) {
      Reporter.call(this, options);
      if (!Buffer2.isBuffer(base)) {
        this.error("Input not Buffer");
        return;
      }
      this.base = base;
      this.offset = 0;
      this.length = base.length;
    }
    inherits(DecoderBuffer, Reporter);
    exports.DecoderBuffer = DecoderBuffer;
    DecoderBuffer.isDecoderBuffer = function isDecoderBuffer(data) {
      if (data instanceof DecoderBuffer) {
        return true;
      }
      const isCompatible = typeof data === "object" && Buffer2.isBuffer(data.base) && data.constructor.name === "DecoderBuffer" && typeof data.offset === "number" && typeof data.length === "number" && typeof data.save === "function" && typeof data.restore === "function" && typeof data.isEmpty === "function" && typeof data.readUInt8 === "function" && typeof data.skip === "function" && typeof data.raw === "function";
      return isCompatible;
    };
    DecoderBuffer.prototype.save = function save() {
      return { offset: this.offset, reporter: Reporter.prototype.save.call(this) };
    };
    DecoderBuffer.prototype.restore = function restore(save) {
      const res = new DecoderBuffer(this.base);
      res.offset = save.offset;
      res.length = this.offset;
      this.offset = save.offset;
      Reporter.prototype.restore.call(this, save.reporter);
      return res;
    };
    DecoderBuffer.prototype.isEmpty = function isEmpty() {
      return this.offset === this.length;
    };
    DecoderBuffer.prototype.readUInt8 = function readUInt8(fail) {
      if (this.offset + 1 <= this.length)
        return this.base.readUInt8(this.offset++, true);
      else
        return this.error(fail || "DecoderBuffer overrun");
    };
    DecoderBuffer.prototype.skip = function skip(bytes, fail) {
      if (!(this.offset + bytes <= this.length))
        return this.error(fail || "DecoderBuffer overrun");
      const res = new DecoderBuffer(this.base);
      res._reporterState = this._reporterState;
      res.offset = this.offset;
      res.length = this.offset + bytes;
      this.offset += bytes;
      return res;
    };
    DecoderBuffer.prototype.raw = function raw(save) {
      return this.base.slice(save ? save.offset : this.offset, this.length);
    };
    function EncoderBuffer(value, reporter) {
      if (Array.isArray(value)) {
        this.length = 0;
        this.value = value.map(function(item) {
          if (!EncoderBuffer.isEncoderBuffer(item))
            item = new EncoderBuffer(item, reporter);
          this.length += item.length;
          return item;
        }, this);
      } else if (typeof value === "number") {
        if (!(0 <= value && value <= 255))
          return reporter.error("non-byte EncoderBuffer value");
        this.value = value;
        this.length = 1;
      } else if (typeof value === "string") {
        this.value = value;
        this.length = Buffer2.byteLength(value);
      } else if (Buffer2.isBuffer(value)) {
        this.value = value;
        this.length = value.length;
      } else {
        return reporter.error("Unsupported type: " + typeof value);
      }
    }
    exports.EncoderBuffer = EncoderBuffer;
    EncoderBuffer.isEncoderBuffer = function isEncoderBuffer(data) {
      if (data instanceof EncoderBuffer) {
        return true;
      }
      const isCompatible = typeof data === "object" && data.constructor.name === "EncoderBuffer" && typeof data.length === "number" && typeof data.join === "function";
      return isCompatible;
    };
    EncoderBuffer.prototype.join = function join(out, offset) {
      if (!out)
        out = Buffer2.alloc(this.length);
      if (!offset)
        offset = 0;
      if (this.length === 0)
        return out;
      if (Array.isArray(this.value)) {
        this.value.forEach(function(item) {
          item.join(out, offset);
          offset += item.length;
        });
      } else {
        if (typeof this.value === "number")
          out[offset] = this.value;
        else if (typeof this.value === "string")
          out.write(this.value, offset);
        else if (Buffer2.isBuffer(this.value))
          this.value.copy(out, offset);
        offset += this.length;
      }
      return out;
    };
  }
});

// node_modules/minimalistic-assert/index.js
var require_minimalistic_assert = __commonJS({
  "node_modules/minimalistic-assert/index.js"(exports, module) {
    module.exports = assert2;
    function assert2(val, msg) {
      if (!val)
        throw new Error(msg || "Assertion failed");
    }
    assert2.equal = function assertEqual(l, r, msg) {
      if (l != r)
        throw new Error(msg || "Assertion failed: " + l + " != " + r);
    };
  }
});

// node_modules/asn1.js/lib/asn1/base/node.js
var require_node2 = __commonJS({
  "node_modules/asn1.js/lib/asn1/base/node.js"(exports, module) {
    "use strict";
    var Reporter = require_reporter().Reporter;
    var EncoderBuffer = require_buffer().EncoderBuffer;
    var DecoderBuffer = require_buffer().DecoderBuffer;
    var assert2 = require_minimalistic_assert();
    var tags = [
      "seq",
      "seqof",
      "set",
      "setof",
      "objid",
      "bool",
      "gentime",
      "utctime",
      "null_",
      "enum",
      "int",
      "objDesc",
      "bitstr",
      "bmpstr",
      "charstr",
      "genstr",
      "graphstr",
      "ia5str",
      "iso646str",
      "numstr",
      "octstr",
      "printstr",
      "t61str",
      "unistr",
      "utf8str",
      "videostr"
    ];
    var methods = [
      "key",
      "obj",
      "use",
      "optional",
      "explicit",
      "implicit",
      "def",
      "choice",
      "any",
      "contains"
    ].concat(tags);
    var overrided = [
      "_peekTag",
      "_decodeTag",
      "_use",
      "_decodeStr",
      "_decodeObjid",
      "_decodeTime",
      "_decodeNull",
      "_decodeInt",
      "_decodeBool",
      "_decodeList",
      "_encodeComposite",
      "_encodeStr",
      "_encodeObjid",
      "_encodeTime",
      "_encodeNull",
      "_encodeInt",
      "_encodeBool"
    ];
    function Node(enc, parent, name) {
      const state = {};
      this._baseState = state;
      state.name = name;
      state.enc = enc;
      state.parent = parent || null;
      state.children = null;
      state.tag = null;
      state.args = null;
      state.reverseArgs = null;
      state.choice = null;
      state.optional = false;
      state.any = false;
      state.obj = false;
      state.use = null;
      state.useDecoder = null;
      state.key = null;
      state["default"] = null;
      state.explicit = null;
      state.implicit = null;
      state.contains = null;
      if (!state.parent) {
        state.children = [];
        this._wrap();
      }
    }
    module.exports = Node;
    var stateProps = [
      "enc",
      "parent",
      "children",
      "tag",
      "args",
      "reverseArgs",
      "choice",
      "optional",
      "any",
      "obj",
      "use",
      "alteredUse",
      "key",
      "default",
      "explicit",
      "implicit",
      "contains"
    ];
    Node.prototype.clone = function clone() {
      const state = this._baseState;
      const cstate = {};
      stateProps.forEach(function(prop) {
        cstate[prop] = state[prop];
      });
      const res = new this.constructor(cstate.parent);
      res._baseState = cstate;
      return res;
    };
    Node.prototype._wrap = function wrap() {
      const state = this._baseState;
      methods.forEach(function(method) {
        this[method] = function _wrappedMethod() {
          const clone = new this.constructor(this);
          state.children.push(clone);
          return clone[method].apply(clone, arguments);
        };
      }, this);
    };
    Node.prototype._init = function init(body) {
      const state = this._baseState;
      assert2(state.parent === null);
      body.call(this);
      state.children = state.children.filter(function(child) {
        return child._baseState.parent === this;
      }, this);
      assert2.equal(state.children.length, 1, "Root node can have only one child");
    };
    Node.prototype._useArgs = function useArgs(args) {
      const state = this._baseState;
      const children = args.filter(function(arg) {
        return arg instanceof this.constructor;
      }, this);
      args = args.filter(function(arg) {
        return !(arg instanceof this.constructor);
      }, this);
      if (children.length !== 0) {
        assert2(state.children === null);
        state.children = children;
        children.forEach(function(child) {
          child._baseState.parent = this;
        }, this);
      }
      if (args.length !== 0) {
        assert2(state.args === null);
        state.args = args;
        state.reverseArgs = args.map(function(arg) {
          if (typeof arg !== "object" || arg.constructor !== Object)
            return arg;
          const res = {};
          Object.keys(arg).forEach(function(key) {
            if (key == (key | 0))
              key |= 0;
            const value = arg[key];
            res[value] = key;
          });
          return res;
        });
      }
    };
    overrided.forEach(function(method) {
      Node.prototype[method] = function _overrided() {
        const state = this._baseState;
        throw new Error(method + " not implemented for encoding: " + state.enc);
      };
    });
    tags.forEach(function(tag) {
      Node.prototype[tag] = function _tagMethod() {
        const state = this._baseState;
        const args = Array.prototype.slice.call(arguments);
        assert2(state.tag === null);
        state.tag = tag;
        this._useArgs(args);
        return this;
      };
    });
    Node.prototype.use = function use(item) {
      assert2(item);
      const state = this._baseState;
      assert2(state.use === null);
      state.use = item;
      return this;
    };
    Node.prototype.optional = function optional() {
      const state = this._baseState;
      state.optional = true;
      return this;
    };
    Node.prototype.def = function def(val) {
      const state = this._baseState;
      assert2(state["default"] === null);
      state["default"] = val;
      state.optional = true;
      return this;
    };
    Node.prototype.explicit = function explicit(num) {
      const state = this._baseState;
      assert2(state.explicit === null && state.implicit === null);
      state.explicit = num;
      return this;
    };
    Node.prototype.implicit = function implicit(num) {
      const state = this._baseState;
      assert2(state.explicit === null && state.implicit === null);
      state.implicit = num;
      return this;
    };
    Node.prototype.obj = function obj() {
      const state = this._baseState;
      const args = Array.prototype.slice.call(arguments);
      state.obj = true;
      if (args.length !== 0)
        this._useArgs(args);
      return this;
    };
    Node.prototype.key = function key(newKey) {
      const state = this._baseState;
      assert2(state.key === null);
      state.key = newKey;
      return this;
    };
    Node.prototype.any = function any() {
      const state = this._baseState;
      state.any = true;
      return this;
    };
    Node.prototype.choice = function choice(obj) {
      const state = this._baseState;
      assert2(state.choice === null);
      state.choice = obj;
      this._useArgs(Object.keys(obj).map(function(key) {
        return obj[key];
      }));
      return this;
    };
    Node.prototype.contains = function contains(item) {
      const state = this._baseState;
      assert2(state.use === null);
      state.contains = item;
      return this;
    };
    Node.prototype._decode = function decode(input, options) {
      const state = this._baseState;
      if (state.parent === null)
        return input.wrapResult(state.children[0]._decode(input, options));
      let result = state["default"];
      let present = true;
      let prevKey = null;
      if (state.key !== null)
        prevKey = input.enterKey(state.key);
      if (state.optional) {
        let tag = null;
        if (state.explicit !== null)
          tag = state.explicit;
        else if (state.implicit !== null)
          tag = state.implicit;
        else if (state.tag !== null)
          tag = state.tag;
        if (tag === null && !state.any) {
          const save = input.save();
          try {
            if (state.choice === null)
              this._decodeGeneric(state.tag, input, options);
            else
              this._decodeChoice(input, options);
            present = true;
          } catch (e) {
            present = false;
          }
          input.restore(save);
        } else {
          present = this._peekTag(input, tag, state.any);
          if (input.isError(present))
            return present;
        }
      }
      let prevObj;
      if (state.obj && present)
        prevObj = input.enterObject();
      if (present) {
        if (state.explicit !== null) {
          const explicit = this._decodeTag(input, state.explicit);
          if (input.isError(explicit))
            return explicit;
          input = explicit;
        }
        const start = input.offset;
        if (state.use === null && state.choice === null) {
          let save;
          if (state.any)
            save = input.save();
          const body = this._decodeTag(
            input,
            state.implicit !== null ? state.implicit : state.tag,
            state.any
          );
          if (input.isError(body))
            return body;
          if (state.any)
            result = input.raw(save);
          else
            input = body;
        }
        if (options && options.track && state.tag !== null)
          options.track(input.path(), start, input.length, "tagged");
        if (options && options.track && state.tag !== null)
          options.track(input.path(), input.offset, input.length, "content");
        if (state.any) {
        } else if (state.choice === null) {
          result = this._decodeGeneric(state.tag, input, options);
        } else {
          result = this._decodeChoice(input, options);
        }
        if (input.isError(result))
          return result;
        if (!state.any && state.choice === null && state.children !== null) {
          state.children.forEach(function decodeChildren(child) {
            child._decode(input, options);
          });
        }
        if (state.contains && (state.tag === "octstr" || state.tag === "bitstr")) {
          const data = new DecoderBuffer(result);
          result = this._getUse(state.contains, input._reporterState.obj)._decode(data, options);
        }
      }
      if (state.obj && present)
        result = input.leaveObject(prevObj);
      if (state.key !== null && (result !== null || present === true))
        input.leaveKey(prevKey, state.key, result);
      else if (prevKey !== null)
        input.exitKey(prevKey);
      return result;
    };
    Node.prototype._decodeGeneric = function decodeGeneric(tag, input, options) {
      const state = this._baseState;
      if (tag === "seq" || tag === "set")
        return null;
      if (tag === "seqof" || tag === "setof")
        return this._decodeList(input, tag, state.args[0], options);
      else if (/str$/.test(tag))
        return this._decodeStr(input, tag, options);
      else if (tag === "objid" && state.args)
        return this._decodeObjid(input, state.args[0], state.args[1], options);
      else if (tag === "objid")
        return this._decodeObjid(input, null, null, options);
      else if (tag === "gentime" || tag === "utctime")
        return this._decodeTime(input, tag, options);
      else if (tag === "null_")
        return this._decodeNull(input, options);
      else if (tag === "bool")
        return this._decodeBool(input, options);
      else if (tag === "objDesc")
        return this._decodeStr(input, tag, options);
      else if (tag === "int" || tag === "enum")
        return this._decodeInt(input, state.args && state.args[0], options);
      if (state.use !== null) {
        return this._getUse(state.use, input._reporterState.obj)._decode(input, options);
      } else {
        return input.error("unknown tag: " + tag);
      }
    };
    Node.prototype._getUse = function _getUse(entity, obj) {
      const state = this._baseState;
      state.useDecoder = this._use(entity, obj);
      assert2(state.useDecoder._baseState.parent === null);
      state.useDecoder = state.useDecoder._baseState.children[0];
      if (state.implicit !== state.useDecoder._baseState.implicit) {
        state.useDecoder = state.useDecoder.clone();
        state.useDecoder._baseState.implicit = state.implicit;
      }
      return state.useDecoder;
    };
    Node.prototype._decodeChoice = function decodeChoice(input, options) {
      const state = this._baseState;
      let result = null;
      let match = false;
      Object.keys(state.choice).some(function(key) {
        const save = input.save();
        const node = state.choice[key];
        try {
          const value = node._decode(input, options);
          if (input.isError(value))
            return false;
          result = { type: key, value };
          match = true;
        } catch (e) {
          input.restore(save);
          return false;
        }
        return true;
      }, this);
      if (!match)
        return input.error("Choice not matched");
      return result;
    };
    Node.prototype._createEncoderBuffer = function createEncoderBuffer(data) {
      return new EncoderBuffer(data, this.reporter);
    };
    Node.prototype._encode = function encode(data, reporter, parent) {
      const state = this._baseState;
      if (state["default"] !== null && state["default"] === data)
        return;
      const result = this._encodeValue(data, reporter, parent);
      if (result === void 0)
        return;
      if (this._skipDefault(result, reporter, parent))
        return;
      return result;
    };
    Node.prototype._encodeValue = function encode(data, reporter, parent) {
      const state = this._baseState;
      if (state.parent === null)
        return state.children[0]._encode(data, reporter || new Reporter());
      let result = null;
      this.reporter = reporter;
      if (state.optional && data === void 0) {
        if (state["default"] !== null)
          data = state["default"];
        else
          return;
      }
      let content = null;
      let primitive = false;
      if (state.any) {
        result = this._createEncoderBuffer(data);
      } else if (state.choice) {
        result = this._encodeChoice(data, reporter);
      } else if (state.contains) {
        content = this._getUse(state.contains, parent)._encode(data, reporter);
        primitive = true;
      } else if (state.children) {
        content = state.children.map(function(child) {
          if (child._baseState.tag === "null_")
            return child._encode(null, reporter, data);
          if (child._baseState.key === null)
            return reporter.error("Child should have a key");
          const prevKey = reporter.enterKey(child._baseState.key);
          if (typeof data !== "object")
            return reporter.error("Child expected, but input is not object");
          const res = child._encode(data[child._baseState.key], reporter, data);
          reporter.leaveKey(prevKey);
          return res;
        }, this).filter(function(child) {
          return child;
        });
        content = this._createEncoderBuffer(content);
      } else {
        if (state.tag === "seqof" || state.tag === "setof") {
          if (!(state.args && state.args.length === 1))
            return reporter.error("Too many args for : " + state.tag);
          if (!Array.isArray(data))
            return reporter.error("seqof/setof, but data is not Array");
          const child = this.clone();
          child._baseState.implicit = null;
          content = this._createEncoderBuffer(data.map(function(item) {
            const state2 = this._baseState;
            return this._getUse(state2.args[0], data)._encode(item, reporter);
          }, child));
        } else if (state.use !== null) {
          result = this._getUse(state.use, parent)._encode(data, reporter);
        } else {
          content = this._encodePrimitive(state.tag, data);
          primitive = true;
        }
      }
      if (!state.any && state.choice === null) {
        const tag = state.implicit !== null ? state.implicit : state.tag;
        const cls = state.implicit === null ? "universal" : "context";
        if (tag === null) {
          if (state.use === null)
            reporter.error("Tag could be omitted only for .use()");
        } else {
          if (state.use === null)
            result = this._encodeComposite(tag, primitive, cls, content);
        }
      }
      if (state.explicit !== null)
        result = this._encodeComposite(state.explicit, false, "context", result);
      return result;
    };
    Node.prototype._encodeChoice = function encodeChoice(data, reporter) {
      const state = this._baseState;
      const node = state.choice[data.type];
      if (!node) {
        assert2(
          false,
          data.type + " not found in " + JSON.stringify(Object.keys(state.choice))
        );
      }
      return node._encode(data.value, reporter);
    };
    Node.prototype._encodePrimitive = function encodePrimitive(tag, data) {
      const state = this._baseState;
      if (/str$/.test(tag))
        return this._encodeStr(data, tag);
      else if (tag === "objid" && state.args)
        return this._encodeObjid(data, state.reverseArgs[0], state.args[1]);
      else if (tag === "objid")
        return this._encodeObjid(data, null, null);
      else if (tag === "gentime" || tag === "utctime")
        return this._encodeTime(data, tag);
      else if (tag === "null_")
        return this._encodeNull();
      else if (tag === "int" || tag === "enum")
        return this._encodeInt(data, state.args && state.reverseArgs[0]);
      else if (tag === "bool")
        return this._encodeBool(data);
      else if (tag === "objDesc")
        return this._encodeStr(data, tag);
      else
        throw new Error("Unsupported tag: " + tag);
    };
    Node.prototype._isNumstr = function isNumstr(str) {
      return /^[0-9 ]*$/.test(str);
    };
    Node.prototype._isPrintstr = function isPrintstr(str) {
      return /^[A-Za-z0-9 '()+,-./:=?]*$/.test(str);
    };
  }
});

// node_modules/asn1.js/lib/asn1/constants/der.js
var require_der = __commonJS({
  "node_modules/asn1.js/lib/asn1/constants/der.js"(exports) {
    "use strict";
    function reverse(map) {
      const res = {};
      Object.keys(map).forEach(function(key) {
        if ((key | 0) == key)
          key = key | 0;
        const value = map[key];
        res[value] = key;
      });
      return res;
    }
    exports.tagClass = {
      0: "universal",
      1: "application",
      2: "context",
      3: "private"
    };
    exports.tagClassByName = reverse(exports.tagClass);
    exports.tag = {
      0: "end",
      1: "bool",
      2: "int",
      3: "bitstr",
      4: "octstr",
      5: "null_",
      6: "objid",
      7: "objDesc",
      8: "external",
      9: "real",
      10: "enum",
      11: "embed",
      12: "utf8str",
      13: "relativeOid",
      16: "seq",
      17: "set",
      18: "numstr",
      19: "printstr",
      20: "t61str",
      21: "videostr",
      22: "ia5str",
      23: "utctime",
      24: "gentime",
      25: "graphstr",
      26: "iso646str",
      27: "genstr",
      28: "unistr",
      29: "charstr",
      30: "bmpstr"
    };
    exports.tagByName = reverse(exports.tag);
  }
});

// node_modules/asn1.js/lib/asn1/encoders/der.js
var require_der2 = __commonJS({
  "node_modules/asn1.js/lib/asn1/encoders/der.js"(exports, module) {
    "use strict";
    var inherits = require_inherits();
    var Buffer2 = require_safer().Buffer;
    var Node = require_node2();
    var der = require_der();
    function DEREncoder(entity) {
      this.enc = "der";
      this.name = entity.name;
      this.entity = entity;
      this.tree = new DERNode();
      this.tree._init(entity.body);
    }
    module.exports = DEREncoder;
    DEREncoder.prototype.encode = function encode(data, reporter) {
      return this.tree._encode(data, reporter).join();
    };
    function DERNode(parent) {
      Node.call(this, "der", parent);
    }
    inherits(DERNode, Node);
    DERNode.prototype._encodeComposite = function encodeComposite(tag, primitive, cls, content) {
      const encodedTag = encodeTag(tag, primitive, cls, this.reporter);
      if (content.length < 128) {
        const header2 = Buffer2.alloc(2);
        header2[0] = encodedTag;
        header2[1] = content.length;
        return this._createEncoderBuffer([header2, content]);
      }
      let lenOctets = 1;
      for (let i = content.length; i >= 256; i >>= 8)
        lenOctets++;
      const header = Buffer2.alloc(1 + 1 + lenOctets);
      header[0] = encodedTag;
      header[1] = 128 | lenOctets;
      for (let i = 1 + lenOctets, j = content.length; j > 0; i--, j >>= 8)
        header[i] = j & 255;
      return this._createEncoderBuffer([header, content]);
    };
    DERNode.prototype._encodeStr = function encodeStr(str, tag) {
      if (tag === "bitstr") {
        return this._createEncoderBuffer([str.unused | 0, str.data]);
      } else if (tag === "bmpstr") {
        const buf = Buffer2.alloc(str.length * 2);
        for (let i = 0; i < str.length; i++) {
          buf.writeUInt16BE(str.charCodeAt(i), i * 2);
        }
        return this._createEncoderBuffer(buf);
      } else if (tag === "numstr") {
        if (!this._isNumstr(str)) {
          return this.reporter.error("Encoding of string type: numstr supports only digits and space");
        }
        return this._createEncoderBuffer(str);
      } else if (tag === "printstr") {
        if (!this._isPrintstr(str)) {
          return this.reporter.error("Encoding of string type: printstr supports only latin upper and lower case letters, digits, space, apostrophe, left and rigth parenthesis, plus sign, comma, hyphen, dot, slash, colon, equal sign, question mark");
        }
        return this._createEncoderBuffer(str);
      } else if (/str$/.test(tag)) {
        return this._createEncoderBuffer(str);
      } else if (tag === "objDesc") {
        return this._createEncoderBuffer(str);
      } else {
        return this.reporter.error("Encoding of string type: " + tag + " unsupported");
      }
    };
    DERNode.prototype._encodeObjid = function encodeObjid(id, values, relative) {
      if (typeof id === "string") {
        if (!values)
          return this.reporter.error("string objid given, but no values map found");
        if (!values.hasOwnProperty(id))
          return this.reporter.error("objid not found in values map");
        id = values[id].split(/[\s.]+/g);
        for (let i = 0; i < id.length; i++)
          id[i] |= 0;
      } else if (Array.isArray(id)) {
        id = id.slice();
        for (let i = 0; i < id.length; i++)
          id[i] |= 0;
      }
      if (!Array.isArray(id)) {
        return this.reporter.error("objid() should be either array or string, got: " + JSON.stringify(id));
      }
      if (!relative) {
        if (id[1] >= 40)
          return this.reporter.error("Second objid identifier OOB");
        id.splice(0, 2, id[0] * 40 + id[1]);
      }
      let size = 0;
      for (let i = 0; i < id.length; i++) {
        let ident = id[i];
        for (size++; ident >= 128; ident >>= 7)
          size++;
      }
      const objid = Buffer2.alloc(size);
      let offset = objid.length - 1;
      for (let i = id.length - 1; i >= 0; i--) {
        let ident = id[i];
        objid[offset--] = ident & 127;
        while ((ident >>= 7) > 0)
          objid[offset--] = 128 | ident & 127;
      }
      return this._createEncoderBuffer(objid);
    };
    function two(num) {
      if (num < 10)
        return "0" + num;
      else
        return num;
    }
    DERNode.prototype._encodeTime = function encodeTime(time, tag) {
      let str;
      const date = new Date(time);
      if (tag === "gentime") {
        str = [
          two(date.getUTCFullYear()),
          two(date.getUTCMonth() + 1),
          two(date.getUTCDate()),
          two(date.getUTCHours()),
          two(date.getUTCMinutes()),
          two(date.getUTCSeconds()),
          "Z"
        ].join("");
      } else if (tag === "utctime") {
        str = [
          two(date.getUTCFullYear() % 100),
          two(date.getUTCMonth() + 1),
          two(date.getUTCDate()),
          two(date.getUTCHours()),
          two(date.getUTCMinutes()),
          two(date.getUTCSeconds()),
          "Z"
        ].join("");
      } else {
        this.reporter.error("Encoding " + tag + " time is not supported yet");
      }
      return this._encodeStr(str, "octstr");
    };
    DERNode.prototype._encodeNull = function encodeNull() {
      return this._createEncoderBuffer("");
    };
    DERNode.prototype._encodeInt = function encodeInt(num, values) {
      if (typeof num === "string") {
        if (!values)
          return this.reporter.error("String int or enum given, but no values map");
        if (!values.hasOwnProperty(num)) {
          return this.reporter.error("Values map doesn't contain: " + JSON.stringify(num));
        }
        num = values[num];
      }
      if (typeof num !== "number" && !Buffer2.isBuffer(num)) {
        const numArray = num.toArray();
        if (!num.sign && numArray[0] & 128) {
          numArray.unshift(0);
        }
        num = Buffer2.from(numArray);
      }
      if (Buffer2.isBuffer(num)) {
        let size2 = num.length;
        if (num.length === 0)
          size2++;
        const out2 = Buffer2.alloc(size2);
        num.copy(out2);
        if (num.length === 0)
          out2[0] = 0;
        return this._createEncoderBuffer(out2);
      }
      if (num < 128)
        return this._createEncoderBuffer(num);
      if (num < 256)
        return this._createEncoderBuffer([0, num]);
      let size = 1;
      for (let i = num; i >= 256; i >>= 8)
        size++;
      const out = new Array(size);
      for (let i = out.length - 1; i >= 0; i--) {
        out[i] = num & 255;
        num >>= 8;
      }
      if (out[0] & 128) {
        out.unshift(0);
      }
      return this._createEncoderBuffer(Buffer2.from(out));
    };
    DERNode.prototype._encodeBool = function encodeBool(value) {
      return this._createEncoderBuffer(value ? 255 : 0);
    };
    DERNode.prototype._use = function use(entity, obj) {
      if (typeof entity === "function")
        entity = entity(obj);
      return entity._getEncoder("der").tree;
    };
    DERNode.prototype._skipDefault = function skipDefault(dataBuffer, reporter, parent) {
      const state = this._baseState;
      let i;
      if (state["default"] === null)
        return false;
      const data = dataBuffer.join();
      if (state.defaultBuffer === void 0)
        state.defaultBuffer = this._encodeValue(state["default"], reporter, parent).join();
      if (data.length !== state.defaultBuffer.length)
        return false;
      for (i = 0; i < data.length; i++)
        if (data[i] !== state.defaultBuffer[i])
          return false;
      return true;
    };
    function encodeTag(tag, primitive, cls, reporter) {
      let res;
      if (tag === "seqof")
        tag = "seq";
      else if (tag === "setof")
        tag = "set";
      if (der.tagByName.hasOwnProperty(tag))
        res = der.tagByName[tag];
      else if (typeof tag === "number" && (tag | 0) === tag)
        res = tag;
      else
        return reporter.error("Unknown tag: " + tag);
      if (res >= 31)
        return reporter.error("Multi-octet tag encoding unsupported");
      if (!primitive)
        res |= 32;
      res |= der.tagClassByName[cls || "universal"] << 6;
      return res;
    }
  }
});

// node_modules/asn1.js/lib/asn1/encoders/pem.js
var require_pem = __commonJS({
  "node_modules/asn1.js/lib/asn1/encoders/pem.js"(exports, module) {
    "use strict";
    var inherits = require_inherits();
    var DEREncoder = require_der2();
    function PEMEncoder(entity) {
      DEREncoder.call(this, entity);
      this.enc = "pem";
    }
    inherits(PEMEncoder, DEREncoder);
    module.exports = PEMEncoder;
    PEMEncoder.prototype.encode = function encode(data, options) {
      const buf = DEREncoder.prototype.encode.call(this, data);
      const p = buf.toString("base64");
      const out = ["-----BEGIN " + options.label + "-----"];
      for (let i = 0; i < p.length; i += 64)
        out.push(p.slice(i, i + 64));
      out.push("-----END " + options.label + "-----");
      return out.join("\n");
    };
  }
});

// node_modules/asn1.js/lib/asn1/encoders/index.js
var require_encoders = __commonJS({
  "node_modules/asn1.js/lib/asn1/encoders/index.js"(exports) {
    "use strict";
    var encoders = exports;
    encoders.der = require_der2();
    encoders.pem = require_pem();
  }
});

// node_modules/asn1.js/lib/asn1/decoders/der.js
var require_der3 = __commonJS({
  "node_modules/asn1.js/lib/asn1/decoders/der.js"(exports, module) {
    "use strict";
    var inherits = require_inherits();
    var bignum = require_bn();
    var DecoderBuffer = require_buffer().DecoderBuffer;
    var Node = require_node2();
    var der = require_der();
    function DERDecoder(entity) {
      this.enc = "der";
      this.name = entity.name;
      this.entity = entity;
      this.tree = new DERNode();
      this.tree._init(entity.body);
    }
    module.exports = DERDecoder;
    DERDecoder.prototype.decode = function decode(data, options) {
      if (!DecoderBuffer.isDecoderBuffer(data)) {
        data = new DecoderBuffer(data, options);
      }
      return this.tree._decode(data, options);
    };
    function DERNode(parent) {
      Node.call(this, "der", parent);
    }
    inherits(DERNode, Node);
    DERNode.prototype._peekTag = function peekTag(buffer, tag, any) {
      if (buffer.isEmpty())
        return false;
      const state = buffer.save();
      const decodedTag = derDecodeTag(buffer, 'Failed to peek tag: "' + tag + '"');
      if (buffer.isError(decodedTag))
        return decodedTag;
      buffer.restore(state);
      return decodedTag.tag === tag || decodedTag.tagStr === tag || decodedTag.tagStr + "of" === tag || any;
    };
    DERNode.prototype._decodeTag = function decodeTag(buffer, tag, any) {
      const decodedTag = derDecodeTag(
        buffer,
        'Failed to decode tag of "' + tag + '"'
      );
      if (buffer.isError(decodedTag))
        return decodedTag;
      let len = derDecodeLen(
        buffer,
        decodedTag.primitive,
        'Failed to get length of "' + tag + '"'
      );
      if (buffer.isError(len))
        return len;
      if (!any && decodedTag.tag !== tag && decodedTag.tagStr !== tag && decodedTag.tagStr + "of" !== tag) {
        return buffer.error('Failed to match tag: "' + tag + '"');
      }
      if (decodedTag.primitive || len !== null)
        return buffer.skip(len, 'Failed to match body of: "' + tag + '"');
      const state = buffer.save();
      const res = this._skipUntilEnd(
        buffer,
        'Failed to skip indefinite length body: "' + this.tag + '"'
      );
      if (buffer.isError(res))
        return res;
      len = buffer.offset - state.offset;
      buffer.restore(state);
      return buffer.skip(len, 'Failed to match body of: "' + tag + '"');
    };
    DERNode.prototype._skipUntilEnd = function skipUntilEnd(buffer, fail) {
      for (; ; ) {
        const tag = derDecodeTag(buffer, fail);
        if (buffer.isError(tag))
          return tag;
        const len = derDecodeLen(buffer, tag.primitive, fail);
        if (buffer.isError(len))
          return len;
        let res;
        if (tag.primitive || len !== null)
          res = buffer.skip(len);
        else
          res = this._skipUntilEnd(buffer, fail);
        if (buffer.isError(res))
          return res;
        if (tag.tagStr === "end")
          break;
      }
    };
    DERNode.prototype._decodeList = function decodeList(buffer, tag, decoder, options) {
      const result = [];
      while (!buffer.isEmpty()) {
        const possibleEnd = this._peekTag(buffer, "end");
        if (buffer.isError(possibleEnd))
          return possibleEnd;
        const res = decoder.decode(buffer, "der", options);
        if (buffer.isError(res) && possibleEnd)
          break;
        result.push(res);
      }
      return result;
    };
    DERNode.prototype._decodeStr = function decodeStr(buffer, tag) {
      if (tag === "bitstr") {
        const unused = buffer.readUInt8();
        if (buffer.isError(unused))
          return unused;
        return { unused, data: buffer.raw() };
      } else if (tag === "bmpstr") {
        const raw = buffer.raw();
        if (raw.length % 2 === 1)
          return buffer.error("Decoding of string type: bmpstr length mismatch");
        let str = "";
        for (let i = 0; i < raw.length / 2; i++) {
          str += String.fromCharCode(raw.readUInt16BE(i * 2));
        }
        return str;
      } else if (tag === "numstr") {
        const numstr = buffer.raw().toString("ascii");
        if (!this._isNumstr(numstr)) {
          return buffer.error("Decoding of string type: numstr unsupported characters");
        }
        return numstr;
      } else if (tag === "octstr") {
        return buffer.raw();
      } else if (tag === "objDesc") {
        return buffer.raw();
      } else if (tag === "printstr") {
        const printstr = buffer.raw().toString("ascii");
        if (!this._isPrintstr(printstr)) {
          return buffer.error("Decoding of string type: printstr unsupported characters");
        }
        return printstr;
      } else if (/str$/.test(tag)) {
        return buffer.raw().toString();
      } else {
        return buffer.error("Decoding of string type: " + tag + " unsupported");
      }
    };
    DERNode.prototype._decodeObjid = function decodeObjid(buffer, values, relative) {
      let result;
      const identifiers = [];
      let ident = 0;
      let subident = 0;
      while (!buffer.isEmpty()) {
        subident = buffer.readUInt8();
        ident <<= 7;
        ident |= subident & 127;
        if ((subident & 128) === 0) {
          identifiers.push(ident);
          ident = 0;
        }
      }
      if (subident & 128)
        identifiers.push(ident);
      const first = identifiers[0] / 40 | 0;
      const second = identifiers[0] % 40;
      if (relative)
        result = identifiers;
      else
        result = [first, second].concat(identifiers.slice(1));
      if (values) {
        let tmp = values[result.join(" ")];
        if (tmp === void 0)
          tmp = values[result.join(".")];
        if (tmp !== void 0)
          result = tmp;
      }
      return result;
    };
    DERNode.prototype._decodeTime = function decodeTime(buffer, tag) {
      const str = buffer.raw().toString();
      let year;
      let mon;
      let day;
      let hour;
      let min;
      let sec;
      if (tag === "gentime") {
        year = str.slice(0, 4) | 0;
        mon = str.slice(4, 6) | 0;
        day = str.slice(6, 8) | 0;
        hour = str.slice(8, 10) | 0;
        min = str.slice(10, 12) | 0;
        sec = str.slice(12, 14) | 0;
      } else if (tag === "utctime") {
        year = str.slice(0, 2) | 0;
        mon = str.slice(2, 4) | 0;
        day = str.slice(4, 6) | 0;
        hour = str.slice(6, 8) | 0;
        min = str.slice(8, 10) | 0;
        sec = str.slice(10, 12) | 0;
        if (year < 70)
          year = 2e3 + year;
        else
          year = 1900 + year;
      } else {
        return buffer.error("Decoding " + tag + " time is not supported yet");
      }
      return Date.UTC(year, mon - 1, day, hour, min, sec, 0);
    };
    DERNode.prototype._decodeNull = function decodeNull() {
      return null;
    };
    DERNode.prototype._decodeBool = function decodeBool(buffer) {
      const res = buffer.readUInt8();
      if (buffer.isError(res))
        return res;
      else
        return res !== 0;
    };
    DERNode.prototype._decodeInt = function decodeInt(buffer, values) {
      const raw = buffer.raw();
      let res = new bignum(raw);
      if (values)
        res = values[res.toString(10)] || res;
      return res;
    };
    DERNode.prototype._use = function use(entity, obj) {
      if (typeof entity === "function")
        entity = entity(obj);
      return entity._getDecoder("der").tree;
    };
    function derDecodeTag(buf, fail) {
      let tag = buf.readUInt8(fail);
      if (buf.isError(tag))
        return tag;
      const cls = der.tagClass[tag >> 6];
      const primitive = (tag & 32) === 0;
      if ((tag & 31) === 31) {
        let oct = tag;
        tag = 0;
        while ((oct & 128) === 128) {
          oct = buf.readUInt8(fail);
          if (buf.isError(oct))
            return oct;
          tag <<= 7;
          tag |= oct & 127;
        }
      } else {
        tag &= 31;
      }
      const tagStr = der.tag[tag];
      return {
        cls,
        primitive,
        tag,
        tagStr
      };
    }
    function derDecodeLen(buf, primitive, fail) {
      let len = buf.readUInt8(fail);
      if (buf.isError(len))
        return len;
      if (!primitive && len === 128)
        return null;
      if ((len & 128) === 0) {
        return len;
      }
      const num = len & 127;
      if (num > 4)
        return buf.error("length octect is too long");
      len = 0;
      for (let i = 0; i < num; i++) {
        len <<= 8;
        const j = buf.readUInt8(fail);
        if (buf.isError(j))
          return j;
        len |= j;
      }
      return len;
    }
  }
});

// node_modules/asn1.js/lib/asn1/decoders/pem.js
var require_pem2 = __commonJS({
  "node_modules/asn1.js/lib/asn1/decoders/pem.js"(exports, module) {
    "use strict";
    var inherits = require_inherits();
    var Buffer2 = require_safer().Buffer;
    var DERDecoder = require_der3();
    function PEMDecoder(entity) {
      DERDecoder.call(this, entity);
      this.enc = "pem";
    }
    inherits(PEMDecoder, DERDecoder);
    module.exports = PEMDecoder;
    PEMDecoder.prototype.decode = function decode(data, options) {
      const lines = data.toString().split(/[\r\n]+/g);
      const label = options.label.toUpperCase();
      const re = /^-----(BEGIN|END) ([^-]+)-----$/;
      let start = -1;
      let end = -1;
      for (let i = 0; i < lines.length; i++) {
        const match = lines[i].match(re);
        if (match === null)
          continue;
        if (match[2] !== label)
          continue;
        if (start === -1) {
          if (match[1] !== "BEGIN")
            break;
          start = i;
        } else {
          if (match[1] !== "END")
            break;
          end = i;
          break;
        }
      }
      if (start === -1 || end === -1)
        throw new Error("PEM section not found for: " + label);
      const base64 = lines.slice(start + 1, end).join("");
      base64.replace(/[^a-z0-9+/=]+/gi, "");
      const input = Buffer2.from(base64, "base64");
      return DERDecoder.prototype.decode.call(this, input, options);
    };
  }
});

// node_modules/asn1.js/lib/asn1/decoders/index.js
var require_decoders = __commonJS({
  "node_modules/asn1.js/lib/asn1/decoders/index.js"(exports) {
    "use strict";
    var decoders = exports;
    decoders.der = require_der3();
    decoders.pem = require_pem2();
  }
});

// node_modules/asn1.js/lib/asn1/api.js
var require_api = __commonJS({
  "node_modules/asn1.js/lib/asn1/api.js"(exports) {
    "use strict";
    var encoders = require_encoders();
    var decoders = require_decoders();
    var inherits = require_inherits();
    var api = exports;
    api.define = function define(name, body) {
      return new Entity(name, body);
    };
    function Entity(name, body) {
      this.name = name;
      this.body = body;
      this.decoders = {};
      this.encoders = {};
    }
    Entity.prototype._createNamed = function createNamed(Base) {
      const name = this.name;
      function Generated(entity) {
        this._initNamed(entity, name);
      }
      inherits(Generated, Base);
      Generated.prototype._initNamed = function _initNamed(entity, name2) {
        Base.call(this, entity, name2);
      };
      return new Generated(this);
    };
    Entity.prototype._getDecoder = function _getDecoder(enc) {
      enc = enc || "der";
      if (!this.decoders.hasOwnProperty(enc))
        this.decoders[enc] = this._createNamed(decoders[enc]);
      return this.decoders[enc];
    };
    Entity.prototype.decode = function decode(data, enc, options) {
      return this._getDecoder(enc).decode(data, options);
    };
    Entity.prototype._getEncoder = function _getEncoder(enc) {
      enc = enc || "der";
      if (!this.encoders.hasOwnProperty(enc))
        this.encoders[enc] = this._createNamed(encoders[enc]);
      return this.encoders[enc];
    };
    Entity.prototype.encode = function encode(data, enc, reporter) {
      return this._getEncoder(enc).encode(data, reporter);
    };
  }
});

// node_modules/asn1.js/lib/asn1/base/index.js
var require_base = __commonJS({
  "node_modules/asn1.js/lib/asn1/base/index.js"(exports) {
    "use strict";
    var base = exports;
    base.Reporter = require_reporter().Reporter;
    base.DecoderBuffer = require_buffer().DecoderBuffer;
    base.EncoderBuffer = require_buffer().EncoderBuffer;
    base.Node = require_node2();
  }
});

// node_modules/asn1.js/lib/asn1/constants/index.js
var require_constants = __commonJS({
  "node_modules/asn1.js/lib/asn1/constants/index.js"(exports) {
    "use strict";
    var constants = exports;
    constants._reverse = function reverse(map) {
      const res = {};
      Object.keys(map).forEach(function(key) {
        if ((key | 0) == key)
          key = key | 0;
        const value = map[key];
        res[value] = key;
      });
      return res;
    };
    constants.der = require_der();
  }
});

// node_modules/asn1.js/lib/asn1.js
var require_asn1 = __commonJS({
  "node_modules/asn1.js/lib/asn1.js"(exports) {
    "use strict";
    var asn12 = exports;
    asn12.bignum = require_bn();
    asn12.define = require_api().define;
    asn12.base = require_base();
    asn12.constants = require_constants();
    asn12.decoders = require_decoders();
    asn12.encoders = require_encoders();
  }
});

// node_modules/safe-buffer/index.js
var require_safe_buffer = __commonJS({
  "node_modules/safe-buffer/index.js"(exports, module) {
    /*! safe-buffer. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> */
    var buffer = __require("buffer");
    var Buffer2 = buffer.Buffer;
    function copyProps(src, dst) {
      for (var key in src) {
        dst[key] = src[key];
      }
    }
    if (Buffer2.from && Buffer2.alloc && Buffer2.allocUnsafe && Buffer2.allocUnsafeSlow) {
      module.exports = buffer;
    } else {
      copyProps(buffer, exports);
      exports.Buffer = SafeBuffer;
    }
    function SafeBuffer(arg, encodingOrOffset, length) {
      return Buffer2(arg, encodingOrOffset, length);
    }
    SafeBuffer.prototype = Object.create(Buffer2.prototype);
    copyProps(Buffer2, SafeBuffer);
    SafeBuffer.from = function(arg, encodingOrOffset, length) {
      if (typeof arg === "number") {
        throw new TypeError("Argument must not be a number");
      }
      return Buffer2(arg, encodingOrOffset, length);
    };
    SafeBuffer.alloc = function(size, fill, encoding) {
      if (typeof size !== "number") {
        throw new TypeError("Argument must be a number");
      }
      var buf = Buffer2(size);
      if (fill !== void 0) {
        if (typeof encoding === "string") {
          buf.fill(fill, encoding);
        } else {
          buf.fill(fill);
        }
      } else {
        buf.fill(0);
      }
      return buf;
    };
    SafeBuffer.allocUnsafe = function(size) {
      if (typeof size !== "number") {
        throw new TypeError("Argument must be a number");
      }
      return Buffer2(size);
    };
    SafeBuffer.allocUnsafeSlow = function(size) {
      if (typeof size !== "number") {
        throw new TypeError("Argument must be a number");
      }
      return buffer.SlowBuffer(size);
    };
  }
});

// node_modules/jws/lib/data-stream.js
var require_data_stream = __commonJS({
  "node_modules/jws/lib/data-stream.js"(exports, module) {
    var Buffer2 = require_safe_buffer().Buffer;
    var Stream = __require("stream");
    var util = __require("util");
    function DataStream(data) {
      this.buffer = null;
      this.writable = true;
      this.readable = true;
      if (!data) {
        this.buffer = Buffer2.alloc(0);
        return this;
      }
      if (typeof data.pipe === "function") {
        this.buffer = Buffer2.alloc(0);
        data.pipe(this);
        return this;
      }
      if (data.length || typeof data === "object") {
        this.buffer = data;
        this.writable = false;
        process.nextTick(function() {
          this.emit("end", data);
          this.readable = false;
          this.emit("close");
        }.bind(this));
        return this;
      }
      throw new TypeError("Unexpected data type (" + typeof data + ")");
    }
    util.inherits(DataStream, Stream);
    DataStream.prototype.write = function write(data) {
      this.buffer = Buffer2.concat([this.buffer, Buffer2.from(data)]);
      this.emit("data", data);
    };
    DataStream.prototype.end = function end(data) {
      if (data)
        this.write(data);
      this.emit("end", data);
      this.emit("close");
      this.writable = false;
      this.readable = false;
    };
    module.exports = DataStream;
  }
});

// node_modules/ecdsa-sig-formatter/src/param-bytes-for-alg.js
var require_param_bytes_for_alg = __commonJS({
  "node_modules/ecdsa-sig-formatter/src/param-bytes-for-alg.js"(exports, module) {
    "use strict";
    function getParamSize(keySize) {
      var result = (keySize / 8 | 0) + (keySize % 8 === 0 ? 0 : 1);
      return result;
    }
    var paramBytesForAlg = {
      ES256: getParamSize(256),
      ES384: getParamSize(384),
      ES512: getParamSize(521)
    };
    function getParamBytesForAlg(alg) {
      var paramBytes = paramBytesForAlg[alg];
      if (paramBytes) {
        return paramBytes;
      }
      throw new Error('Unknown algorithm "' + alg + '"');
    }
    module.exports = getParamBytesForAlg;
  }
});

// node_modules/ecdsa-sig-formatter/src/ecdsa-sig-formatter.js
var require_ecdsa_sig_formatter = __commonJS({
  "node_modules/ecdsa-sig-formatter/src/ecdsa-sig-formatter.js"(exports, module) {
    "use strict";
    var Buffer2 = require_safe_buffer().Buffer;
    var getParamBytesForAlg = require_param_bytes_for_alg();
    var MAX_OCTET = 128;
    var CLASS_UNIVERSAL = 0;
    var PRIMITIVE_BIT = 32;
    var TAG_SEQ = 16;
    var TAG_INT = 2;
    var ENCODED_TAG_SEQ = TAG_SEQ | PRIMITIVE_BIT | CLASS_UNIVERSAL << 6;
    var ENCODED_TAG_INT = TAG_INT | CLASS_UNIVERSAL << 6;
    function base64Url(base64) {
      return base64.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
    }
    function signatureAsBuffer(signature) {
      if (Buffer2.isBuffer(signature)) {
        return signature;
      } else if ("string" === typeof signature) {
        return Buffer2.from(signature, "base64");
      }
      throw new TypeError("ECDSA signature must be a Base64 string or a Buffer");
    }
    function derToJose(signature, alg) {
      signature = signatureAsBuffer(signature);
      var paramBytes = getParamBytesForAlg(alg);
      var maxEncodedParamLength = paramBytes + 1;
      var inputLength = signature.length;
      var offset = 0;
      if (signature[offset++] !== ENCODED_TAG_SEQ) {
        throw new Error('Could not find expected "seq"');
      }
      var seqLength = signature[offset++];
      if (seqLength === (MAX_OCTET | 1)) {
        seqLength = signature[offset++];
      }
      if (inputLength - offset < seqLength) {
        throw new Error('"seq" specified length of "' + seqLength + '", only "' + (inputLength - offset) + '" remaining');
      }
      if (signature[offset++] !== ENCODED_TAG_INT) {
        throw new Error('Could not find expected "int" for "r"');
      }
      var rLength = signature[offset++];
      if (inputLength - offset - 2 < rLength) {
        throw new Error('"r" specified length of "' + rLength + '", only "' + (inputLength - offset - 2) + '" available');
      }
      if (maxEncodedParamLength < rLength) {
        throw new Error('"r" specified length of "' + rLength + '", max of "' + maxEncodedParamLength + '" is acceptable');
      }
      var rOffset = offset;
      offset += rLength;
      if (signature[offset++] !== ENCODED_TAG_INT) {
        throw new Error('Could not find expected "int" for "s"');
      }
      var sLength = signature[offset++];
      if (inputLength - offset !== sLength) {
        throw new Error('"s" specified length of "' + sLength + '", expected "' + (inputLength - offset) + '"');
      }
      if (maxEncodedParamLength < sLength) {
        throw new Error('"s" specified length of "' + sLength + '", max of "' + maxEncodedParamLength + '" is acceptable');
      }
      var sOffset = offset;
      offset += sLength;
      if (offset !== inputLength) {
        throw new Error('Expected to consume entire buffer, but "' + (inputLength - offset) + '" bytes remain');
      }
      var rPadding = paramBytes - rLength, sPadding = paramBytes - sLength;
      var dst = Buffer2.allocUnsafe(rPadding + rLength + sPadding + sLength);
      for (offset = 0; offset < rPadding; ++offset) {
        dst[offset] = 0;
      }
      signature.copy(dst, offset, rOffset + Math.max(-rPadding, 0), rOffset + rLength);
      offset = paramBytes;
      for (var o = offset; offset < o + sPadding; ++offset) {
        dst[offset] = 0;
      }
      signature.copy(dst, offset, sOffset + Math.max(-sPadding, 0), sOffset + sLength);
      dst = dst.toString("base64");
      dst = base64Url(dst);
      return dst;
    }
    function countPadding(buf, start, stop) {
      var padding = 0;
      while (start + padding < stop && buf[start + padding] === 0) {
        ++padding;
      }
      var needsSign = buf[start + padding] >= MAX_OCTET;
      if (needsSign) {
        --padding;
      }
      return padding;
    }
    function joseToDer(signature, alg) {
      signature = signatureAsBuffer(signature);
      var paramBytes = getParamBytesForAlg(alg);
      var signatureBytes = signature.length;
      if (signatureBytes !== paramBytes * 2) {
        throw new TypeError('"' + alg + '" signatures must be "' + paramBytes * 2 + '" bytes, saw "' + signatureBytes + '"');
      }
      var rPadding = countPadding(signature, 0, paramBytes);
      var sPadding = countPadding(signature, paramBytes, signature.length);
      var rLength = paramBytes - rPadding;
      var sLength = paramBytes - sPadding;
      var rsBytes = 1 + 1 + rLength + 1 + 1 + sLength;
      var shortLength = rsBytes < MAX_OCTET;
      var dst = Buffer2.allocUnsafe((shortLength ? 2 : 3) + rsBytes);
      var offset = 0;
      dst[offset++] = ENCODED_TAG_SEQ;
      if (shortLength) {
        dst[offset++] = rsBytes;
      } else {
        dst[offset++] = MAX_OCTET | 1;
        dst[offset++] = rsBytes & 255;
      }
      dst[offset++] = ENCODED_TAG_INT;
      dst[offset++] = rLength;
      if (rPadding < 0) {
        dst[offset++] = 0;
        offset += signature.copy(dst, offset, 0, paramBytes);
      } else {
        offset += signature.copy(dst, offset, rPadding, paramBytes);
      }
      dst[offset++] = ENCODED_TAG_INT;
      dst[offset++] = sLength;
      if (sPadding < 0) {
        dst[offset++] = 0;
        signature.copy(dst, offset, paramBytes);
      } else {
        signature.copy(dst, offset, paramBytes + sPadding);
      }
      return dst;
    }
    module.exports = {
      derToJose,
      joseToDer
    };
  }
});

// node_modules/buffer-equal-constant-time/index.js
var require_buffer_equal_constant_time = __commonJS({
  "node_modules/buffer-equal-constant-time/index.js"(exports, module) {
    "use strict";
    var Buffer2 = __require("buffer").Buffer;
    var SlowBuffer = __require("buffer").SlowBuffer;
    module.exports = bufferEq;
    function bufferEq(a, b) {
      if (!Buffer2.isBuffer(a) || !Buffer2.isBuffer(b)) {
        return false;
      }
      if (a.length !== b.length) {
        return false;
      }
      var c = 0;
      for (var i = 0; i < a.length; i++) {
        c |= a[i] ^ b[i];
      }
      return c === 0;
    }
    bufferEq.install = function() {
      Buffer2.prototype.equal = SlowBuffer.prototype.equal = function equal(that) {
        return bufferEq(this, that);
      };
    };
    var origBufEqual = Buffer2.prototype.equal;
    var origSlowBufEqual = SlowBuffer.prototype.equal;
    bufferEq.restore = function() {
      Buffer2.prototype.equal = origBufEqual;
      SlowBuffer.prototype.equal = origSlowBufEqual;
    };
  }
});

// node_modules/jwa/index.js
var require_jwa = __commonJS({
  "node_modules/jwa/index.js"(exports, module) {
    var Buffer2 = require_safe_buffer().Buffer;
    var crypto3 = __require("crypto");
    var formatEcdsa = require_ecdsa_sig_formatter();
    var util = __require("util");
    var MSG_INVALID_ALGORITHM = '"%s" is not a valid algorithm.\n  Supported algorithms are:\n  "HS256", "HS384", "HS512", "RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512" and "none".';
    var MSG_INVALID_SECRET = "secret must be a string or buffer";
    var MSG_INVALID_VERIFIER_KEY = "key must be a string or a buffer";
    var MSG_INVALID_SIGNER_KEY = "key must be a string, a buffer or an object";
    var supportsKeyObjects = typeof crypto3.createPublicKey === "function";
    if (supportsKeyObjects) {
      MSG_INVALID_VERIFIER_KEY += " or a KeyObject";
      MSG_INVALID_SECRET += "or a KeyObject";
    }
    function checkIsPublicKey(key) {
      if (Buffer2.isBuffer(key)) {
        return;
      }
      if (typeof key === "string") {
        return;
      }
      if (!supportsKeyObjects) {
        throw typeError(MSG_INVALID_VERIFIER_KEY);
      }
      if (typeof key !== "object") {
        throw typeError(MSG_INVALID_VERIFIER_KEY);
      }
      if (typeof key.type !== "string") {
        throw typeError(MSG_INVALID_VERIFIER_KEY);
      }
      if (typeof key.asymmetricKeyType !== "string") {
        throw typeError(MSG_INVALID_VERIFIER_KEY);
      }
      if (typeof key.export !== "function") {
        throw typeError(MSG_INVALID_VERIFIER_KEY);
      }
    }
    function checkIsPrivateKey(key) {
      if (Buffer2.isBuffer(key)) {
        return;
      }
      if (typeof key === "string") {
        return;
      }
      if (typeof key === "object") {
        return;
      }
      throw typeError(MSG_INVALID_SIGNER_KEY);
    }
    function checkIsSecretKey(key) {
      if (Buffer2.isBuffer(key)) {
        return;
      }
      if (typeof key === "string") {
        return key;
      }
      if (!supportsKeyObjects) {
        throw typeError(MSG_INVALID_SECRET);
      }
      if (typeof key !== "object") {
        throw typeError(MSG_INVALID_SECRET);
      }
      if (key.type !== "secret") {
        throw typeError(MSG_INVALID_SECRET);
      }
      if (typeof key.export !== "function") {
        throw typeError(MSG_INVALID_SECRET);
      }
    }
    function fromBase64(base64) {
      return base64.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
    }
    function toBase64(base64url) {
      base64url = base64url.toString();
      var padding = 4 - base64url.length % 4;
      if (padding !== 4) {
        for (var i = 0; i < padding; ++i) {
          base64url += "=";
        }
      }
      return base64url.replace(/\-/g, "+").replace(/_/g, "/");
    }
    function typeError(template) {
      var args = [].slice.call(arguments, 1);
      var errMsg = util.format.bind(util, template).apply(null, args);
      return new TypeError(errMsg);
    }
    function bufferOrString(obj) {
      return Buffer2.isBuffer(obj) || typeof obj === "string";
    }
    function normalizeInput(thing) {
      if (!bufferOrString(thing))
        thing = JSON.stringify(thing);
      return thing;
    }
    function createHmacSigner(bits) {
      return function sign(thing, secret) {
        checkIsSecretKey(secret);
        thing = normalizeInput(thing);
        var hmac = crypto3.createHmac("sha" + bits, secret);
        var sig = (hmac.update(thing), hmac.digest("base64"));
        return fromBase64(sig);
      };
    }
    var bufferEqual;
    var timingSafeEqual = "timingSafeEqual" in crypto3 ? function timingSafeEqual2(a, b) {
      if (a.byteLength !== b.byteLength) {
        return false;
      }
      return crypto3.timingSafeEqual(a, b);
    } : function timingSafeEqual2(a, b) {
      if (!bufferEqual) {
        bufferEqual = require_buffer_equal_constant_time();
      }
      return bufferEqual(a, b);
    };
    function createHmacVerifier(bits) {
      return function verify(thing, signature, secret) {
        var computedSig = createHmacSigner(bits)(thing, secret);
        return timingSafeEqual(Buffer2.from(signature), Buffer2.from(computedSig));
      };
    }
    function createKeySigner(bits) {
      return function sign(thing, privateKey) {
        checkIsPrivateKey(privateKey);
        thing = normalizeInput(thing);
        var signer = crypto3.createSign("RSA-SHA" + bits);
        var sig = (signer.update(thing), signer.sign(privateKey, "base64"));
        return fromBase64(sig);
      };
    }
    function createKeyVerifier(bits) {
      return function verify(thing, signature, publicKey) {
        checkIsPublicKey(publicKey);
        thing = normalizeInput(thing);
        signature = toBase64(signature);
        var verifier = crypto3.createVerify("RSA-SHA" + bits);
        verifier.update(thing);
        return verifier.verify(publicKey, signature, "base64");
      };
    }
    function createPSSKeySigner(bits) {
      return function sign(thing, privateKey) {
        checkIsPrivateKey(privateKey);
        thing = normalizeInput(thing);
        var signer = crypto3.createSign("RSA-SHA" + bits);
        var sig = (signer.update(thing), signer.sign({
          key: privateKey,
          padding: crypto3.constants.RSA_PKCS1_PSS_PADDING,
          saltLength: crypto3.constants.RSA_PSS_SALTLEN_DIGEST
        }, "base64"));
        return fromBase64(sig);
      };
    }
    function createPSSKeyVerifier(bits) {
      return function verify(thing, signature, publicKey) {
        checkIsPublicKey(publicKey);
        thing = normalizeInput(thing);
        signature = toBase64(signature);
        var verifier = crypto3.createVerify("RSA-SHA" + bits);
        verifier.update(thing);
        return verifier.verify({
          key: publicKey,
          padding: crypto3.constants.RSA_PKCS1_PSS_PADDING,
          saltLength: crypto3.constants.RSA_PSS_SALTLEN_DIGEST
        }, signature, "base64");
      };
    }
    function createECDSASigner(bits) {
      var inner = createKeySigner(bits);
      return function sign() {
        var signature = inner.apply(null, arguments);
        signature = formatEcdsa.derToJose(signature, "ES" + bits);
        return signature;
      };
    }
    function createECDSAVerifer(bits) {
      var inner = createKeyVerifier(bits);
      return function verify(thing, signature, publicKey) {
        signature = formatEcdsa.joseToDer(signature, "ES" + bits).toString("base64");
        var result = inner(thing, signature, publicKey);
        return result;
      };
    }
    function createNoneSigner() {
      return function sign() {
        return "";
      };
    }
    function createNoneVerifier() {
      return function verify(thing, signature) {
        return signature === "";
      };
    }
    module.exports = function jwa(algorithm) {
      var signerFactories = {
        hs: createHmacSigner,
        rs: createKeySigner,
        ps: createPSSKeySigner,
        es: createECDSASigner,
        none: createNoneSigner
      };
      var verifierFactories = {
        hs: createHmacVerifier,
        rs: createKeyVerifier,
        ps: createPSSKeyVerifier,
        es: createECDSAVerifer,
        none: createNoneVerifier
      };
      var match = algorithm.match(/^(RS|PS|ES|HS)(256|384|512)$|^(none)$/);
      if (!match)
        throw typeError(MSG_INVALID_ALGORITHM, algorithm);
      var algo = (match[1] || match[3]).toLowerCase();
      var bits = match[2];
      return {
        sign: signerFactories[algo](bits),
        verify: verifierFactories[algo](bits)
      };
    };
  }
});

// node_modules/jws/lib/tostring.js
var require_tostring = __commonJS({
  "node_modules/jws/lib/tostring.js"(exports, module) {
    var Buffer2 = __require("buffer").Buffer;
    module.exports = function toString(obj) {
      if (typeof obj === "string")
        return obj;
      if (typeof obj === "number" || Buffer2.isBuffer(obj))
        return obj.toString();
      return JSON.stringify(obj);
    };
  }
});

// node_modules/jws/lib/sign-stream.js
var require_sign_stream = __commonJS({
  "node_modules/jws/lib/sign-stream.js"(exports, module) {
    var Buffer2 = require_safe_buffer().Buffer;
    var DataStream = require_data_stream();
    var jwa = require_jwa();
    var Stream = __require("stream");
    var toString = require_tostring();
    var util = __require("util");
    function base64url(string, encoding) {
      return Buffer2.from(string, encoding).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
    }
    function jwsSecuredInput(header, payload, encoding) {
      encoding = encoding || "utf8";
      var encodedHeader = base64url(toString(header), "binary");
      var encodedPayload = base64url(toString(payload), encoding);
      return util.format("%s.%s", encodedHeader, encodedPayload);
    }
    function jwsSign(opts) {
      var header = opts.header;
      var payload = opts.payload;
      var secretOrKey = opts.secret || opts.privateKey;
      var encoding = opts.encoding;
      var algo = jwa(header.alg);
      var securedInput = jwsSecuredInput(header, payload, encoding);
      var signature = algo.sign(securedInput, secretOrKey);
      return util.format("%s.%s", securedInput, signature);
    }
    function SignStream(opts) {
      var secret = opts.secret;
      secret = secret == null ? opts.privateKey : secret;
      secret = secret == null ? opts.key : secret;
      if (/^hs/i.test(opts.header.alg) === true && secret == null) {
        throw new TypeError("secret must be a string or buffer or a KeyObject");
      }
      var secretStream = new DataStream(secret);
      this.readable = true;
      this.header = opts.header;
      this.encoding = opts.encoding;
      this.secret = this.privateKey = this.key = secretStream;
      this.payload = new DataStream(opts.payload);
      this.secret.once("close", function() {
        if (!this.payload.writable && this.readable)
          this.sign();
      }.bind(this));
      this.payload.once("close", function() {
        if (!this.secret.writable && this.readable)
          this.sign();
      }.bind(this));
    }
    util.inherits(SignStream, Stream);
    SignStream.prototype.sign = function sign() {
      try {
        var signature = jwsSign({
          header: this.header,
          payload: this.payload.buffer,
          secret: this.secret.buffer,
          encoding: this.encoding
        });
        this.emit("done", signature);
        this.emit("data", signature);
        this.emit("end");
        this.readable = false;
        return signature;
      } catch (e) {
        this.readable = false;
        this.emit("error", e);
        this.emit("close");
      }
    };
    SignStream.sign = jwsSign;
    module.exports = SignStream;
  }
});

// node_modules/jws/lib/verify-stream.js
var require_verify_stream = __commonJS({
  "node_modules/jws/lib/verify-stream.js"(exports, module) {
    var Buffer2 = require_safe_buffer().Buffer;
    var DataStream = require_data_stream();
    var jwa = require_jwa();
    var Stream = __require("stream");
    var toString = require_tostring();
    var util = __require("util");
    var JWS_REGEX = /^[a-zA-Z0-9\-_]+?\.[a-zA-Z0-9\-_]+?\.([a-zA-Z0-9\-_]+)?$/;
    function isObject(thing) {
      return Object.prototype.toString.call(thing) === "[object Object]";
    }
    function safeJsonParse(thing) {
      if (isObject(thing))
        return thing;
      try {
        return JSON.parse(thing);
      } catch (e) {
        return void 0;
      }
    }
    function headerFromJWS(jwsSig) {
      var encodedHeader = jwsSig.split(".", 1)[0];
      return safeJsonParse(Buffer2.from(encodedHeader, "base64").toString("binary"));
    }
    function securedInputFromJWS(jwsSig) {
      return jwsSig.split(".", 2).join(".");
    }
    function signatureFromJWS(jwsSig) {
      return jwsSig.split(".")[2];
    }
    function payloadFromJWS(jwsSig, encoding) {
      encoding = encoding || "utf8";
      var payload = jwsSig.split(".")[1];
      return Buffer2.from(payload, "base64").toString(encoding);
    }
    function isValidJws(string) {
      return JWS_REGEX.test(string) && !!headerFromJWS(string);
    }
    function jwsVerify(jwsSig, algorithm, secretOrKey) {
      if (!algorithm) {
        var err = new Error("Missing algorithm parameter for jws.verify");
        err.code = "MISSING_ALGORITHM";
        throw err;
      }
      jwsSig = toString(jwsSig);
      var signature = signatureFromJWS(jwsSig);
      var securedInput = securedInputFromJWS(jwsSig);
      var algo = jwa(algorithm);
      return algo.verify(securedInput, signature, secretOrKey);
    }
    function jwsDecode(jwsSig, opts) {
      opts = opts || {};
      jwsSig = toString(jwsSig);
      if (!isValidJws(jwsSig))
        return null;
      var header = headerFromJWS(jwsSig);
      if (!header)
        return null;
      var payload = payloadFromJWS(jwsSig);
      if (header.typ === "JWT" || opts.json)
        payload = JSON.parse(payload, opts.encoding);
      return {
        header,
        payload,
        signature: signatureFromJWS(jwsSig)
      };
    }
    function VerifyStream(opts) {
      opts = opts || {};
      var secretOrKey = opts.secret;
      secretOrKey = secretOrKey == null ? opts.publicKey : secretOrKey;
      secretOrKey = secretOrKey == null ? opts.key : secretOrKey;
      if (/^hs/i.test(opts.algorithm) === true && secretOrKey == null) {
        throw new TypeError("secret must be a string or buffer or a KeyObject");
      }
      var secretStream = new DataStream(secretOrKey);
      this.readable = true;
      this.algorithm = opts.algorithm;
      this.encoding = opts.encoding;
      this.secret = this.publicKey = this.key = secretStream;
      this.signature = new DataStream(opts.signature);
      this.secret.once("close", function() {
        if (!this.signature.writable && this.readable)
          this.verify();
      }.bind(this));
      this.signature.once("close", function() {
        if (!this.secret.writable && this.readable)
          this.verify();
      }.bind(this));
    }
    util.inherits(VerifyStream, Stream);
    VerifyStream.prototype.verify = function verify() {
      try {
        var valid = jwsVerify(this.signature.buffer, this.algorithm, this.key.buffer);
        var obj = jwsDecode(this.signature.buffer, this.encoding);
        this.emit("done", valid, obj);
        this.emit("data", valid);
        this.emit("end");
        this.readable = false;
        return valid;
      } catch (e) {
        this.readable = false;
        this.emit("error", e);
        this.emit("close");
      }
    };
    VerifyStream.decode = jwsDecode;
    VerifyStream.isValid = isValidJws;
    VerifyStream.verify = jwsVerify;
    module.exports = VerifyStream;
  }
});

// node_modules/jws/index.js
var require_jws = __commonJS({
  "node_modules/jws/index.js"(exports) {
    var SignStream = require_sign_stream();
    var VerifyStream = require_verify_stream();
    var ALGORITHMS = [
      "HS256",
      "HS384",
      "HS512",
      "RS256",
      "RS384",
      "RS512",
      "PS256",
      "PS384",
      "PS512",
      "ES256",
      "ES384",
      "ES512"
    ];
    exports.ALGORITHMS = ALGORITHMS;
    exports.sign = SignStream.sign;
    exports.verify = VerifyStream.verify;
    exports.decode = VerifyStream.decode;
    exports.isValid = VerifyStream.isValid;
    exports.createSign = function createSign(opts) {
      return new SignStream(opts);
    };
    exports.createVerify = function createVerify(opts) {
      return new VerifyStream(opts);
    };
  }
});

// node_modules/http_ece/ece.js
var require_ece = __commonJS({
  "node_modules/http_ece/ece.js"(exports, module) {
    "use strict";
    var crypto3 = __require("crypto");
    var AES_GCM = "aes-128-gcm";
    var PAD_SIZE = { "aes128gcm": 1, "aesgcm": 2 };
    var TAG_LENGTH = 16;
    var KEY_LENGTH = 16;
    var NONCE_LENGTH = 12;
    var SHA_256_LENGTH = 32;
    var MODE_ENCRYPT = "encrypt";
    var MODE_DECRYPT = "decrypt";
    var keylog;
    if (process.env.ECE_KEYLOG === "1") {
      keylog = function(m, k) {
        console.warn(m + " [" + k.length + "]: " + k.toString("base64url"));
        return k;
      };
    } else {
      keylog = function(m, k) {
        return k;
      };
    }
    function decode(b) {
      if (typeof b === "string") {
        return Buffer.from(b, "base64url");
      }
      return b;
    }
    function HMAC_hash(key, input) {
      var hmac = crypto3.createHmac("sha256", key);
      hmac.update(input);
      return hmac.digest();
    }
    function HKDF_extract(salt, ikm) {
      keylog("salt", salt);
      keylog("ikm", ikm);
      return keylog("extract", HMAC_hash(salt, ikm));
    }
    function HKDF_expand(prk, info2, l) {
      keylog("prk", prk);
      keylog("info", info2);
      var output = Buffer.alloc(0);
      var T = Buffer.alloc(0);
      info2 = Buffer.from(info2, "ascii");
      var counter = 0;
      var cbuf = Buffer.alloc(1);
      while (output.length < l) {
        cbuf.writeUIntBE(++counter, 0, 1);
        T = HMAC_hash(prk, Buffer.concat([T, info2, cbuf]));
        output = Buffer.concat([output, T]);
      }
      return keylog("expand", output.slice(0, l));
    }
    function HKDF(salt, ikm, info2, len) {
      return HKDF_expand(HKDF_extract(salt, ikm), info2, len);
    }
    function info(base, context) {
      var result = Buffer.concat([
        Buffer.from("Content-Encoding: " + base + "\0", "ascii"),
        context
      ]);
      keylog("info " + base, result);
      return result;
    }
    function lengthPrefix(buffer) {
      var b = Buffer.concat([Buffer.alloc(2), buffer]);
      b.writeUIntBE(buffer.length, 0, 2);
      return b;
    }
    function extractDH(header, mode) {
      var key = header.privateKey;
      var senderPubKey, receiverPubKey;
      if (mode === MODE_ENCRYPT) {
        senderPubKey = key.getPublicKey();
        receiverPubKey = header.dh;
      } else if (mode === MODE_DECRYPT) {
        senderPubKey = header.dh;
        receiverPubKey = key.getPublicKey();
      } else {
        throw new Error("Unknown mode only " + MODE_ENCRYPT + " and " + MODE_DECRYPT + " supported");
      }
      return {
        secret: key.computeSecret(header.dh),
        context: Buffer.concat([
          Buffer.from(header.keylabel, "ascii"),
          Buffer.from([0]),
          lengthPrefix(receiverPubKey),
          // user agent
          lengthPrefix(senderPubKey)
          // application server
        ])
      };
    }
    function extractSecretAndContext(header, mode) {
      var result = { secret: null, context: Buffer.alloc(0) };
      if (header.key) {
        result.secret = header.key;
        if (result.secret.length !== KEY_LENGTH) {
          throw new Error("An explicit key must be " + KEY_LENGTH + " bytes");
        }
      } else if (header.dh) {
        result = extractDH(header, mode);
      } else if (typeof header.keyid !== void 0) {
        result.secret = header.keymap[header.keyid];
      }
      if (!result.secret) {
        throw new Error("Unable to determine key");
      }
      keylog("secret", result.secret);
      keylog("context", result.context);
      if (header.authSecret) {
        result.secret = HKDF(
          header.authSecret,
          result.secret,
          info("auth", Buffer.alloc(0)),
          SHA_256_LENGTH
        );
        keylog("authsecret", result.secret);
      }
      return result;
    }
    function webpushSecret(header, mode) {
      if (!header.authSecret) {
        throw new Error("No authentication secret for webpush");
      }
      keylog("authsecret", header.authSecret);
      var remotePubKey, senderPubKey, receiverPubKey;
      if (mode === MODE_ENCRYPT) {
        senderPubKey = header.privateKey.getPublicKey();
        remotePubKey = receiverPubKey = header.dh;
      } else if (mode === MODE_DECRYPT) {
        remotePubKey = senderPubKey = header.keyid;
        receiverPubKey = header.privateKey.getPublicKey();
      } else {
        throw new Error("Unknown mode only " + MODE_ENCRYPT + " and " + MODE_DECRYPT + " supported");
      }
      keylog("remote pubkey", remotePubKey);
      keylog("sender pubkey", senderPubKey);
      keylog("receiver pubkey", receiverPubKey);
      return keylog(
        "secret dh",
        HKDF(
          header.authSecret,
          header.privateKey.computeSecret(remotePubKey),
          Buffer.concat([
            Buffer.from("WebPush: info\0"),
            receiverPubKey,
            senderPubKey
          ]),
          SHA_256_LENGTH
        )
      );
    }
    function extractSecret(header, mode, keyLookupCallback) {
      if (keyLookupCallback) {
        if (!isFunction(keyLookupCallback)) {
          throw new Error("Callback is not a function");
        }
      }
      if (header.key) {
        if (header.key.length !== KEY_LENGTH) {
          throw new Error("An explicit key must be " + KEY_LENGTH + " bytes");
        }
        return keylog("secret key", header.key);
      }
      if (!header.privateKey) {
        if (!keyLookupCallback) {
          var key = header.keymap && header.keymap[header.keyid];
        } else {
          var key = keyLookupCallback(header.keyid);
        }
        if (!key) {
          throw new Error('No saved key (keyid: "' + header.keyid + '")');
        }
        return key;
      }
      return webpushSecret(header, mode);
    }
    function deriveKeyAndNonce(header, mode, lookupKeyCallback) {
      if (!header.salt) {
        throw new Error("must include a salt parameter for " + header.version);
      }
      var keyInfo;
      var nonceInfo;
      var secret;
      if (header.version === "aesgcm") {
        var s = extractSecretAndContext(header, mode, lookupKeyCallback);
        keyInfo = info("aesgcm", s.context);
        nonceInfo = info("nonce", s.context);
        secret = s.secret;
      } else if (header.version === "aes128gcm") {
        keyInfo = Buffer.from("Content-Encoding: aes128gcm\0");
        nonceInfo = Buffer.from("Content-Encoding: nonce\0");
        secret = extractSecret(header, mode, lookupKeyCallback);
      } else {
        throw new Error("Unable to set context for mode " + header.version);
      }
      var prk = HKDF_extract(header.salt, secret);
      var result = {
        key: HKDF_expand(prk, keyInfo, KEY_LENGTH),
        nonce: HKDF_expand(prk, nonceInfo, NONCE_LENGTH)
      };
      keylog("key", result.key);
      keylog("nonce base", result.nonce);
      return result;
    }
    function parseParams(params) {
      var header = {};
      header.version = params.version || "aes128gcm";
      header.rs = parseInt(params.rs, 10);
      if (isNaN(header.rs)) {
        header.rs = 4096;
      }
      var overhead = PAD_SIZE[header.version];
      if (header.version === "aes128gcm") {
        overhead += TAG_LENGTH;
      }
      if (header.rs <= overhead) {
        throw new Error("The rs parameter has to be greater than " + overhead);
      }
      if (params.salt) {
        header.salt = decode(params.salt);
        if (header.salt.length !== KEY_LENGTH) {
          throw new Error("The salt parameter must be " + KEY_LENGTH + " bytes");
        }
      }
      header.keyid = params.keyid;
      if (params.key) {
        header.key = decode(params.key);
      } else {
        header.privateKey = params.privateKey;
        if (!header.privateKey) {
          header.keymap = params.keymap;
        }
        if (header.version !== "aes128gcm") {
          header.keylabel = params.keylabel || "P-256";
        }
        if (params.dh) {
          header.dh = decode(params.dh);
        }
      }
      if (params.authSecret) {
        header.authSecret = decode(params.authSecret);
      }
      return header;
    }
    function generateNonce(base, counter) {
      var nonce = Buffer.from(base);
      var m = nonce.readUIntBE(nonce.length - 6, 6);
      var x = ((m ^ counter) & 16777215) + ((m / 16777216 ^ counter / 16777216) & 16777215) * 16777216;
      nonce.writeUIntBE(x, nonce.length - 6, 6);
      keylog("nonce" + counter, nonce);
      return nonce;
    }
    function readHeader(buffer, header) {
      var idsz = buffer.readUIntBE(20, 1);
      header.salt = buffer.slice(0, KEY_LENGTH);
      header.rs = buffer.readUIntBE(KEY_LENGTH, 4);
      header.keyid = buffer.slice(21, 21 + idsz);
      return 21 + idsz;
    }
    function unpadLegacy(data, version) {
      var padSize = PAD_SIZE[version];
      var pad = data.readUIntBE(0, padSize);
      if (pad + padSize > data.length) {
        throw new Error("padding exceeds block size");
      }
      keylog("padding", data.slice(0, padSize + pad));
      var padCheck = Buffer.alloc(pad);
      padCheck.fill(0);
      if (padCheck.compare(data.slice(padSize, padSize + pad)) !== 0) {
        throw new Error("invalid padding");
      }
      return data.slice(padSize + pad);
    }
    function unpad(data, last) {
      var i = data.length - 1;
      while (i >= 0) {
        if (data[i]) {
          if (last) {
            if (data[i] !== 2) {
              throw new Error("last record needs to start padding with a 2");
            }
          } else {
            if (data[i] !== 1) {
              throw new Error("last record needs to start padding with a 2");
            }
          }
          return data.slice(0, i);
        }
        --i;
      }
      throw new Error("all zero plaintext");
    }
    function decryptRecord(key, counter, buffer, header, last) {
      keylog("decrypt", buffer);
      var nonce = generateNonce(key.nonce, counter);
      var gcm = crypto3.createDecipheriv(AES_GCM, key.key, nonce);
      gcm.setAuthTag(buffer.slice(buffer.length - TAG_LENGTH));
      var data = gcm.update(buffer.slice(0, buffer.length - TAG_LENGTH));
      data = Buffer.concat([data, gcm.final()]);
      keylog("decrypted", data);
      if (header.version !== "aes128gcm") {
        return unpadLegacy(data, header.version);
      }
      return unpad(data, last);
    }
    function decrypt(buffer, params, keyLookupCallback) {
      var header = parseParams(params);
      if (header.version === "aes128gcm") {
        var headerLength = readHeader(buffer, header);
        buffer = buffer.slice(headerLength);
      }
      var key = deriveKeyAndNonce(header, MODE_DECRYPT, keyLookupCallback);
      var start = 0;
      var result = Buffer.alloc(0);
      var chunkSize = header.rs;
      if (header.version !== "aes128gcm") {
        chunkSize += TAG_LENGTH;
      }
      for (var i = 0; start < buffer.length; ++i) {
        var end = start + chunkSize;
        if (header.version !== "aes128gcm" && end === buffer.length) {
          throw new Error("Truncated payload");
        }
        end = Math.min(end, buffer.length);
        if (end - start <= TAG_LENGTH) {
          throw new Error("Invalid block: too small at " + i);
        }
        var block = decryptRecord(
          key,
          i,
          buffer.slice(start, end),
          header,
          end >= buffer.length
        );
        result = Buffer.concat([result, block]);
        start = end;
      }
      return result;
    }
    function encryptRecord(key, counter, buffer, pad, header, last) {
      keylog("encrypt", buffer);
      pad = pad || 0;
      var nonce = generateNonce(key.nonce, counter);
      var gcm = crypto3.createCipheriv(AES_GCM, key.key, nonce);
      var ciphertext = [];
      var padSize = PAD_SIZE[header.version];
      var padding = Buffer.alloc(pad + padSize);
      padding.fill(0);
      if (header.version !== "aes128gcm") {
        padding.writeUIntBE(pad, 0, padSize);
        keylog("padding", padding);
        ciphertext.push(gcm.update(padding));
        ciphertext.push(gcm.update(buffer));
        if (!last && padding.length + buffer.length < header.rs) {
          throw new Error("Unable to pad to record size");
        }
      } else {
        ciphertext.push(gcm.update(buffer));
        padding.writeUIntBE(last ? 2 : 1, 0, 1);
        keylog("padding", padding);
        ciphertext.push(gcm.update(padding));
      }
      gcm.final();
      var tag = gcm.getAuthTag();
      if (tag.length !== TAG_LENGTH) {
        throw new Error("invalid tag generated");
      }
      ciphertext.push(tag);
      return keylog("encrypted", Buffer.concat(ciphertext));
    }
    function writeHeader(header) {
      var ints = Buffer.alloc(5);
      var keyid = Buffer.from(header.keyid || []);
      if (keyid.length > 255) {
        throw new Error("keyid is too large");
      }
      ints.writeUIntBE(header.rs, 0, 4);
      ints.writeUIntBE(keyid.length, 4, 1);
      return Buffer.concat([header.salt, ints, keyid]);
    }
    function encrypt2(buffer, params, keyLookupCallback) {
      if (!Buffer.isBuffer(buffer)) {
        throw new Error("buffer argument must be a Buffer");
      }
      var header = parseParams(params);
      if (!header.salt) {
        header.salt = crypto3.randomBytes(KEY_LENGTH);
      }
      var result;
      if (header.version === "aes128gcm") {
        if (header.privateKey && !header.keyid) {
          header.keyid = header.privateKey.getPublicKey();
        }
        result = writeHeader(header);
      } else {
        result = Buffer.alloc(0);
      }
      var key = deriveKeyAndNonce(header, MODE_ENCRYPT, keyLookupCallback);
      var start = 0;
      var padSize = PAD_SIZE[header.version];
      var overhead = padSize;
      if (header.version === "aes128gcm") {
        overhead += TAG_LENGTH;
      }
      var pad = isNaN(parseInt(params.pad, 10)) ? 0 : parseInt(params.pad, 10);
      var counter = 0;
      var last = false;
      while (!last) {
        var recordPad = Math.min(header.rs - overhead - 1, pad);
        if (header.version !== "aes128gcm") {
          recordPad = Math.min((1 << padSize * 8) - 1, recordPad);
        }
        if (pad > 0 && recordPad === 0) {
          ++recordPad;
        }
        pad -= recordPad;
        var end = start + header.rs - overhead - recordPad;
        if (header.version !== "aes128gcm") {
          last = end > buffer.length;
        } else {
          last = end >= buffer.length;
        }
        last = last && pad <= 0;
        var block = encryptRecord(
          key,
          counter,
          buffer.slice(start, end),
          recordPad,
          header,
          last
        );
        result = Buffer.concat([result, block]);
        start = end;
        ++counter;
      }
      return result;
    }
    function isFunction(object) {
      return typeof object === "function";
    }
    module.exports = {
      decrypt,
      encrypt: encrypt2
    };
  }
});

// src/host/index.js
import os2 from "node:os";
import path4 from "node:path";

// src/host/bridge.js
import http from "node:http";
import net from "node:net";
var HOP_BY_HOP = /* @__PURE__ */ new Set([
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade"
]);
function forwardable(headers) {
  const out = {};
  for (const [name, value] of Object.entries(headers)) {
    if (value === void 0) continue;
    if (HOP_BY_HOP.has(name.toLowerCase())) continue;
    out[name] = value;
  }
  return out;
}
function createBridge({ targetPort, port = 17861, host = "127.0.0.1", logger = console }) {
  let server = null;
  let listening = false;
  let actualPort = port;
  let lastError;
  let starting = null;
  let stopRequested = false;
  const sockets = /* @__PURE__ */ new Set();
  const upstreams = /* @__PURE__ */ new Set();
  function upstreamPort() {
    const current = targetPort();
    if (!Number.isInteger(current) || current <= 0) throw new Error("Harness web port is not ready");
    return current;
  }
  function proxyHttp(req, res) {
    let upstream;
    try {
      upstream = http.request({
        host: "127.0.0.1",
        port: upstreamPort(),
        method: req.method,
        path: req.url,
        headers: forwardable(req.headers),
        agent: false
      });
    } catch (error) {
      res.writeHead(502, { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" });
      res.end("Bad gateway");
      logger.warn?.(`[mobile-companion] bridge: ${error.message}`);
      return;
    }
    upstream.on("response", (upRes) => {
      res.writeHead(upRes.statusCode ?? 502, forwardable(upRes.headers));
      upRes.pipe(res);
    });
    upstream.on("error", (error) => {
      if (!res.headersSent) {
        res.writeHead(502, { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" });
        res.end("Bad gateway");
      } else {
        res.destroy(error);
      }
      logger.warn?.(`[mobile-companion] bridge upstream error: ${error.message}`);
    });
    req.on("aborted", () => upstream.destroy());
    req.pipe(upstream);
  }
  function proxyUpgrade(req, socket, head) {
    const fail = (message) => {
      logger.warn?.(`[mobile-companion] bridge upgrade failed: ${message}`);
      try {
        socket.end("HTTP/1.1 502 Bad Gateway\r\nContent-Length: 0\r\n\r\n");
      } catch {
      }
    };
    let portNumber;
    try {
      portNumber = upstreamPort();
    } catch (error) {
      fail(error.message);
      return;
    }
    const upstream = net.connect({ host: "127.0.0.1", port: portNumber });
    sockets.add(upstream);
    upstreams.add(upstream);
    const cleanup = () => {
      sockets.delete(upstream);
      upstreams.delete(upstream);
      socket.destroy();
      upstream.destroy();
    };
    upstream.once("connect", () => {
      let headText = "";
      for (let i = 0; i < req.rawHeaders.length; i += 2) {
        headText += `${req.rawHeaders[i]}: ${req.rawHeaders[i + 1]}\r
`;
      }
      upstream.write(`${req.method} ${req.url} HTTP/1.1\r
${headText}\r
`);
      if (head.length > 0) upstream.write(head);
      upstream.pipe(socket);
      socket.pipe(upstream);
    });
    upstream.once("error", (error) => {
      fail(error.message);
      cleanup();
    });
    socket.once("error", cleanup);
    socket.once("end", cleanup);
    upstream.once("end", cleanup);
    upstream.once("close", cleanup);
    socket.once("close", cleanup);
  }
  async function start() {
    if (server !== null) return actualPort;
    if (starting !== null) return starting;
    lastError = void 0;
    stopRequested = false;
    starting = new Promise((resolve, reject) => {
      const next = http.createServer();
      next.on("request", proxyHttp);
      next.on("upgrade", proxyUpgrade);
      next.on("connection", (socket) => {
        sockets.add(socket);
        socket.once("close", () => sockets.delete(socket));
      });
      next.on("clientError", (_error, socket) => {
        try {
          socket.end("HTTP/1.1 400 Bad Request\r\n\r\n");
        } catch {
        }
      });
      next.on("error", (error) => {
        lastError = error.message;
        if (!listening) reject(error);
        else logger.warn?.(`[mobile-companion] bridge error: ${error.message}`);
      });
      next.listen(port, host, () => {
        if (stopRequested) {
          next.close(() => resolve());
          return;
        }
        server = next;
        listening = true;
        actualPort = next.address().port;
        resolve();
      });
    });
    try {
      await starting;
      return actualPort;
    } finally {
      starting = null;
    }
  }
  async function stop() {
    stopRequested = true;
    if (starting !== null) {
      try {
        await starting;
      } catch {
      }
    }
    if (server === null) return;
    const closing = server;
    server = null;
    listening = false;
    await new Promise((resolve) => {
      closing.close(() => resolve());
      for (const socket of [...sockets, ...upstreams]) socket.destroy();
    });
  }
  return {
    start,
    stop,
    status() {
      return { listening, port: actualPort, host, ...lastError ? { error: lastError } : {} };
    }
  };
}

// src/host/api.js
function settingsResult({ store, bridge, publicHost }) {
  return {
    settings: store.get().settings,
    bridge: typeof bridge?.status === "function" ? bridge.status() : null,
    publicHost: publicHost ?? null
  };
}
var ZCODE_OFFICIAL_REMOTE_URL_MAX = 2048;
function readZcodeOfficialRemoteUrl(value) {
  if (typeof value !== "string") throw new Error("zcodeOfficialRemoteUrl must be a string");
  const trimmed = value.trim();
  if (trimmed.length === 0) return "";
  if (trimmed.length > ZCODE_OFFICIAL_REMOTE_URL_MAX) {
    throw new Error("zcodeOfficialRemoteUrl is too long");
  }
  let url;
  try {
    url = new URL(trimmed);
  } catch {
    throw new Error("zcodeOfficialRemoteUrl is not a valid URL");
  }
  if (url.protocol !== "https:") throw new Error("zcodeOfficialRemoteUrl must use https");
  if (url.username || url.password) throw new Error("zcodeOfficialRemoteUrl must not contain credentials");
  return trimmed;
}
function readSettingsUpdate(body) {
  if (body === void 0 || body === null) return {};
  if (typeof body !== "object" || Array.isArray(body)) throw new Error("Body must be a JSON object");
  const update = {};
  for (const key of Object.keys(body)) {
    if (key === "zcodeOfficialRemoteUrl") {
      update[key] = readZcodeOfficialRemoteUrl(body[key]);
      continue;
    }
    if (key !== "keepAwake" && key !== "notifier") throw new Error(`Unknown setting: ${key}`);
    if (typeof body[key] !== "boolean") throw new Error(`${key} must be a boolean`);
    update[key] = body[key];
  }
  return update;
}
function readSubscription(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("subscription must be a JSON object");
  }
  if (typeof body.endpoint !== "string" || body.endpoint.length === 0 || body.endpoint.length > 4096) {
    throw new Error("subscription endpoint is required");
  }
  let endpoint;
  try {
    endpoint = new URL(body.endpoint);
  } catch {
    throw new Error("subscription endpoint is invalid");
  }
  if (endpoint.protocol !== "https:") throw new Error("subscription endpoint must use https");
  if (!body.keys || typeof body.keys !== "object" || Array.isArray(body.keys) || typeof body.keys.p256dh !== "string" || body.keys.p256dh.length === 0 || typeof body.keys.auth !== "string" || body.keys.auth.length === 0) {
    throw new Error("subscription keys are required");
  }
  return {
    endpoint: body.endpoint,
    keys: { p256dh: body.keys.p256dh, auth: body.keys.auth },
    expirationTime: Number.isFinite(body.expirationTime) ? body.expirationTime : null
  };
}
function readEndpoint(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("endpoint is required");
  }
  if (typeof body.endpoint !== "string" || body.endpoint.length === 0 || body.endpoint.length > 4096) {
    throw new Error("endpoint is required");
  }
  return body.endpoint;
}
function readLimit(query, fallback, maximum) {
  const raw = query?.get?.("limit");
  if (raw === null || raw === void 0 || raw === "") return fallback;
  const value = Number(raw);
  if (!Number.isInteger(value) || value <= 0) return fallback;
  return Math.min(value, maximum);
}
function pushUnavailable() {
  return { status: 503, body: { error: "push notifications unavailable" } };
}
function zcodeTaskAvailability(zcodeTasks) {
  if (!zcodeTasks) return { available: false, reason: "ZCode phone tasks are unavailable" };
  let available = false;
  try {
    available = typeof zcodeTasks.available === "function" ? zcodeTasks.available() === true : true;
  } catch {
    available = false;
  }
  const reason = typeof zcodeTasks.unavailableReason === "string" && zcodeTasks.unavailableReason ? zcodeTasks.unavailableReason : available ? null : "ZCode phone tasks are unavailable";
  return { available, reason };
}
function zcodeTaskErrorResult(error, logger) {
  const code = error && error.code;
  const message = error && typeof error.message === "string" && error.message ? error.message : "ZCode phone task request failed";
  if (code === "ZCODE_TASK_NOT_FOUND") return { status: 404, body: { error: message } };
  if (code === "ZCODE_TASK_INVALID") return { status: 400, body: { error: message } };
  if (code === "ZCODE_TASK_CONFLICT") return { status: 409, body: { error: message } };
  if (code === "ZCODE_TASK_UNAVAILABLE" || code === "ZCODE_TASK_BACKEND") {
    return { status: 503, body: { error: message } };
  }
  logger?.warn?.(`[mobile-companion] ZCode phone task API failed: ${message}`);
  return { status: 503, body: { error: "ZCode phone tasks are temporarily unavailable" } };
}
function createApi({
  store,
  bridge,
  publicHost = null,
  power,
  push,
  zcode,
  zcodeTasks,
  config = {},
  logger = console
}) {
  async function handlePhoneZcode({ method, pathname, body }) {
    if (pathname === "/mobile/api/zcode/workspaces") {
      if (method !== "GET") {
        return { status: 405, headers: { allow: "GET" }, body: { error: "method not allowed" } };
      }
      const availability2 = zcodeTaskAvailability(zcodeTasks);
      try {
        const workspaces = zcodeTasks && typeof zcodeTasks.listWorkspaces === "function" ? await zcodeTasks.listWorkspaces() : [];
        return {
          status: 200,
          body: {
            available: availability2.available,
            workspaces,
            ...availability2.available ? {} : { error: availability2.reason }
          }
        };
      } catch (error) {
        return zcodeTaskErrorResult(error, logger);
      }
    }
    const tasksBase = "/mobile/api/zcode/tasks";
    if (pathname === tasksBase) {
      if (method === "GET") {
        const availability2 = zcodeTaskAvailability(zcodeTasks);
        try {
          const tasks = zcodeTasks && typeof zcodeTasks.list === "function" ? zcodeTasks.list() : [];
          return {
            status: 200,
            body: {
              available: availability2.available,
              tasks,
              ...availability2.available ? {} : { error: availability2.reason }
            }
          };
        } catch (error) {
          return zcodeTaskErrorResult(error, logger);
        }
      }
      if (method === "POST") {
        if (!zcodeTasks) {
          return { status: 503, body: { error: "ZCode phone tasks are unavailable" } };
        }
        const availability2 = zcodeTaskAvailability(zcodeTasks);
        if (!availability2.available) {
          return { status: 503, body: { error: availability2.reason } };
        }
        try {
          const task = await zcodeTasks.create(body);
          return { status: 200, body: { task } };
        } catch (error) {
          return zcodeTaskErrorResult(error, logger);
        }
      }
      return { status: 405, headers: { allow: "GET, POST" }, body: { error: "method not allowed" } };
    }
    if (!pathname.startsWith(`${tasksBase}/`)) return null;
    const rest = pathname.slice(tasksBase.length + 1);
    const segments = rest.split("/");
    if (segments.length > 2) return { status: 404, body: { error: "not found" } };
    let id;
    let action;
    try {
      id = decodeURIComponent(segments[0] ?? "");
      action = segments.length === 2 ? decodeURIComponent(segments[1]) : null;
    } catch {
      return { status: 400, body: { error: "invalid task id" } };
    }
    if (!id) return { status: 400, body: { error: "invalid task id" } };
    if (action === null) {
      if (method !== "GET") {
        return { status: 405, headers: { allow: "GET" }, body: { error: "method not allowed" } };
      }
      const availability2 = zcodeTaskAvailability(zcodeTasks);
      if (!availability2.available) {
        return { status: 200, body: { available: false, error: availability2.reason } };
      }
      try {
        const task = await zcodeTasks.get(id);
        return { status: 200, body: { available: true, task } };
      } catch (error) {
        return zcodeTaskErrorResult(error, logger);
      }
    }
    const actions = /* @__PURE__ */ new Set(["input", "stop", "permission", "user-input"]);
    if (!actions.has(action)) return { status: 404, body: { error: "not found" } };
    if (method !== "POST") {
      return { status: 405, headers: { allow: "POST" }, body: { error: "method not allowed" } };
    }
    if (!zcodeTasks) {
      return { status: 503, body: { error: "ZCode phone tasks are unavailable" } };
    }
    const availability = zcodeTaskAvailability(zcodeTasks);
    if (!availability.available) {
      return { status: 503, body: { error: availability.reason } };
    }
    try {
      let task;
      if (action === "input") {
        const content = body && typeof body === "object" && !Array.isArray(body) ? body.content : void 0;
        task = await zcodeTasks.send(id, content);
      } else if (action === "stop") {
        task = await zcodeTasks.stop(id);
      } else if (action === "permission") {
        task = await zcodeTasks.answerPermission(id, body);
      } else {
        task = await zcodeTasks.answerUserInput(id, body);
      }
      return { status: 200, body: { task } };
    } catch (error) {
      return zcodeTaskErrorResult(error, logger);
    }
  }
  async function handle({ method, pathname, query, body, peer }) {
    if (peer === void 0 || peer === null) {
      return { status: 401, body: { error: "authentication required" } };
    }
    if (peer.principal?.kind !== "owner") {
      return { status: 403, body: { error: "owner only" } };
    }
    if (pathname === "/mobile/api/settings") {
      if (method === "GET") {
        return { status: 200, body: settingsResult({ store, bridge, publicHost }) };
      }
      if (method === "POST" || method === "PATCH") {
        let update;
        try {
          update = readSettingsUpdate(body);
        } catch (error) {
          return { status: 400, body: { error: error.message } };
        }
        if (Object.keys(update).length > 0) {
          store.update((state) => {
            Object.assign(state.settings, update);
          });
          if (Object.hasOwn(update, "keepAwake") || Object.hasOwn(update, "notifier")) power?.refresh?.();
        }
        return { status: 200, body: settingsResult({ store, bridge, publicHost }) };
      }
      return { status: 405, headers: { allow: "GET, POST, PATCH" }, body: { error: "method not allowed" } };
    }
    if (pathname === "/mobile/api/push/key") {
      if (method !== "GET") return { status: 405, headers: { allow: "GET" }, body: { error: "method not allowed" } };
      if (!push) return pushUnavailable();
      return { status: 200, body: { publicKey: push.publicKey() } };
    }
    if (pathname === "/mobile/api/push/subscribe") {
      if (method !== "POST") return { status: 405, headers: { allow: "POST" }, body: { error: "method not allowed" } };
      if (!push) return pushUnavailable();
      let subscription;
      try {
        subscription = readSubscription(body);
      } catch (error) {
        return { status: 400, body: { error: error.message } };
      }
      push.addSubscription(subscription);
      return { status: 200, body: { ok: true } };
    }
    if (pathname === "/mobile/api/push/unsubscribe") {
      if (method !== "POST") return { status: 405, headers: { allow: "POST" }, body: { error: "method not allowed" } };
      if (!push) return pushUnavailable();
      let endpoint;
      try {
        endpoint = readEndpoint(body);
      } catch (error) {
        return { status: 400, body: { error: error.message } };
      }
      push.removeSubscription(endpoint);
      return { status: 200, body: { ok: true } };
    }
    if (pathname === "/mobile/api/push/test") {
      if (method !== "POST") return { status: 405, headers: { allow: "POST" }, body: { error: "method not allowed" } };
      if (!push) return pushUnavailable();
      let endpoint;
      if (body !== void 0 && body !== null) {
        if (typeof body !== "object" || Array.isArray(body)) {
          return { status: 400, body: { error: "body must be a JSON object" } };
        }
        if (body.endpoint !== void 0) {
          try {
            endpoint = readEndpoint(body);
          } catch (error) {
            return { status: 400, body: { error: error.message } };
          }
        }
      }
      return { status: 200, body: await push.notifyTest(endpoint) };
    }
    const desktopTasksPath = "/mobile/api/zcode/desktop/tasks";
    if (pathname === desktopTasksPath || pathname.startsWith(`${desktopTasksPath}/`)) {
      if (method !== "GET") {
        return { status: 405, headers: { allow: "GET" }, body: { error: "method not allowed" } };
      }
      const detail = pathname !== desktopTasksPath;
      let id = null;
      if (detail) {
        const encoded = pathname.slice(desktopTasksPath.length + 1);
        if (encoded.length === 0 || encoded.includes("/")) {
          return { status: 400, body: { error: "invalid task id" } };
        }
        try {
          id = decodeURIComponent(encoded);
        } catch {
          return { status: 400, body: { error: "invalid task id" } };
        }
        if (id.length === 0) return { status: 400, body: { error: "invalid task id" } };
      }
      let available = false;
      try {
        available = typeof zcode?.available === "function" ? zcode.available() : false;
      } catch (error) {
        logger.warn?.(`[mobile-companion] ZCode availability check failed: ${error?.message ?? error}`);
        return { status: 503, body: { error: "ZCode data is temporarily unavailable" } };
      }
      if (!available) {
        return detail ? { status: 200, body: { available: false, error: "ZCode data is unavailable" } } : { status: 200, body: { available: false, tasks: [], error: "ZCode data is unavailable" } };
      }
      try {
        if (detail) {
          const task = zcode.getDesktopTask({ id, limit: readLimit(query, 200, 500) });
          if (!task) return { status: 404, body: { error: "ZCode task not found" } };
          return { status: 200, body: { available: true, task } };
        }
        const tasks = zcode.listDesktopTasks({ limit: readLimit(query, 20, 100) });
        return { status: 200, body: { available: true, tasks } };
      } catch (error) {
        logger.warn?.(`[mobile-companion] ZCode read failed: ${error?.message ?? error}`);
        return { status: 503, body: { error: "ZCode data is temporarily unavailable" } };
      }
    }
    const phoneResult = await handlePhoneZcode({ method, pathname, body });
    if (phoneResult) return phoneResult;
    return { status: 404, body: { error: "not found" } };
  }
  return { handle };
}

// src/host/notifications.js
var FALLBACK_TITLE = "Harness";
var ERROR_COOLDOWN_MS = 1e4;
function deliveryConfigured(store) {
  try {
    const state = store.get();
    return state?.settings?.notifier !== false && Array.isArray(state?.subscriptions) && state.subscriptions.length > 0;
  } catch {
    return false;
  }
}
function sessionIdOf(agent) {
  return typeof agent?.id === "string" && agent.id.length > 0 ? agent.id : null;
}
function createNotifier({ store, push, logger = console }) {
  return async function notify(payload) {
    let state;
    try {
      state = store.get();
    } catch {
      return { skipped: "no-state" };
    }
    if (state?.settings?.notifier === false) return { skipped: "disabled" };
    if (!Array.isArray(state?.subscriptions) || state.subscriptions.length === 0) {
      return { skipped: "no-subscriptions" };
    }
    try {
      return await push.notifyAll(payload);
    } catch (error) {
      logger.warn?.(`[mobile-companion] notification delivery failed: ${error?.message ?? error}`);
      return { sent: 0, removed: 0, failed: 1 };
    }
  };
}
function installNotifications({
  ctx,
  push,
  store,
  logger = console,
  resolveTitle = () => void 0
}) {
  const notify = createNotifier({ store, push, logger });
  const lastTurnBySession = /* @__PURE__ */ new Map();
  const lastErrorAt = /* @__PURE__ */ new Map();
  async function titleFor(sessionId, session) {
    try {
      const value = await resolveTitle(sessionId, session);
      if (typeof value === "string" && value.trim() !== "") return value.trim();
    } catch {
    }
    return FALLBACK_TITLE;
  }
  function schedule({ sessionId, session, status, body }) {
    const id = sessionId ?? null;
    const at = Date.now();
    void (async () => {
      const title = await titleFor(id, session);
      const payload = {
        title,
        body,
        tag: `harness-${id ?? "global"}`,
        data: { kind: "harness", sessionId: id, status, at }
      };
      await notify(payload);
    })();
  }
  function errorSlot(id) {
    const key = id ?? "global";
    const now = Date.now();
    const last = lastErrorAt.get(key);
    if (typeof last === "number" && now - last < ERROR_COOLDOWN_MS) return false;
    lastErrorAt.set(key, now);
    return true;
  }
  function onApproval(req, next) {
    if (!req?.signal?.aborted && deliveryConfigured(store)) {
      schedule({
        sessionId: sessionIdOf(req?.agent),
        status: "approval",
        body: "\u9700\u8981\u5BA1\u6279"
      });
    }
    return next();
  }
  function onQuestions(request, next) {
    if (!request?.signal?.aborted && deliveryConfigured(store)) {
      schedule({
        sessionId: sessionIdOf(request?.agent),
        status: "question",
        body: "\u9700\u8981\u4F60\u56DE\u7B54"
      });
    }
    return next();
  }
  function onSessionEvent(session, event) {
    if (event?.type !== "turn/end") return;
    if (!deliveryConfigured(store)) return;
    const id = sessionIdOf(session);
    const turn = event?.data?.turn;
    if (id !== null && (typeof turn === "number" || typeof turn === "string")) {
      if (lastTurnBySession.get(id) === turn) return;
      lastTurnBySession.set(id, turn);
    }
    const kind = event?.data?.reason?.kind;
    if (kind === "completed") {
      schedule({ sessionId: id, session, status: "completed", body: "\u56DE\u5408\u5DF2\u5B8C\u6210" });
    } else if (kind === "max-tokens") {
      schedule({ sessionId: id, session, status: "max-tokens", body: "\u5DF2\u8FBE\u5230\u8F93\u51FA\u4E0A\u9650" });
    } else if (kind === "error") {
      if (!errorSlot(id)) return;
      schedule({ sessionId: id, session, status: "error", body: "\u56DE\u5408\u51FA\u9519" });
    }
  }
  function onAgentError(payload) {
    if (!deliveryConfigured(store)) return;
    const id = sessionIdOf(payload?.agent);
    if (!errorSlot(id)) return;
    schedule({ sessionId: id, status: "error", body: "\u4EFB\u52A1\u51FA\u9519" });
  }
  const disposers = [
    ctx.on("approval/request", onApproval),
    ctx.on("user-questions/request", onQuestions),
    ctx.on("session/event", onSessionEvent),
    ctx.on("agent/error", onAgentError)
  ];
  return () => {
    for (const dispose of disposers) {
      try {
        dispose?.();
      } catch {
      }
    }
  };
}

// src/host/power.js
import { spawn as nodeSpawn } from "node:child_process";
function createPower({
  enabled = true,
  logger = console,
  spawn: spawn2 = nodeSpawn,
  pid = process.pid,
  platform = process.platform
} = {}) {
  let active = false;
  let child = null;
  const isEnabled = () => typeof enabled === "function" ? !!enabled() : !!enabled;
  function startChild() {
    if (child !== null || platform !== "darwin") return;
    let proc;
    try {
      proc = spawn2("caffeinate", ["-i", "-s", "-w", String(pid)], { stdio: "ignore" });
    } catch (error) {
      logger.warn?.(`[mobile-companion] could not start caffeinate: ${error?.message ?? error}`);
      return;
    }
    child = proc;
    proc?.once?.("error", (error) => {
      if (child === proc) child = null;
      logger.warn?.(`[mobile-companion] caffeinate failed: ${error?.message ?? error}`);
    });
    proc?.once?.("exit", (code, signal) => {
      if (child === proc) child = null;
      if (active && isEnabled() && code !== 0 && signal !== "SIGTERM") {
        logger.warn?.(`[mobile-companion] caffeinate exited (code ${code}, signal ${signal})`);
      }
    });
  }
  function stopChild() {
    const proc = child;
    child = null;
    if (proc === null || proc === void 0) return;
    try {
      proc.kill("SIGTERM");
    } catch (error) {
      logger.warn?.(`[mobile-companion] could not stop caffeinate: ${error?.message ?? error}`);
    }
  }
  return {
    start() {
      if (active) return;
      active = true;
      if (isEnabled()) startChild();
    },
    stop() {
      active = false;
      stopChild();
    },
    refresh() {
      if (!active) return;
      if (isEnabled()) startChild();
      else stopChild();
    }
  };
}

// node_modules/web-push/src/index.js
var src_exports = {};
__export(src_exports, {
  WebPushError: () => WebPushError,
  encrypt: () => encrypt,
  generateRequestDetails: () => generateRequestDetails,
  generateVAPIDKeys: () => generateVAPIDKeys,
  getVapidHeaders: () => getVapidHeaders,
  sendNotification: () => sendNotification,
  setGCMAPIKey: () => setGCMAPIKey,
  setVapidDetails: () => setVapidDetails,
  supportedContentEncodings: () => supportedContentEncodings
});

// node_modules/web-push/src/web-push-lib.js
import https from "node:https";

// node_modules/https-proxy-agent/dist/index.js
var import_debug2 = __toESM(require_src(), 1);
import * as net3 from "net";
import * as tls from "tls";
import assert from "assert";

// node_modules/agent-base/dist/index.js
import * as net2 from "net";
import * as http2 from "http";
import { Agent as HttpsAgent } from "https";
var INTERNAL = /* @__PURE__ */ Symbol("AgentBaseInternalState");
var Agent2 = class extends http2.Agent {
  constructor(opts) {
    super(opts);
    this[INTERNAL] = {};
  }
  /**
   * Determine whether this is an `http` or `https` request.
   */
  isSecureEndpoint(options) {
    if (options) {
      if (typeof options.secureEndpoint === "boolean") {
        return options.secureEndpoint;
      }
      if (typeof options.protocol === "string") {
        return options.protocol === "https:";
      }
    }
    const { stack } = new Error();
    if (typeof stack !== "string")
      return false;
    return stack.split("\n").some((l) => l.indexOf("(https.js:") !== -1 || l.indexOf("node:https:") !== -1);
  }
  // In order to support async signatures in `connect()` and Node's native
  // connection pooling in `http.Agent`, the array of sockets for each origin
  // has to be updated synchronously. This is so the length of the array is
  // accurate when `addRequest()` is next called. We achieve this by creating a
  // fake socket and adding it to `sockets[origin]` and incrementing
  // `totalSocketCount`.
  incrementSockets(name) {
    if (this.maxSockets === Infinity && this.maxTotalSockets === Infinity) {
      return null;
    }
    if (!this.sockets[name]) {
      this.sockets[name] = [];
    }
    const fakeSocket = new net2.Socket({ writable: false });
    this.sockets[name].push(fakeSocket);
    this.totalSocketCount++;
    return fakeSocket;
  }
  decrementSockets(name, socket) {
    if (!this.sockets[name] || socket === null) {
      return;
    }
    const sockets = this.sockets[name];
    const index = sockets.indexOf(socket);
    if (index !== -1) {
      sockets.splice(index, 1);
      this.totalSocketCount--;
      if (sockets.length === 0) {
        delete this.sockets[name];
      }
    }
  }
  // In order to properly update the socket pool, we need to call `getName()` on
  // the core `https.Agent` if it is a secureEndpoint.
  getName(options) {
    const secureEndpoint = this.isSecureEndpoint(options);
    if (secureEndpoint) {
      return HttpsAgent.prototype.getName.call(this, options);
    }
    return super.getName(options);
  }
  createSocket(req, options, cb) {
    const connectOpts = {
      ...options,
      secureEndpoint: this.isSecureEndpoint(options)
    };
    const name = this.getName(connectOpts);
    const fakeSocket = this.incrementSockets(name);
    Promise.resolve().then(() => this.connect(req, connectOpts)).then((socket) => {
      this.decrementSockets(name, fakeSocket);
      if (typeof socket.addRequest === "function") {
        try {
          return socket.addRequest(req, connectOpts);
        } catch (err) {
          return cb(err);
        }
      }
      this[INTERNAL].currentSocket = socket;
      super.createSocket(req, options, cb);
    }, (err) => {
      this.decrementSockets(name, fakeSocket);
      cb(err);
    });
  }
  createConnection() {
    const socket = this[INTERNAL].currentSocket;
    this[INTERNAL].currentSocket = void 0;
    if (!socket) {
      throw new Error("No socket was returned in the `connect()` function");
    }
    return socket;
  }
  get defaultPort() {
    return this[INTERNAL].defaultPort ?? (this.protocol === "https:" ? 443 : 80);
  }
  set defaultPort(v) {
    if (this[INTERNAL]) {
      this[INTERNAL].defaultPort = v;
    }
  }
  get protocol() {
    return this[INTERNAL].protocol ?? (this.isSecureEndpoint() ? "https:" : "http:");
  }
  set protocol(v) {
    if (this[INTERNAL]) {
      this[INTERNAL].protocol = v;
    }
  }
};

// node_modules/https-proxy-agent/dist/index.js
import { URL as URL2 } from "url";

// node_modules/https-proxy-agent/dist/parse-proxy-response.js
var import_debug = __toESM(require_src(), 1);
var debug = (0, import_debug.default)("https-proxy-agent:parse-proxy-response");
function parseProxyResponse(socket) {
  return new Promise((resolve, reject) => {
    let buffersLength = 0;
    const buffers = [];
    function read() {
      const b = socket.read();
      if (b)
        ondata(b);
      else
        socket.once("readable", read);
    }
    function cleanup() {
      socket.removeListener("end", onend);
      socket.removeListener("error", onerror);
      socket.removeListener("readable", read);
    }
    function onend() {
      cleanup();
      debug("onend");
      reject(new Error("Proxy connection ended before receiving CONNECT response"));
    }
    function onerror(err) {
      cleanup();
      debug("onerror %o", err);
      reject(err);
    }
    function ondata(b) {
      buffers.push(b);
      buffersLength += b.length;
      const buffered = Buffer.concat(buffers, buffersLength);
      const endOfHeaders = buffered.indexOf("\r\n\r\n");
      if (endOfHeaders === -1) {
        debug("have not received end of HTTP headers yet...");
        read();
        return;
      }
      const headerParts = buffered.slice(0, endOfHeaders).toString("ascii").split("\r\n");
      const firstLine = headerParts.shift();
      if (!firstLine) {
        socket.destroy();
        return reject(new Error("No header received from proxy CONNECT response"));
      }
      const firstLineParts = firstLine.split(" ");
      const statusCode = +firstLineParts[1];
      const statusText = firstLineParts.slice(2).join(" ");
      const headers = {};
      for (const header of headerParts) {
        if (!header)
          continue;
        const firstColon = header.indexOf(":");
        if (firstColon === -1) {
          socket.destroy();
          return reject(new Error(`Invalid header from proxy CONNECT response: "${header}"`));
        }
        const key = header.slice(0, firstColon).toLowerCase();
        const value = header.slice(firstColon + 1).trimStart();
        const current = headers[key];
        if (typeof current === "string") {
          headers[key] = [current, value];
        } else if (Array.isArray(current)) {
          current.push(value);
        } else {
          headers[key] = value;
        }
      }
      debug("got proxy server response: %o %o", firstLine, headers);
      cleanup();
      resolve({
        connect: {
          statusCode,
          statusText,
          headers
        },
        buffered
      });
    }
    socket.on("error", onerror);
    socket.on("end", onend);
    read();
  });
}

// node_modules/proxy-agent-negotiate/dist/index.js
function createNegotiateAuth() {
  return async ({ response, scheme }) => {
    if (scheme.toLowerCase() !== "negotiate") {
      throw new Error(`Expected Negotiate scheme but got "${scheme}"`);
    }
    let kerberos;
    try {
      kerberos = await import("kerberos");
    } catch {
      throw new Error('The "kerberos" package is required for Negotiate proxy authentication. Install it with: npm install kerberos');
    }
    const proxyAuthenticate = response.headers["proxy-authenticate"] || "";
    const challengeHeader = Array.isArray(proxyAuthenticate) ? proxyAuthenticate[0] : proxyAuthenticate;
    const serverToken = typeof challengeHeader === "string" && challengeHeader.includes(" ") ? challengeHeader.split(" ").slice(1).join(" ") : void 0;
    const client = await kerberos.initializeClient("HTTP@proxy", {
      mechOID: kerberos.GSS_MECH_OID_SPNEGO
    });
    const token = await client.step(serverToken || "");
    if (!token) {
      throw new Error("Kerberos client.step() returned no token");
    }
    return {
      headers: {
        "Proxy-Authorization": `Negotiate ${token}`
      }
    };
  };
}

// node_modules/https-proxy-agent/dist/index.js
var debug2 = (0, import_debug2.default)("https-proxy-agent");
var setServernameFromNonIpHost = (options) => {
  if (options.servername === void 0 && options.host && !net3.isIP(options.host)) {
    return {
      ...options,
      servername: options.host
    };
  }
  return options;
};
var HttpsProxyAgent = class extends Agent2 {
  constructor(proxy, opts) {
    super(opts);
    this.options = { path: void 0 };
    this.proxy = typeof proxy === "string" ? new URL2(proxy) : proxy;
    this.proxyHeaders = opts?.headers ?? {};
    debug2("Creating new HttpsProxyAgent instance: %o", this.proxy.href);
    if (opts?.negotiate) {
      this.onProxyAuth = createNegotiateAuth();
    } else if (opts?.onProxyAuth) {
      this.onProxyAuth = opts.onProxyAuth;
    }
    const host = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, "");
    const port = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
    this.connectOpts = {
      // Attempt to negotiate http/1.1 for proxy servers that support http/2
      ALPNProtocols: ["http/1.1"],
      ...opts ? omit(opts, "headers", "onProxyAuth", "negotiate") : null,
      host,
      port
    };
  }
  /**
   * Called when the node-core HTTP client library is creating a
   * new HTTP request.
   */
  async connect(req, opts) {
    const { proxy } = this;
    if (!opts.host) {
      throw new TypeError('No "host" provided');
    }
    let socket;
    if (proxy.protocol === "https:") {
      debug2("Creating `tls.Socket`: %o", this.connectOpts);
      socket = tls.connect(setServernameFromNonIpHost(this.connectOpts));
    } else {
      debug2("Creating `net.Socket`: %o", this.connectOpts);
      socket = net3.connect(this.connectOpts);
    }
    const headers = typeof this.proxyHeaders === "function" ? this.proxyHeaders() : { ...this.proxyHeaders };
    const host = net3.isIPv6(opts.host) ? `[${opts.host}]` : opts.host;
    let payload = `CONNECT ${host}:${opts.port} HTTP/1.1\r
`;
    if (proxy.username || proxy.password) {
      const auth = `${decodeURIComponent(proxy.username)}:${decodeURIComponent(proxy.password)}`;
      headers["Proxy-Authorization"] = `Basic ${Buffer.from(auth).toString("base64")}`;
    }
    headers.Host = `${host}:${opts.port}`;
    if (!headers["Proxy-Connection"]) {
      headers["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close";
    }
    for (const name of Object.keys(headers)) {
      payload += `${name}: ${headers[name]}\r
`;
    }
    const proxyResponsePromise = parseProxyResponse(socket);
    socket.write(`${payload}\r
`);
    const { connect: connect3, buffered } = await proxyResponsePromise;
    req.emit("proxyConnect", connect3);
    this.emit("proxyConnect", connect3, req);
    req.emit("proxy", { proxy: this.proxy.href, socket });
    if (connect3.statusCode === 200) {
      req.once("socket", resume);
      if (opts.secureEndpoint) {
        debug2("Upgrading socket connection to TLS");
        return tls.connect({
          ...omit(setServernameFromNonIpHost(opts), "host", "path", "port"),
          socket
        });
      }
      return socket;
    }
    if (connect3.statusCode === 407 && this.onProxyAuth) {
      debug2("Got 407 response, invoking onProxyAuth callback");
      socket.destroy();
      const proxyAuthenticate = connect3.headers["proxy-authenticate"] || "";
      const scheme = Array.isArray(proxyAuthenticate) ? proxyAuthenticate[0].split(/\s/)[0] : proxyAuthenticate.split(/\s/)[0];
      const authResponse = await this.onProxyAuth({
        response: connect3,
        scheme
      });
      return this._connectWithAuth(req, opts, authResponse.headers);
    }
    socket.destroy();
    const fakeSocket = new net3.Socket({ writable: false });
    fakeSocket.readable = true;
    req.once("socket", (s) => {
      debug2("Replaying proxy buffer for failed request");
      assert(s.listenerCount("data") > 0);
      s.push(buffered);
      s.push(null);
    });
    return fakeSocket;
  }
  /**
   * Retry a CONNECT request with additional auth headers.
   */
  async _connectWithAuth(req, opts, authHeaders) {
    const { proxy } = this;
    let socket;
    if (proxy.protocol === "https:") {
      socket = tls.connect(setServernameFromNonIpHost(this.connectOpts));
    } else {
      socket = net3.connect(this.connectOpts);
    }
    const headers = typeof this.proxyHeaders === "function" ? this.proxyHeaders() : { ...this.proxyHeaders };
    const host = net3.isIPv6(opts.host) ? `[${opts.host}]` : opts.host;
    let payload = `CONNECT ${host}:${opts.port} HTTP/1.1\r
`;
    if (proxy.username || proxy.password) {
      const auth = `${decodeURIComponent(proxy.username)}:${decodeURIComponent(proxy.password)}`;
      headers["Proxy-Authorization"] = `Basic ${Buffer.from(auth).toString("base64")}`;
    }
    Object.assign(headers, authHeaders);
    headers.Host = `${host}:${opts.port}`;
    if (!headers["Proxy-Connection"]) {
      headers["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close";
    }
    for (const name of Object.keys(headers)) {
      payload += `${name}: ${headers[name]}\r
`;
    }
    const proxyResponsePromise = parseProxyResponse(socket);
    socket.write(`${payload}\r
`);
    const { connect: connect3 } = await proxyResponsePromise;
    req.emit("proxyConnect", connect3);
    this.emit("proxyConnect", connect3, req);
    if (connect3.statusCode === 200) {
      req.once("socket", resume);
      if (opts.secureEndpoint) {
        debug2("Upgrading socket connection to TLS");
        return tls.connect({
          ...omit(setServernameFromNonIpHost(opts), "host", "path", "port"),
          socket
        });
      }
      return socket;
    }
    socket.destroy();
    throw new Error(`Proxy authentication failed with status ${connect3.statusCode} after retry`);
  }
};
HttpsProxyAgent.protocols = ["http", "https"];
function resume(socket) {
  setImmediate(() => {
    socket.resume();
  });
}
function omit(obj, ...keys) {
  const ret = {};
  let key;
  for (key in obj) {
    if (!keys.includes(key)) {
      ret[key] = obj[key];
    }
  }
  return ret;
}

// node_modules/web-push/src/web-push-error.js
var WebPushError = class extends Error {
  constructor(message, statusCode, headers, body, endpoint) {
    super(message);
    this.name = "WebPushError";
    this.statusCode = statusCode;
    this.headers = headers;
    this.body = body;
    this.endpoint = endpoint;
  }
};

// node_modules/web-push/src/vapid-helper.js
var import_asn1 = __toESM(require_asn1(), 1);
var import_jws = __toESM(require_jws(), 1);
import crypto from "node:crypto";
import { URL as URL3 } from "node:url";

// node_modules/web-push/src/web-push-constants.js
var supportedContentEncodings = {
  AES_GCM: "aesgcm",
  AES_128_GCM: "aes128gcm"
};
var supportedUrgency = {
  VERY_LOW: "very-low",
  LOW: "low",
  NORMAL: "normal",
  HIGH: "high"
};

// node_modules/web-push/src/urlsafe-base64-helper.js
function validate(base64) {
  return /^[A-Za-z0-9\-_]+$/.test(base64);
}

// node_modules/web-push/src/vapid-helper.js
var DEFAULT_EXPIRATION_SECONDS = 12 * 60 * 60;
var MAX_EXPIRATION_SECONDS = 24 * 60 * 60;
var ECPrivateKeyASN = import_asn1.default.define("ECPrivateKey", function() {
  this.seq().obj(
    this.key("version").int(),
    this.key("privateKey").octstr(),
    this.key("parameters").explicit(0).objid().optional(),
    this.key("publicKey").explicit(1).bitstr().optional()
  );
});
function toPEM(key) {
  return ECPrivateKeyASN.encode({
    version: 1,
    privateKey: key,
    parameters: [1, 2, 840, 10045, 3, 1, 7]
    // prime256v1
  }, "pem", {
    label: "EC PRIVATE KEY"
  });
}
function generateVAPIDKeys() {
  const curve = crypto.createECDH("prime256v1");
  curve.generateKeys();
  let publicKeyBuffer = curve.getPublicKey();
  let privateKeyBuffer = curve.getPrivateKey();
  if (privateKeyBuffer.length < 32) {
    const padding = Buffer.alloc(32 - privateKeyBuffer.length);
    padding.fill(0);
    privateKeyBuffer = Buffer.concat([padding, privateKeyBuffer]);
  }
  if (publicKeyBuffer.length < 65) {
    const padding = Buffer.alloc(65 - publicKeyBuffer.length);
    padding.fill(0);
    publicKeyBuffer = Buffer.concat([padding, publicKeyBuffer]);
  }
  return {
    publicKey: publicKeyBuffer.toString("base64url"),
    privateKey: privateKeyBuffer.toString("base64url")
  };
}
function validateSubject(subject) {
  if (!subject) {
    throw new Error("No subject set in vapidDetails.subject.");
  }
  if (typeof subject !== "string" || subject.length === 0) {
    throw new Error("The subject value must be a string containing an https: URL or mailto: address. " + subject);
  }
  let subjectParseResult;
  try {
    subjectParseResult = new URL3(subject);
  } catch (err) {
    throw new Error(
      "Vapid subject is not a valid URL. " + subject,
      {
        cause: err
      }
    );
  }
  if (!["https:", "mailto:"].includes(subjectParseResult.protocol)) {
    throw new Error("Vapid subject is not an https: or mailto: URL. " + subject);
  }
  if (subjectParseResult.hostname === "localhost") {
    console.warn("Vapid subject points to a localhost web URI, which is unsupported by Apple's push notification server and will result in a BadJwtToken error when sending notifications.");
  }
}
function validatePublicKey(publicKey) {
  if (!publicKey) {
    throw new Error("No key set vapidDetails.publicKey");
  }
  if (typeof publicKey !== "string") {
    throw new Error("Vapid public key is must be a URL safe Base 64 encoded string.");
  }
  if (!validate(publicKey)) {
    throw new Error('Vapid public key must be a URL safe Base 64 (without "=")');
  }
  publicKey = Buffer.from(publicKey, "base64url");
  if (publicKey.length !== 65) {
    throw new Error("Vapid public key should be 65 bytes long when decoded.");
  }
}
function validatePrivateKey(privateKey) {
  if (!privateKey) {
    throw new Error("No key set in vapidDetails.privateKey");
  }
  if (typeof privateKey !== "string") {
    throw new Error("Vapid private key must be a URL safe Base 64 encoded string.");
  }
  if (!validate(privateKey)) {
    throw new Error('Vapid private key must be a URL safe Base 64 (without "=")');
  }
  privateKey = Buffer.from(privateKey, "base64url");
  if (privateKey.length !== 32) {
    throw new Error("Vapid private key should be 32 bytes long when decoded.");
  }
}
function getFutureExpirationTimestamp(numSeconds) {
  const futureExp = /* @__PURE__ */ new Date();
  futureExp.setSeconds(futureExp.getSeconds() + numSeconds);
  return Math.floor(futureExp.getTime() / 1e3);
}
function validateExpiration(expiration) {
  if (!Number.isInteger(expiration)) {
    throw new Error("`expiration` value must be a number");
  }
  if (expiration < 0) {
    throw new Error("`expiration` must be a positive integer");
  }
  const maxExpirationTimestamp = getFutureExpirationTimestamp(MAX_EXPIRATION_SECONDS);
  if (expiration >= maxExpirationTimestamp) {
    throw new Error("`expiration` value is greater than maximum of 24 hours");
  }
}
function getVapidHeaders(audience, subject, publicKey, privateKey, contentEncoding, expiration) {
  if (!audience) {
    throw new Error("No audience could be generated for VAPID.");
  }
  if (typeof audience !== "string" || audience.length === 0) {
    throw new Error("The audience value must be a string containing the origin of a push service. " + audience);
  }
  try {
    new URL3(audience);
  } catch (err) {
    throw new Error(
      "VAPID audience is not a url. " + audience,
      {
        cause: err
      }
    );
  }
  validateSubject(subject);
  validatePublicKey(publicKey);
  validatePrivateKey(privateKey);
  privateKey = Buffer.from(privateKey, "base64url");
  if (expiration) {
    validateExpiration(expiration);
  } else {
    expiration = getFutureExpirationTimestamp(DEFAULT_EXPIRATION_SECONDS);
  }
  const header = {
    typ: "JWT",
    alg: "ES256"
  };
  const jwtPayload = {
    aud: audience,
    exp: expiration,
    sub: subject
  };
  const jwt = import_jws.default.sign({
    header,
    payload: jwtPayload,
    privateKey: toPEM(privateKey)
  });
  if (contentEncoding === supportedContentEncodings.AES_128_GCM) {
    return {
      Authorization: "vapid t=" + jwt + ", k=" + publicKey
    };
  }
  if (contentEncoding === supportedContentEncodings.AES_GCM) {
    return {
      Authorization: "WebPush " + jwt,
      "Crypto-Key": "p256ecdsa=" + publicKey
    };
  }
  throw new Error("Unsupported encoding type specified.");
}

// node_modules/web-push/src/encryption-helper.js
var import_http_ece = __toESM(require_ece(), 1);
import crypto2 from "node:crypto";
function encrypt(userPublicKey, userAuth, payload, contentEncoding) {
  if (!userPublicKey) {
    throw new Error("No user public key provided for encryption.");
  }
  if (typeof userPublicKey !== "string") {
    throw new Error("The subscription p256dh value must be a string.");
  }
  if (Buffer.from(userPublicKey, "base64url").length !== 65) {
    throw new Error("The subscription p256dh value should be 65 bytes long.");
  }
  if (!userAuth) {
    throw new Error("No user auth provided for encryption.");
  }
  if (typeof userAuth !== "string") {
    throw new Error("The subscription auth key must be a string.");
  }
  if (Buffer.from(userAuth, "base64url").length < 16) {
    throw new Error("The subscription auth key should be at least 16 bytes long");
  }
  if (typeof payload !== "string" && !Buffer.isBuffer(payload)) {
    throw new Error("Payload must be either a string or a Node Buffer.");
  }
  if (typeof payload === "string" || payload instanceof String) {
    payload = Buffer.from(payload);
  }
  const localCurve = crypto2.createECDH("prime256v1");
  const localPublicKey = localCurve.generateKeys();
  const salt = crypto2.randomBytes(16).toString("base64url");
  const cipherText = import_http_ece.default.encrypt(payload, {
    version: contentEncoding,
    dh: userPublicKey,
    privateKey: localCurve,
    salt,
    authSecret: userAuth
  });
  return {
    localPublicKey,
    salt,
    cipherText
  };
}

// node_modules/web-push/src/web-push-lib.js
var DEFAULT_TTL = 2419200;
var gcmAPIKey = "";
var vapidDetails;
var WebPushLib = class {
  /**
   * When sending messages to a GCM endpoint you need to set the GCM API key
   * by either calling setGMAPIKey() or passing in the API key as an option
   * to sendNotification().
   * @param  {string} apiKey The API key to send with the GCM request.
   */
  setGCMAPIKey(apiKey) {
    if (apiKey === null) {
      gcmAPIKey = null;
      return;
    }
    if (typeof apiKey === "undefined" || typeof apiKey !== "string" || apiKey.length === 0) {
      throw new Error("The GCM API Key should be a non-empty string or null.");
    }
    gcmAPIKey = apiKey;
  }
  /**
   * When making requests where you want to define VAPID details, call this
   * method before sendNotification() or pass in the details and options to
   * sendNotification.
   * @param  {string} subject    This must be either a URL or a 'mailto:'
   * address. For example: 'https://my-site.com/contact' or
   * 'mailto: contact@my-site.com'
   * @param  {string} publicKey  The public VAPID key, a URL safe, base64 encoded string
   * @param  {string} privateKey The private VAPID key, a URL safe, base64 encoded string.
   */
  setVapidDetails(subject, publicKey, privateKey) {
    if (arguments.length === 1 && arguments[0] === null) {
      vapidDetails = null;
      return;
    }
    validateSubject(subject);
    validatePublicKey(publicKey);
    validatePrivateKey(privateKey);
    vapidDetails = {
      subject,
      publicKey,
      privateKey
    };
  }
  /**
   * To get the details of a request to trigger a push message, without sending
   * a push notification call this method.
   *
   * This method will throw an error if there is an issue with the input.
   * @param  {PushSubscription} subscription The PushSubscription you wish to
   * send the notification to.
   * @param  {string|Buffer} [payload]       The payload you wish to send to the
   * the user.
   * @param  {Object} [options]              Options for the GCM API key and
   * vapid keys can be passed in if they are unique for each notification you
   * wish to send.
   * @return {Object}                       This method returns an Object which
   * contains 'endpoint', 'method', 'headers' and 'payload'.
   */
  generateRequestDetails(subscription, payload, options) {
    if (!subscription || !subscription.endpoint) {
      throw new Error("You must pass in a subscription with at least an endpoint.");
    }
    if (typeof subscription.endpoint !== "string" || subscription.endpoint.length === 0) {
      throw new Error("The subscription endpoint must be a string with a valid URL.");
    }
    if (payload) {
      if (typeof subscription !== "object" || !subscription.keys || !subscription.keys.p256dh || !subscription.keys.auth) {
        throw new Error("To send a message with a payload, the subscription must have 'auth' and 'p256dh' keys.");
      }
    }
    let currentGCMAPIKey = gcmAPIKey;
    let currentVapidDetails = vapidDetails;
    let timeToLive = DEFAULT_TTL;
    let extraHeaders = {};
    let contentEncoding = supportedContentEncodings.AES_128_GCM;
    let urgency = supportedUrgency.NORMAL;
    let topic;
    let proxy;
    let agent;
    let timeout;
    if (options) {
      const validOptionKeys = [
        "headers",
        "gcmAPIKey",
        "vapidDetails",
        "TTL",
        "contentEncoding",
        "urgency",
        "topic",
        "proxy",
        "agent",
        "timeout"
      ];
      const optionKeys = Object.keys(options);
      for (let i = 0; i < optionKeys.length; i += 1) {
        const optionKey = optionKeys[i];
        if (!validOptionKeys.includes(optionKey)) {
          throw new Error("'" + optionKey + "' is an invalid option. The valid options are ['" + validOptionKeys.join("', '") + "'].");
        }
      }
      if (options.headers) {
        extraHeaders = options.headers;
        let duplicates = Object.keys(extraHeaders).filter(function(header) {
          return typeof options[header] !== "undefined";
        });
        if (duplicates.length > 0) {
          throw new Error("Duplicated headers defined [" + duplicates.join(",") + "]. Please either define the header in thetop level options OR in the 'headers' key.");
        }
      }
      if (options.gcmAPIKey) {
        currentGCMAPIKey = options.gcmAPIKey;
      }
      if (options.vapidDetails !== void 0) {
        currentVapidDetails = options.vapidDetails;
      }
      if (options.TTL !== void 0) {
        timeToLive = Number(options.TTL);
        if (timeToLive < 0) {
          throw new Error("TTL should be a number and should be at least 0");
        }
      }
      if (options.contentEncoding) {
        if (options.contentEncoding === supportedContentEncodings.AES_128_GCM || options.contentEncoding === supportedContentEncodings.AES_GCM) {
          contentEncoding = options.contentEncoding;
        } else {
          throw new Error("Unsupported content encoding specified.");
        }
      }
      if (options.urgency) {
        if (options.urgency === supportedUrgency.VERY_LOW || options.urgency === supportedUrgency.LOW || options.urgency === supportedUrgency.NORMAL || options.urgency === supportedUrgency.HIGH) {
          urgency = options.urgency;
        } else {
          throw new Error("Unsupported urgency specified.");
        }
      }
      if (options.topic) {
        if (!validate(options.topic)) {
          throw new Error("Unsupported characters set use the URL or filename-safe Base64 characters set");
        }
        if (options.topic.length > 32) {
          throw new Error("use maximum of 32 characters from the URL or filename-safe Base64 characters set");
        }
        topic = options.topic;
      }
      if (options.proxy) {
        if (typeof options.proxy === "string" || typeof options.proxy.host === "string") {
          proxy = options.proxy;
        } else {
          console.warn("Attempt to use proxy option, but invalid type it should be a string or proxy options object.");
        }
      }
      if (options.agent) {
        if (options.agent instanceof https.Agent) {
          if (proxy) {
            console.warn("Agent option will be ignored because proxy option is defined.");
          }
          agent = options.agent;
        } else {
          console.warn("Wrong type for the agent option, it should be an instance of https.Agent.");
        }
      }
      if (typeof options.timeout === "number") {
        timeout = options.timeout;
      }
    }
    if (typeof timeToLive === "undefined") {
      timeToLive = DEFAULT_TTL;
    }
    const requestDetails = {
      method: "POST",
      headers: {
        TTL: timeToLive
      }
    };
    Object.keys(extraHeaders).forEach(function(header) {
      requestDetails.headers[header] = extraHeaders[header];
    });
    let requestPayload = null;
    if (payload) {
      const encrypted = encrypt(subscription.keys.p256dh, subscription.keys.auth, payload, contentEncoding);
      requestDetails.headers["Content-Length"] = encrypted.cipherText.length;
      requestDetails.headers["Content-Type"] = "application/octet-stream";
      if (contentEncoding === supportedContentEncodings.AES_128_GCM) {
        requestDetails.headers["Content-Encoding"] = supportedContentEncodings.AES_128_GCM;
      } else if (contentEncoding === supportedContentEncodings.AES_GCM) {
        requestDetails.headers["Content-Encoding"] = supportedContentEncodings.AES_GCM;
        requestDetails.headers.Encryption = "salt=" + encrypted.salt;
        requestDetails.headers["Crypto-Key"] = "dh=" + encrypted.localPublicKey.toString("base64url");
      }
      requestPayload = encrypted.cipherText;
    } else {
      requestDetails.headers["Content-Length"] = 0;
    }
    const isGCM = subscription.endpoint.startsWith("https://android.googleapis.com/gcm/send");
    const isFCM = subscription.endpoint.startsWith("https://fcm.googleapis.com/fcm/send");
    if (isGCM) {
      if (!currentGCMAPIKey) {
        console.warn("Attempt to send push notification to GCM endpoint, but no GCM key is defined. Please use setGCMApiKey() or add 'gcmAPIKey' as an option.");
      } else {
        requestDetails.headers.Authorization = "key=" + currentGCMAPIKey;
      }
    } else if (currentVapidDetails) {
      const parsedUrl = new URL(subscription.endpoint);
      const audience = parsedUrl.protocol + "//" + parsedUrl.host;
      const vapidHeaders = getVapidHeaders(
        audience,
        currentVapidDetails.subject,
        currentVapidDetails.publicKey,
        currentVapidDetails.privateKey,
        contentEncoding
      );
      requestDetails.headers.Authorization = vapidHeaders.Authorization;
      if (contentEncoding === supportedContentEncodings.AES_GCM) {
        if (requestDetails.headers["Crypto-Key"]) {
          requestDetails.headers["Crypto-Key"] += ";" + vapidHeaders["Crypto-Key"];
        } else {
          requestDetails.headers["Crypto-Key"] = vapidHeaders["Crypto-Key"];
        }
      }
    } else if (isFCM && currentGCMAPIKey) {
      requestDetails.headers.Authorization = "key=" + currentGCMAPIKey;
    }
    requestDetails.headers.Urgency = urgency;
    if (topic) {
      requestDetails.headers.Topic = topic;
    }
    requestDetails.body = requestPayload;
    requestDetails.endpoint = subscription.endpoint;
    if (proxy) {
      requestDetails.proxy = proxy;
    }
    if (agent) {
      requestDetails.agent = agent;
    }
    if (timeout) {
      requestDetails.timeout = timeout;
    }
    return requestDetails;
  }
  /**
   * To send a push notification call this method with a subscription, optional
   * payload and any options.
   * @param  {PushSubscription} subscription The PushSubscription you wish to
   * send the notification to.
   * @param  {string|Buffer} [payload]       The payload you wish to send to the
   * the user.
   * @param  {Object} [options]              Options for the GCM API key and
   * vapid keys can be passed in if they are unique for each notification you
   * wish to send.
   * @return {Promise}                       This method returns a Promise which
   * resolves if the sending of the notification was successful, otherwise it
   * rejects.
   */
  sendNotification(subscription, payload, options) {
    let requestDetails;
    try {
      requestDetails = this.generateRequestDetails(subscription, payload, options);
    } catch (err) {
      return Promise.reject(err);
    }
    return new Promise(function(resolve, reject) {
      const httpsOptions = {};
      const urlParts = new URL(requestDetails.endpoint);
      httpsOptions.hostname = urlParts.hostname;
      httpsOptions.port = urlParts.port;
      httpsOptions.path = urlParts.pathname + urlParts.search;
      httpsOptions.headers = requestDetails.headers;
      httpsOptions.method = requestDetails.method;
      if (requestDetails.timeout) {
        httpsOptions.timeout = requestDetails.timeout;
      }
      if (requestDetails.agent) {
        httpsOptions.agent = requestDetails.agent;
      }
      if (requestDetails.proxy) {
        httpsOptions.agent = new HttpsProxyAgent(requestDetails.proxy);
      }
      const pushRequest = https.request(httpsOptions, function(pushResponse) {
        let responseText = "";
        pushResponse.on("data", function(chunk) {
          responseText += chunk;
        });
        pushResponse.on("end", function() {
          if (pushResponse.statusCode < 200 || pushResponse.statusCode > 299) {
            reject(new WebPushError(
              "Received unexpected response code",
              pushResponse.statusCode,
              pushResponse.headers,
              responseText,
              requestDetails.endpoint
            ));
          } else {
            resolve({
              statusCode: pushResponse.statusCode,
              body: responseText,
              headers: pushResponse.headers
            });
          }
        });
      });
      if (requestDetails.timeout) {
        pushRequest.on("timeout", function() {
          pushRequest.destroy(new Error("Socket timeout"));
        });
      }
      pushRequest.on("error", function(e) {
        reject(e);
      });
      if (requestDetails.body) {
        pushRequest.write(requestDetails.body);
      }
      pushRequest.end();
    });
  }
};

// node_modules/web-push/src/index.js
var webPush = new WebPushLib();
var setGCMAPIKey = webPush.setGCMAPIKey;
var setVapidDetails = webPush.setVapidDetails;
var generateRequestDetails = webPush.generateRequestDetails;
var sendNotification = webPush.sendNotification.bind(webPush);

// src/host/push.js
var TTL_SECONDS = 3600;
var TEST_TITLE = "\u624B\u673A\u4F34\u4FA3";
var TEST_BODY = "\u901A\u77E5\u6D4B\u8BD5";
function subjectFor(publicHost) {
  if (typeof publicHost !== "string" || publicHost.trim() === "") return "mailto:mobile-companion@localhost";
  const trimmed = publicHost.trim().replace(/\/+$/, "");
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}
function isGone(error) {
  const status = Number(error?.statusCode);
  return status === 404 || status === 410;
}
function createPush({ store, publicHost = null, logger = console, sender = src_exports } = {}) {
  const send = typeof sender === "function" ? sender : sender?.sendNotification?.bind(sender) ?? sendNotification.bind(src_exports);
  const generateKeys = typeof sender?.generateVAPIDKeys === "function" ? sender.generateVAPIDKeys.bind(sender) : generateVAPIDKeys;
  function ensureVapid() {
    const current = store.get().vapid;
    if (current?.publicKey && current?.privateKey) return current;
    const generated = generateKeys();
    const keys = { publicKey: generated.publicKey, privateKey: generated.privateKey };
    store.update((state) => {
      state.vapid = keys;
    });
    return keys;
  }
  function subscriptions() {
    const list = store.get().subscriptions;
    return Array.isArray(list) ? list : [];
  }
  function removeMany(endpoints) {
    if (endpoints.size === 0) return;
    store.update((state) => {
      state.subscriptions = (Array.isArray(state.subscriptions) ? state.subscriptions : []).filter((subscription) => !endpoints.has(subscription.endpoint));
    });
  }
  async function sendTo(targets, payload) {
    const keys = ensureVapid();
    const body = JSON.stringify(payload);
    const options = {
      TTL: TTL_SECONDS,
      vapidDetails: {
        subject: subjectFor(publicHost),
        publicKey: keys.publicKey,
        privateKey: keys.privateKey
      }
    };
    const gone = /* @__PURE__ */ new Set();
    let sent = 0;
    let failed = 0;
    await Promise.all(targets.map(async (subscription) => {
      try {
        await send(subscription, body, options);
        sent += 1;
      } catch (error) {
        if (isGone(error)) {
          gone.add(subscription.endpoint);
        } else {
          failed += 1;
          logger.warn?.(`[mobile-companion] push send failed (${error?.statusCode ?? "network"})`);
        }
      }
    }));
    removeMany(gone);
    return { sent, removed: gone.size, failed };
  }
  function addSubscription(subscription) {
    if (!subscription || typeof subscription !== "object") {
      throw new TypeError("subscription must be an object");
    }
    if (typeof subscription.endpoint !== "string" || subscription.endpoint.length === 0) {
      throw new TypeError("subscription endpoint is required");
    }
    const keys = subscription.keys;
    if (!keys || typeof keys.p256dh !== "string" || typeof keys.auth !== "string" || keys.p256dh.length === 0 || keys.auth.length === 0) {
      throw new TypeError("subscription keys are required");
    }
    const clean = {
      endpoint: subscription.endpoint,
      keys: { p256dh: keys.p256dh, auth: keys.auth },
      expirationTime: Number.isFinite(subscription.expirationTime) ? subscription.expirationTime : null
    };
    store.update((state) => {
      const next = Array.isArray(state.subscriptions) ? state.subscriptions : [];
      const existing = next.findIndex((item) => item.endpoint === clean.endpoint);
      if (existing >= 0) next[existing] = clean;
      else next.push(clean);
      state.subscriptions = next;
    });
    return clean;
  }
  function removeSubscription(endpoint) {
    if (typeof endpoint !== "string" || endpoint.length === 0) return false;
    let removed = false;
    store.update((state) => {
      const current = Array.isArray(state.subscriptions) ? state.subscriptions : [];
      const next = current.filter((subscription) => subscription.endpoint !== endpoint);
      removed = next.length !== current.length;
      state.subscriptions = next;
    });
    return removed;
  }
  async function notifyAll(payload) {
    const targets = subscriptions();
    if (targets.length === 0) return { sent: 0, removed: 0, failed: 0 };
    return sendTo(targets, payload);
  }
  async function notifyTest(endpoint) {
    const all = subscriptions();
    const targets = typeof endpoint === "string" && endpoint.length > 0 ? all.filter((subscription) => subscription.endpoint === endpoint) : all;
    if (targets.length === 0) return { sent: 0, removed: 0, failed: 0 };
    return sendTo(targets, {
      title: TEST_TITLE,
      body: TEST_BODY,
      tag: "mobile-companion-test",
      data: { kind: "test", at: Date.now() }
    });
  }
  return {
    publicKey() {
      return ensureVapid().publicKey;
    },
    addSubscription,
    removeSubscription,
    notifyAll,
    notifyTest
  };
}

// src/host/routes.js
import { URL as URL4 } from "node:url";
var MAX_BODY_BYTES = 512 * 1024;
var REQUEST_BODY_TOO_LARGE = "REQUEST_BODY_TOO_LARGE";
var JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
function sendJson(res, status, body, headers = {}) {
  if (res.writableEnded) return;
  res.writeHead(status, { ...JSON_HEADERS, ...headers });
  res.end(JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let tooLarge = false;
    req.on("data", (chunk) => {
      if (tooLarge) return;
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        tooLarge = true;
        chunks.length = 0;
        const error = new Error("request body too large");
        error.code = REQUEST_BODY_TOO_LARGE;
        reject(error);
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (!tooLarge) resolve(Buffer.concat(chunks).toString("utf8"));
    });
    req.on("error", reject);
  });
}
function registerRoutes(ctx, api, { serviceWorkerSource: serviceWorkerSource2, logger = console } = {}) {
  const disposers = [];
  disposers.push(ctx.webServer.register({
    kind: "prefix",
    path: "/mobile/api",
    auth: "required",
    handler: async (req, res, peer) => {
      try {
        const url = new URL4(req.url ?? "/", "http://mobile-companion.invalid");
        let body;
        if (req.method === "POST" || req.method === "PATCH" || req.method === "PUT") {
          const text = await readBody(req);
          if (text.trim() !== "") {
            try {
              body = JSON.parse(text);
            } catch {
              sendJson(res, 400, { error: "invalid JSON body" });
              return;
            }
          }
        }
        const result = await api.handle({
          method: req.method ?? "GET",
          pathname: url.pathname,
          query: url.searchParams,
          body,
          peer
        });
        sendJson(res, result.status, result.body, result.headers);
      } catch (error) {
        if (error?.code === REQUEST_BODY_TOO_LARGE) {
          sendJson(res, 413, { error: "request body too large" });
          return;
        }
        logger.error?.(`[mobile-companion] API error: ${error?.message ?? error}`);
        sendJson(res, 500, { error: "internal error" });
      }
    }
  }));
  if (typeof serviceWorkerSource2 === "string" && serviceWorkerSource2.length > 0) {
    disposers.push(ctx.webServer.register({
      kind: "exact",
      path: "/mobile-companion-sw.js",
      auth: "anonymous",
      handler: (req, res) => {
        if (req.method !== "GET" && req.method !== "HEAD") {
          res.writeHead(405, { allow: "GET, HEAD", "cache-control": "no-store" });
          res.end();
          return;
        }
        res.writeHead(200, {
          "content-type": "application/javascript; charset=utf-8",
          "cache-control": "no-cache",
          "service-worker-allowed": "/"
        });
        res.end(req.method === "HEAD" ? void 0 : serviceWorkerSource2);
      }
    }));
  }
  return () => {
    for (const dispose of disposers.splice(0)) {
      try {
        dispose();
      } catch {
      }
    }
  };
}

// src/host/service-worker.js
var serviceWorkerSource = `
'use strict'

self.addEventListener('push', function (event) {
  var payload = {}
  if (event.data) {
    try {
      payload = event.data.json()
    } catch (error) {
      payload = {}
    }
  }
  if (!payload || typeof payload !== 'object') payload = {}
  var data = payload.data && typeof payload.data === 'object' ? payload.data : {}
  var title = typeof payload.title === 'string' && payload.title ? payload.title : 'DeepSeek Harness'
  var body = typeof payload.body === 'string' ? payload.body : ''
  var options = { body: body, data: data }
  if (typeof payload.tag === 'string' && payload.tag) options.tag = payload.tag
  if (typeof data.at === 'number') options.timestamp = data.at
  event.waitUntil(self.registration.showNotification(title, options))
})

self.addEventListener('notificationclick', function (event) {
  event.notification.close()
  var data = event.notification.data && typeof event.notification.data === 'object'
    ? event.notification.data
    : {}
  var requested = typeof data.url === 'string' && data.url ? data.url : '/'
  var target = new URL(requested, self.location.origin).href
  event.waitUntil((async function () {
    var list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].url === target && typeof list[i].focus === 'function') {
        await list[i].focus()
        return
      }
    }
    if (list.length > 0) {
      try {
        await list[0].focus()
        return
      } catch (error) {
        // Fall through to opening a window.
      }
    }
    await self.clients.openWindow(target)
  })())
})
`;

// src/host/state.js
import fs from "node:fs";
import path from "node:path";
function defaults() {
  return {
    version: 1,
    settings: { keepAwake: true, notifier: true, zcodeOfficialRemoteUrl: "" },
    vapid: null,
    subscriptions: []
  };
}
function normalize(input) {
  const base = defaults();
  if (!input || typeof input !== "object" || Array.isArray(input)) return base;
  const state = { ...base, ...input };
  state.version = 1;
  state.settings = { ...base.settings, ...input.settings && typeof input.settings === "object" ? input.settings : {} };
  state.settings.keepAwake = state.settings.keepAwake !== false;
  state.settings.notifier = state.settings.notifier !== false;
  state.settings.zcodeOfficialRemoteUrl = typeof state.settings.zcodeOfficialRemoteUrl === "string" ? state.settings.zcodeOfficialRemoteUrl.trim() : "";
  if (input.vapid && typeof input.vapid === "object" && typeof input.vapid.publicKey === "string" && typeof input.vapid.privateKey === "string") {
    state.vapid = { publicKey: input.vapid.publicKey, privateKey: input.vapid.privateKey };
  } else {
    state.vapid = null;
  }
  state.subscriptions = Array.isArray(input.subscriptions) ? input.subscriptions.filter((sub) => sub && typeof sub.endpoint === "string" && sub.keys && typeof sub.keys.p256dh === "string" && typeof sub.keys.auth === "string") : [];
  return state;
}
function createStore({ dir, logger = console }) {
  fs.mkdirSync(dir, { recursive: true, mode: 448 });
  try {
    fs.chmodSync(dir, 448);
  } catch {
  }
  const file = path.join(dir, "state.json");
  let saved = 0;
  let state = load();
  function load() {
    if (!fs.existsSync(file)) {
      const fresh = defaults();
      write(fresh);
      return fresh;
    }
    try {
      return normalize(JSON.parse(fs.readFileSync(file, "utf8")));
    } catch (error) {
      try {
        const backup = `${file}.corrupt-${Date.now()}`;
        fs.renameSync(file, backup);
        logger.warn?.(`[mobile-companion] state file was unreadable; moved it to ${backup}`);
      } catch {
      }
      const fresh = defaults();
      write(fresh);
      return fresh;
    }
  }
  function write(next) {
    const tmp = `${file}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, `${JSON.stringify(next, null, 2)}
`, { mode: 384 });
    fs.renameSync(tmp, file);
    fs.chmodSync(file, 384);
    saved += 1;
  }
  return {
    path: file,
    /** @returns {ReturnType<typeof defaults>} a defensive copy */
    get() {
      return structuredClone(state);
    },
    /** Mutate a copy, persist it, and return the new copy. */
    update(mutator) {
      if (typeof mutator !== "function") throw new TypeError("store.update requires a function");
      const draft = structuredClone(state);
      mutator(draft);
      state = normalize(draft);
      write(state);
      return structuredClone(state);
    },
    get saved() {
      return saved;
    }
  };
}

// src/host/zcode-read.js
import fs2 from "node:fs";
import path2 from "node:path";
import { DatabaseSync } from "node:sqlite";
var TEXT_LIMIT = 2e4;
var TOOL_LIMIT = 4e3;
var ERROR_LIMIT = 4e3;
var SUMMARY_COLUMNS = "task_id, title, workspace_path, task_status, mode, model, updated_at";
var LIVE_TASK_FILTER = "COALESCE(deleted, 0) = 0 AND COALESCE(archived, 0) = 0";
function clampLimit(value, fallback, maximum) {
  const number = Number(value);
  if (!Number.isInteger(number) || number <= 0) return fallback;
  return Math.min(number, maximum);
}
function parseMaybeJson(value) {
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return void 0;
  }
}
function toDisplayText(value, limit) {
  if (value === void 0 || value === null) return { text: null, truncated: false };
  let text;
  if (typeof value === "string") {
    text = value;
  } else {
    try {
      text = JSON.stringify(value, null, 2);
    } catch {
      text = String(value);
    }
  }
  if (typeof text !== "string") text = String(value);
  if (text.length > limit) {
    return { text: `${text.slice(0, limit)}
\u2026`, truncated: true };
  }
  return { text, truncated: false };
}
function timestampOf(row, data) {
  if (Number.isFinite(row.time_created)) return row.time_created;
  if (Number.isFinite(row.ts)) return row.ts;
  const time = data?.time;
  if (Number.isFinite(time?.created)) return time.created;
  if (Number.isFinite(time?.start)) return time.start;
  return null;
}
function errorMessage(value) {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return "";
  if (typeof value.message === "string") return value.message;
  if (typeof value.data === "string") return value.data;
  if (value.data && typeof value.data === "object") {
    if (typeof value.data.message === "string") return value.data.message;
    if (typeof value.data.error?.message === "string") return value.data.error.message;
    try {
      return JSON.stringify(value.data, null, 2);
    } catch {
      return "";
    }
  }
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return "";
  }
}
function errorBlock(error) {
  if (!error) return null;
  const name = error && typeof error === "object" && typeof error.name === "string" && error.name ? error.name : "Error";
  const clipped = toDisplayText(errorMessage(error), ERROR_LIMIT);
  const block = { type: "error", name, message: clipped.text ?? "" };
  if (clipped.truncated) block.truncated = true;
  return block;
}
function toolBlock(data) {
  const state = data.state && typeof data.state === "object" ? data.state : {};
  const name = typeof data.tool === "string" && data.tool ? data.tool : typeof data.name === "string" && data.name ? data.name : "tool";
  const callId = typeof data.callID === "string" ? data.callID : typeof data.callId === "string" ? data.callId : null;
  const status = typeof state.status === "string" ? state.status : typeof data.status === "string" ? data.status : "unknown";
  const title = typeof state.title === "string" && state.title ? state.title : null;
  const input = toDisplayText(state.input, TOOL_LIMIT);
  const outputSource = state.output !== void 0 ? state.output : state.status === "error" ? state.error : void 0;
  const output = toDisplayText(outputSource, TOOL_LIMIT);
  const block = { type: "tool", name, callId, status, title, input: input.text, output: output.text };
  if (input.truncated || output.truncated) block.truncated = true;
  return block;
}
function partBlock(row) {
  if (!row || typeof row !== "object") return null;
  const data = parseMaybeJson(row.data);
  if (!data || typeof data !== "object") return null;
  if (data.type === "text") {
    if (typeof data.text !== "string" || data.text.length === 0) return null;
    const clipped = toDisplayText(data.text, TEXT_LIMIT);
    const block = { type: "text", text: clipped.text };
    if (clipped.truncated) block.truncated = true;
    return block;
  }
  if (data.type === "reasoning") {
    if (typeof data.text !== "string" || data.text.length === 0) return null;
    const clipped = toDisplayText(data.text, TEXT_LIMIT);
    const block = { type: "reasoning", text: clipped.text };
    if (clipped.truncated) block.truncated = true;
    return block;
  }
  if (data.type === "tool") return toolBlock(data);
  return null;
}
function normalizeTranscript(messages, parts) {
  const messageList = Array.isArray(messages) ? messages : [];
  const partList = Array.isArray(parts) ? parts : [];
  const partsByMessage = /* @__PURE__ */ new Map();
  partList.forEach((row, index) => {
    if (!row || typeof row !== "object") return;
    const messageId = row.message_id ?? row.messageId;
    if (typeof messageId !== "string" || messageId.length === 0) return;
    const sequence = Number.isFinite(row.sequence) ? row.sequence : index;
    let entries = partsByMessage.get(messageId);
    if (!entries) {
      entries = [];
      partsByMessage.set(messageId, entries);
    }
    entries.push({ row, sequence, index });
  });
  for (const entries of partsByMessage.values()) {
    entries.sort((left, right) => left.sequence - right.sequence || left.index - right.index);
  }
  const orderedMessages = messageList.map((row, index) => ({ row, index, sequence: Number.isFinite(row?.sequence) ? row.sequence : index })).sort((left, right) => left.sequence - right.sequence || left.index - right.index);
  const normalized = [];
  for (const entry of orderedMessages) {
    const row = entry.row;
    if (!row || typeof row !== "object" || typeof row.id !== "string" || row.id.length === 0) continue;
    const data = parseMaybeJson(row.data);
    if (!data || typeof data !== "object") continue;
    const blocks = [];
    for (const part of partsByMessage.get(row.id) ?? []) {
      const block = partBlock(part.row);
      if (block) blocks.push(block);
    }
    if (blocks.length === 0 && typeof data.text === "string" && data.text.length > 0) {
      const clipped = toDisplayText(data.text, TEXT_LIMIT);
      const block = { type: "text", text: clipped.text };
      if (clipped.truncated) block.truncated = true;
      blocks.push(block);
    }
    const error = errorBlock(data.error);
    if (error) blocks.push(error);
    if (blocks.length === 0) continue;
    normalized.push({
      id: row.id,
      role: typeof data.role === "string" && data.role ? data.role : typeof row.role === "string" && row.role ? row.role : "unknown",
      ts: timestampOf(row, data),
      blocks
    });
  }
  return normalized;
}
function normalizeSummary(row) {
  return {
    id: row.task_id,
    title: typeof row.title === "string" ? row.title : "",
    workspacePath: typeof row.workspace_path === "string" ? row.workspace_path : "",
    status: typeof row.task_status === "string" && row.task_status ? row.task_status : "idle",
    mode: typeof row.mode === "string" ? row.mode : "",
    model: typeof row.model === "string" ? row.model : "",
    updatedAt: Number.isFinite(row.updated_at) ? row.updated_at : null
  };
}
function openReadOnly(file) {
  const db = new DatabaseSync(file, { readOnly: true });
  try {
    db.exec("PRAGMA busy_timeout = 2000");
    db.exec("PRAGMA query_only = ON");
    return db;
  } catch (error) {
    db.close();
    throw error;
  }
}
function withDatabase(file, read) {
  const db = openReadOnly(file);
  try {
    return read(db);
  } finally {
    db.close();
  }
}
function createZcodeReader({ root, logger = console } = {}) {
  if (typeof root !== "string" || root.length === 0) throw new TypeError("ZCode root is required");
  void logger;
  const rootDir = path2.resolve(root);
  const tasksPath = path2.join(rootDir, "v2", "tasks-index.sqlite");
  const messagesPath = path2.join(rootDir, "cli", "db", "db.sqlite");
  function available() {
    try {
      return fs2.statSync(tasksPath).isFile() && fs2.statSync(messagesPath).isFile();
    } catch {
      return false;
    }
  }
  function listDesktopTasks({ limit = 20 } = {}) {
    if (!fs2.existsSync(tasksPath)) return [];
    const bounded = clampLimit(limit, 20, 100);
    return withDatabase(tasksPath, (db) => db.prepare(`
      SELECT ${SUMMARY_COLUMNS}
      FROM tasks
      WHERE ${LIVE_TASK_FILTER}
      ORDER BY COALESCE(updated_at, 0) DESC, task_id ASC
      LIMIT ?
    `).all(bounded).map(normalizeSummary));
  }
  function getDesktopTask({ id, limit = 200 } = {}) {
    if (typeof id !== "string" || id.length === 0) return null;
    if (!fs2.existsSync(tasksPath) || !fs2.existsSync(messagesPath)) return null;
    const taskRow = withDatabase(tasksPath, (db) => db.prepare(`
      SELECT ${SUMMARY_COLUMNS}
      FROM tasks
      WHERE task_id = ? AND ${LIVE_TASK_FILTER}
      LIMIT 1
    `).get(id));
    if (!taskRow) return null;
    const bounded = clampLimit(limit, 200, 500);
    return withDatabase(messagesPath, (db) => {
      const total = Number(db.prepare("SELECT COUNT(*) AS n FROM message WHERE session_id = ?").get(id)?.n ?? 0);
      const messageRows = db.prepare(`
        SELECT id, sequence, data, time_created
        FROM (
          SELECT id, sequence, data, time_created
          FROM message
          WHERE session_id = ?
          ORDER BY sequence DESC, id DESC
          LIMIT ?
        )
        ORDER BY sequence ASC, id ASC
      `).all(id, bounded);
      const messageIds = messageRows.map((row) => row.id).filter((value) => typeof value === "string" && value.length > 0);
      let partRows = [];
      if (messageIds.length > 0) {
        const placeholders = messageIds.map(() => "?").join(", ");
        partRows = db.prepare(`
          SELECT id, message_id, sequence, data
          FROM part
          WHERE message_id IN (${placeholders})
        `).all(...messageIds);
      }
      return {
        ...normalizeSummary(taskRow),
        messages: normalizeTranscript(messageRows, partRows),
        messageCount: total,
        truncated: total > messageRows.length
      };
    });
  }
  return { available, listDesktopTasks, getDesktopTask };
}

// src/host/zcode-watch.js
var TERMINAL = /* @__PURE__ */ new Set(["completed", "error"]);
var WAITING = /waiting|needs?[-_ ]?(?:input|approval|permission|user)|permission[-_ ]?required/i;
function normalizeStatus(status) {
  return typeof status === "string" && status.length > 0 ? status : "idle";
}
function isWaiting(status) {
  return typeof status === "string" && WAITING.test(status);
}
function bodyFor(status) {
  if (status === "completed") return "ZCode \u4EFB\u52A1\u5DF2\u5B8C\u6210";
  if (status === "error") return "ZCode \u4EFB\u52A1\u51FA\u9519";
  if (isWaiting(status)) return "ZCode \u4EFB\u52A1\u7B49\u5F85\u5904\u7406\uFF0C\u8BF7\u5728 ZCode Desktop \u6216\u5B98\u65B9\u8FDC\u7A0B\u63A7\u5236\u4E2D\u5904\u7406";
  return "ZCode \u4EFB\u52A1\u7B49\u5F85\u5904\u7406";
}
function notificationFor(task, status) {
  const title = typeof task.title === "string" && task.title.trim() !== "" ? task.title.trim() : "ZCode";
  return {
    title,
    body: bodyFor(status),
    tag: `zcode-${task.id}`,
    data: { kind: "zcode", taskId: task.id, status, at: Date.now() }
  };
}
function createDesktopTaskWatcher({
  reader,
  notify,
  intervalMs = 1e4,
  logger = console,
  autoStart = true
} = {}) {
  if (!reader || typeof reader.listDesktopTasks !== "function") {
    throw new TypeError("ZCode task watcher needs a reader");
  }
  if (typeof notify !== "function") throw new TypeError("ZCode task watcher needs notify");
  const interval = Number.isFinite(intervalMs) && intervalMs > 0 ? intervalMs : 1e4;
  const previous = /* @__PURE__ */ new Map();
  let timer = null;
  let polling = false;
  let readFailing = false;
  function dispatch(task, status) {
    try {
      const result = notify(notificationFor(task, status));
      if (result && typeof result.catch === "function") {
        result.catch((error) => {
          logger.warn?.(`[mobile-companion] ZCode task notification failed: ${error?.message ?? error}`);
        });
      }
    } catch (error) {
      logger.warn?.(`[mobile-companion] ZCode task notification failed: ${error?.message ?? error}`);
    }
  }
  async function pollOnce() {
    if (polling) return;
    polling = true;
    try {
      if (typeof reader.available === "function") {
        let available;
        try {
          available = reader.available();
        } catch (error) {
          if (!readFailing) logger.warn?.(`[mobile-companion] ZCode task watcher availability failed: ${error?.message ?? error}`);
          readFailing = true;
          return;
        }
        if (!available) return;
      }
      let tasks;
      try {
        tasks = await reader.listDesktopTasks({ limit: 100 });
      } catch (error) {
        if (!readFailing) logger.warn?.(`[mobile-companion] ZCode task watcher read failed: ${error?.message ?? error}`);
        readFailing = true;
        return;
      }
      if (readFailing) {
        logger.info?.("[mobile-companion] ZCode task watcher recovered");
        readFailing = false;
      }
      const next = /* @__PURE__ */ new Map();
      for (const task of Array.isArray(tasks) ? tasks : []) {
        if (!task || typeof task.id !== "string" || task.id.length === 0) continue;
        const status = normalizeStatus(task.status);
        next.set(task.id, status);
        const before = previous.get(task.id);
        if (before === void 0) continue;
        if (TERMINAL.has(status) && !TERMINAL.has(before) || isWaiting(status) && !isWaiting(before)) {
          dispatch(task, status);
        }
      }
      previous.clear();
      for (const [id, status] of next) previous.set(id, status);
    } finally {
      polling = false;
    }
  }
  function start() {
    if (timer !== null) return;
    void pollOnce();
    timer = setInterval(() => {
      void pollOnce();
    }, interval);
    timer.unref?.();
  }
  function stop() {
    if (timer === null) return;
    clearInterval(timer);
    timer = null;
  }
  if (autoStart) start();
  return { start, stop, pollOnce };
}

// src/host/zcode-tasks.js
import fs3 from "node:fs";
import os from "node:os";
import path3 from "node:path";
import { spawn } from "node:child_process";

// src/host/zcode-protocol.js
var DEFAULT_REQUEST_TIMEOUT_MS = 6e4;
var MAX_LINE_LENGTH = 16 * 1024 * 1024;
var MAX_STDERR_LENGTH = 8 * 1024;
function protocolError(message, code, data) {
  const error = new Error(message);
  if (code !== void 0) error.code = code;
  if (data !== void 0) error.data = data;
  return error;
}
function errorResponse(error) {
  const message = error instanceof Error ? error.message : String(error);
  const code = Number.isInteger(error?.code) ? error.code : -32603;
  return { code, message };
}
function createProtocolClient({
  spawnChild,
  logger = console,
  requestTimeoutMs = DEFAULT_REQUEST_TIMEOUT_MS
} = {}) {
  if (typeof spawnChild !== "function") throw new TypeError("spawnChild must be a function");
  const child = spawnChild();
  if (!child || !child.stdin || !child.stdout) throw new TypeError("spawnChild must return a child process");
  const timeout = Number.isFinite(requestTimeoutMs) && requestTimeoutMs > 0 ? requestTimeoutMs : DEFAULT_REQUEST_TIMEOUT_MS;
  const pendingRequests = /* @__PURE__ */ new Map();
  const queuedRequests = [];
  const queuedNotifications = [];
  let requestHandler = null;
  let notificationHandler = null;
  let exitHandler = null;
  let nextRequestId = 1;
  let buffer = "";
  let stderrText = "";
  let disposed = false;
  let settled = false;
  let exitInfo = null;
  function handleStreamError(name, error) {
    const normalized = error instanceof Error ? error : new Error(String(error));
    logger.warn?.(`[mobile-companion] ZCode app server ${name} error: ${normalized.message}`);
    settle({ error: normalized, stderr: stderrText });
  }
  function send(message) {
    if (disposed || settled) return false;
    try {
      if (typeof child.stdin.writable !== "boolean" || !child.stdin.writable) return false;
      child.stdin.write(`${JSON.stringify(message)}
`, (error) => {
        if (error) handleStreamError("stdin", error);
      });
      return true;
    } catch {
      return false;
    }
  }
  function sendResult(id, result) {
    send({ id, result: result === void 0 ? null : result });
  }
  function sendError(id, error) {
    send({ id, error: errorResponse(error) });
  }
  function rejectPending(error) {
    for (const [id, entry] of pendingRequests) {
      clearTimeout(entry.timer);
      pendingRequests.delete(id);
      entry.reject(error);
    }
  }
  function dispatchServerRequest(message) {
    if (!requestHandler) {
      queuedRequests.push(message);
      return;
    }
    Promise.resolve().then(() => requestHandler(message)).then(
      (result) => {
        if (!disposed && !settled) sendResult(message.id, result);
      },
      (error) => {
        if (!disposed && !settled) sendError(message.id, error);
      }
    );
  }
  function dispatchNotification(message) {
    if (!notificationHandler) {
      queuedNotifications.push(message);
      return;
    }
    try {
      notificationHandler(message);
    } catch (error) {
      logger.warn?.(`[mobile-companion] ZCode notification handler failed: ${error?.message ?? error}`);
    }
  }
  function handleLine(line) {
    if (line.length === 0) return;
    let message;
    try {
      message = JSON.parse(line);
    } catch {
      logger.warn?.("[mobile-companion] ZCode app server wrote an invalid protocol line");
      return;
    }
    if (!message || typeof message !== "object") return;
    if (typeof message.method === "string") {
      if (message.id !== void 0) dispatchServerRequest(message);
      else dispatchNotification(message);
      return;
    }
    if (message.id === void 0) return;
    const entry = pendingRequests.get(message.id);
    if (!entry) return;
    pendingRequests.delete(message.id);
    clearTimeout(entry.timer);
    if (message.error) {
      const error = protocolError(
        typeof message.error.message === "string" ? message.error.message : "ZCode protocol request failed",
        Number.isInteger(message.error.code) ? message.error.code : -32603,
        message.error.data
      );
      entry.reject(error);
      return;
    }
    entry.resolve(message.result);
  }
  function settle(info) {
    if (settled) return;
    settled = true;
    exitInfo = info;
    if (disposed) return;
    const exitError = info?.error ? protocolError(`ZCode app server error: ${info.error.message ?? info.error}`, "ZCODE_EXITED") : protocolError(
      `ZCode app server exited (code ${info?.code ?? "unknown"}${info?.signal ? `, signal ${info.signal}` : ""})`,
      "ZCODE_EXITED"
    );
    rejectPending(exitError);
    queuedRequests.splice(0);
    queuedNotifications.splice(0);
    if (exitHandler) {
      try {
        exitHandler(info);
      } catch (error) {
        logger.warn?.(`[mobile-companion] ZCode exit handler failed: ${error?.message ?? error}`);
      }
    }
  }
  child.stdout.setEncoding?.("utf8");
  child.stdin.on?.("error", (error) => handleStreamError("stdin", error));
  child.stdout.on?.("error", (error) => handleStreamError("stdout", error));
  child.stdout.on("data", (chunk) => {
    buffer += typeof chunk === "string" ? chunk : chunk.toString("utf8");
    if (buffer.length > MAX_LINE_LENGTH) {
      logger.warn?.("[mobile-companion] ZCode app server protocol line exceeded the size limit");
      buffer = "";
      return;
    }
    let newline;
    while ((newline = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, newline).replace(/\r$/, "");
      buffer = buffer.slice(newline + 1);
      handleLine(line);
    }
  });
  if (child.stderr) {
    child.stderr.setEncoding?.("utf8");
    child.stderr.on?.("error", (error) => handleStreamError("stderr", error));
    child.stderr.on("data", (chunk) => {
      stderrText += typeof chunk === "string" ? chunk : chunk.toString("utf8");
      if (stderrText.length > MAX_STDERR_LENGTH) stderrText = stderrText.slice(-MAX_STDERR_LENGTH);
    });
  }
  child.on("error", (error) => {
    settle({ error: error instanceof Error ? error : new Error(String(error)), stderr: stderrText });
  });
  child.on("exit", (code, signal) => {
    settle({ code, signal, stderr: stderrText });
  });
  function request(method, params, options = {}) {
    if (typeof method !== "string" || method.length === 0) {
      return Promise.reject(new TypeError("ZCode protocol method must be a non-empty string"));
    }
    if (disposed || settled) {
      return Promise.reject(protocolError("ZCode app server is not running", "ZCODE_CLOSED"));
    }
    const id = nextRequestId++;
    const timeoutMs = Number.isFinite(options.timeoutMs) && options.timeoutMs > 0 ? options.timeoutMs : timeout;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (!pendingRequests.has(id)) return;
        pendingRequests.delete(id);
        reject(protocolError(`ZCode request timed out: ${method}`, "ETIMEDOUT"));
      }, timeoutMs);
      pendingRequests.set(id, { resolve, reject, timer, method });
      const message = { id, method };
      if (params !== void 0) message.params = params;
      if (!send(message)) {
        pendingRequests.delete(id);
        clearTimeout(timer);
        reject(protocolError(`ZCode app server did not accept request: ${method}`, "ZCODE_CLOSED"));
      }
    });
  }
  function onRequest(handler) {
    if (typeof handler !== "function") throw new TypeError("request handler must be a function");
    requestHandler = handler;
    for (const message of queuedRequests.splice(0)) dispatchServerRequest(message);
  }
  function onNotification(handler) {
    if (typeof handler !== "function") throw new TypeError("notification handler must be a function");
    notificationHandler = handler;
    for (const message of queuedNotifications.splice(0)) dispatchNotification(message);
  }
  function onExit(handler) {
    if (typeof handler !== "function") throw new TypeError("exit handler must be a function");
    exitHandler = handler;
    if (settled) {
      queueMicrotask(() => {
        if (exitInfo) {
          try {
            handler(exitInfo);
          } catch (error) {
            logger.warn?.(`[mobile-companion] ZCode exit handler failed: ${error?.message ?? error}`);
          }
        }
      });
    }
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    rejectPending(protocolError("ZCode app server client was disposed", "ZCODE_CLOSED"));
    queuedRequests.splice(0);
    queuedNotifications.splice(0);
    try {
      child.stdin.end?.();
    } catch {
    }
    try {
      child.kill?.("SIGTERM");
    } catch {
    }
  }
  return {
    request,
    onRequest,
    onNotification,
    onExit,
    dispose,
    stderr: () => stderrText
  };
}

// src/host/zcode-tasks.js
var ALLOWED_MODES = /* @__PURE__ */ new Set(["build", "edit", "plan", "guarded", "yolo"]);
var DEFAULT_MODE = "build";
var TEXT_LIMIT2 = 2e4;
var TOOL_LIMIT2 = 4e3;
var ERROR_LIMIT2 = 4e3;
var MESSAGE_LIMIT = 200;
var MAX_CONTENT_LENGTH = 1e5;
var READ_TIMEOUT_MS = 1e4;
var REQUEST_TIMEOUT_MS = 6e4;
var RUNTIME_PREFERENCES = Object.freeze({
  nativeSearchEnhancementsEnabled: true,
  memoryEnabled: false,
  askUserQuestionAutoResolutionEnabled: false,
  modelContextBudgetStrategy: "preflight-v1"
});
function taskError(code, message, cause) {
  const error = new Error(message);
  error.code = code;
  if (cause !== void 0) error.cause = cause;
  return error;
}
function rpcError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}
function messageText(value) {
  if (value === void 0 || value === null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object" && typeof value.message === "string") return value.message;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}
function truncateMessage(value, limit = 600) {
  const text = messageText(value).trim();
  if (!text) return "";
  return text.length > limit ? `${text.slice(0, limit)}\u2026` : text;
}
function friendlyZcodeMessage(error, stage = "task") {
  const text = truncateMessage(error);
  if (/Select a model/i.test(text)) {
    return "ZCode \u672A\u9009\u5B9A\u6A21\u578B\u3002\u8BF7\u5148\u5728 ZCode Desktop \u6253\u5F00\u4E00\u4E2A\u4EFB\u52A1\u4EE5\u7EE7\u627F\u6A21\u578B\uFF0C\u6216\u5728 ZCode \u4E2D\u5B8C\u6210\u767B\u5F55\u540E\u91CD\u8BD5\u3002";
  }
  if (/Provider Registry 中不存在 Model/i.test(text)) {
    return "ZCode app-server \u65E0\u6CD5\u4F7F\u7528\u5F53\u524D\u8D26\u53F7\u6A21\u578B\u3002\u5373\u4F7F\u5DF2\u5B8C\u6210 `zcode login`\uFF0C\u5B83\u4ECD\u9700\u8981 ZCode Desktop Host \u63D0\u4F9B\u8D26\u53F7/\u8FD0\u884C\u65F6\u4F1A\u8BDD\u6388\u6743\uFF1B\u5F53\u524D\u624B\u673A\u4EFB\u52A1\u534F\u8BAE\u65E0\u6CD5\u63D0\u4F9B\u8BE5 Host \u6388\u6743\uFF0C\u624B\u673A\u65B0\u5EFA\u4EFB\u52A1\u6682\u4E0D\u53EF\u7528\u3002ZCode \u684C\u9762\u4F1A\u8BDD\u4ECD\u53EF\u5728\u672C\u9875\u53EA\u8BFB\u67E5\u770B\u3002";
  }
  if (/Provider runtime headers|requestProviderRuntimeHeaders|ZCode 账号授权/i.test(text)) {
    return "ZCode app-server \u9700\u8981 ZCode Desktop Host \u7684\u8D26\u53F7\u8FD0\u884C\u65F6\u6388\u6743\uFF1B\u5F53\u524D\u63D2\u4EF6\u65E0\u6CD5\u63D0\u4F9B\uFF0C\u624B\u673A\u65B0\u5EFA\u4EFB\u52A1\u6682\u4E0D\u53EF\u7528\u3002";
  }
  if (/not logged in|login required|请先登录|未登录/i.test(text)) {
    return "ZCode \u8D26\u53F7\u672A\u767B\u5F55\u3002\u8BF7\u5148\u5728 Mac \u4E0A\u8FD0\u884C `zcode login` \u5B8C\u6210 ZCode CLI \u767B\u5F55\u3002";
  }
  if (/A prompt is already running/i.test(text)) {
    return "\u8BE5 ZCode \u4EFB\u52A1\u4ECD\u5728\u8FD0\u884C\uFF0C\u8BF7\u7B49\u5F85\u5B8C\u6210\u6216\u5148\u505C\u6B62\u3002";
  }
  if (stage === "create") {
    return `\u65E0\u6CD5\u521B\u5EFA ZCode \u4EFB\u52A1\uFF1A${text || "ZCode App Server \u4E0D\u53EF\u7528"}`;
  }
  if (stage === "read") {
    return `\u5237\u65B0\u4F1A\u8BDD\u5931\u8D25\uFF1A${text || "\u672A\u77E5\u9519\u8BEF"}`;
  }
  if (stage === "send") {
    return text ? `\u65E0\u6CD5\u53D1\u9001\u6D88\u606F\uFF1A${text}` : "\u65E0\u6CD5\u53D1\u9001\u6D88\u606F\uFF1AZCode \u6CA1\u6709\u54CD\u5E94";
  }
  if (stage === "turn") {
    return text || "ZCode \u56DE\u5408\u5931\u8D25";
  }
  return text || "ZCode \u9519\u8BEF";
}
function safeNotifyLogger(logger, error) {
  try {
    const message = error instanceof Error ? error.message : String(error);
    logger?.warn?.("ZCode phone notification failed", { error: message });
  } catch {
  }
}
function clampLimit2(value, fallback, maximum) {
  const number = Number(value);
  if (!Number.isInteger(number) || number <= 0) return fallback;
  return Math.min(number, maximum);
}
function toDisplayText2(value, limit) {
  if (value === void 0 || value === null) return { text: null, truncated: false };
  let text;
  if (typeof value === "string") {
    text = value;
  } else {
    try {
      text = JSON.stringify(value, null, 2);
    } catch {
      text = String(value);
    }
  }
  if (typeof text !== "string") text = String(value);
  if (text.length > limit) {
    return { text: `${text.slice(0, limit)}
\u2026`, truncated: true };
  }
  return { text, truncated: false };
}
function errorMessage2(value) {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return "";
  if (typeof value.message === "string") return value.message;
  if (typeof value.data === "string") return value.data;
  if (value.data && typeof value.data === "object") {
    if (typeof value.data.message === "string") return value.data.message;
    if (typeof value.data.error?.message === "string") return value.data.error.message;
    try {
      return JSON.stringify(value.data, null, 2);
    } catch {
      return "";
    }
  }
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return "";
  }
}
function errorBlock2(error) {
  if (!error) return null;
  const type = error && typeof error === "object" && typeof error.type === "string" && error.type ? error.type : error && typeof error === "object" && typeof error.name === "string" && error.name ? error.name : "Error";
  const clipped = toDisplayText2(errorMessage2(error), ERROR_LIMIT2);
  const block = { type: "error", name: type, message: clipped.text ?? "" };
  if (clipped.truncated) block.truncated = true;
  return block;
}
function toolBlock2(part) {
  const state = part.state && typeof part.state === "object" ? part.state : {};
  const name = typeof part.tool === "string" && part.tool ? part.tool : typeof part.name === "string" && part.name ? part.name : "tool";
  const callId = typeof part.callID === "string" ? part.callID : typeof part.callId === "string" ? part.callId : null;
  const status = typeof state.status === "string" ? state.status : "unknown";
  const title = typeof state.title === "string" && state.title ? state.title : null;
  const input = toDisplayText2(state.input, TOOL_LIMIT2);
  const outputSource = state.output !== void 0 ? state.output : state.status === "error" ? state.error : void 0;
  const output = toDisplayText2(outputSource, TOOL_LIMIT2);
  const block = { type: "tool", name, callId, status, title, input: input.text, output: output.text };
  if (input.truncated || output.truncated) block.truncated = true;
  return block;
}
function normalizeSessionMessages(messages) {
  const list = Array.isArray(messages) ? messages : [];
  const normalized = [];
  for (const message of list) {
    if (!message || typeof message !== "object") continue;
    const info = message.info && typeof message.info === "object" ? message.info : null;
    if (!info) continue;
    const id = typeof info.messageId === "string" && info.messageId ? info.messageId : typeof message.id === "string" && message.id ? message.id : null;
    if (!id) continue;
    const blocks = [];
    const parts = Array.isArray(message.parts) ? message.parts : [];
    for (const part of parts) {
      if (!part || typeof part !== "object") continue;
      if (part.type === "text") {
        if (typeof part.text !== "string" || part.text.length === 0) continue;
        const clipped = toDisplayText2(part.text, TEXT_LIMIT2);
        const block = { type: "text", text: clipped.text };
        if (clipped.truncated) block.truncated = true;
        blocks.push(block);
      } else if (part.type === "reasoning") {
        if (typeof part.text !== "string" || part.text.length === 0) continue;
        const clipped = toDisplayText2(part.text, TEXT_LIMIT2);
        const block = { type: "reasoning", text: clipped.text };
        if (clipped.truncated) block.truncated = true;
        blocks.push(block);
      } else if (part.type === "tool") {
        blocks.push(toolBlock2(part));
      }
    }
    const error = errorBlock2(info.error);
    if (error) blocks.push(error);
    if (blocks.length === 0) continue;
    const time = info.time && typeof info.time === "object" ? info.time : {};
    const ts = Number.isFinite(time.created) ? time.created : Number.isFinite(time.start) ? time.start : null;
    normalized.push({
      id,
      role: typeof info.role === "string" && info.role ? info.role : "unknown",
      ts,
      blocks
    });
  }
  return normalized;
}
function parseModelSelection(value) {
  if (typeof value === "string") {
    const trimmed = value.trim();
    const slash = trimmed.lastIndexOf("/");
    if (slash <= 0 || slash === trimmed.length - 1) return null;
    return { providerId: trimmed.slice(0, slash), modelId: trimmed.slice(slash + 1) };
  }
  if (!value || typeof value !== "object") return null;
  if (typeof value.providerId !== "string" || !value.providerId) return null;
  if (typeof value.modelId !== "string" || !value.modelId) return null;
  const selection = { providerId: value.providerId, modelId: value.modelId };
  if (value.options && typeof value.options === "object" && !Array.isArray(value.options)) {
    selection.options = value.options;
  }
  return selection;
}
function modelName(selection) {
  return selection ? `${selection.providerId}/${selection.modelId}` : null;
}
function normalizeWorkspaces(value) {
  const list = Array.isArray(value) ? value : [];
  const workspaces = [];
  const seen = /* @__PURE__ */ new Set();
  for (const entry of list) {
    if (!entry || typeof entry !== "object") continue;
    const workspacePath = typeof entry.path === "string" ? entry.path : typeof entry.workspacePath === "string" ? entry.workspacePath : "";
    if (!workspacePath || seen.has(workspacePath)) continue;
    seen.add(workspacePath);
    const label = typeof entry.label === "string" && entry.label || typeof entry.title === "string" && entry.title || typeof entry.name === "string" && entry.name || path3.basename(workspacePath) || workspacePath;
    const source = typeof entry.source === "string" && entry.source ? entry.source : "dsh";
    workspaces.push({ label, path: workspacePath, source });
  }
  return workspaces;
}
function provisionalTitle(content) {
  const line = content.trim().split(/\r?\n/, 1)[0].trim();
  return (line || "ZCode \u4EFB\u52A1").slice(0, 80);
}
function isFile(file) {
  try {
    return fs3.statSync(file).isFile();
  } catch {
    return false;
  }
}
function expandPath(value, env) {
  if (value === "~") return env.HOME || os.homedir();
  if (value.startsWith("~/")) return path3.join(env.HOME || os.homedir(), value.slice(2));
  return path3.resolve(value);
}
function findActiveProviderConfig(zcodeRoot) {
  const root = path3.join(zcodeRoot, "v2", "runtime", "provider");
  const stack = [{ dir: root, depth: 0 }];
  let newest = null;
  while (stack.length > 0) {
    const { dir, depth } = stack.pop();
    let entries;
    try {
      entries = fs3.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const file = path3.join(dir, entry.name);
      if (entry.isFile() && entry.name === "zcode-builtin.json") {
        try {
          const mtime = fs3.statSync(file).mtimeMs;
          if (!newest || mtime > newest.mtime) newest = { file, mtime };
        } catch {
        }
      } else if (entry.isDirectory() && depth < 5) {
        stack.push({ dir: file, depth: depth + 1 });
      }
    }
  }
  return newest ? newest.file : null;
}
function resolveZcodeRuntime({ config = {}, zcodeRoot, env = process.env } = {}) {
  const baseEnv = env && typeof env === "object" ? env : process.env;
  const home = baseEnv.HOME || os.homedir();
  const rootSetting = typeof zcodeRoot === "string" && zcodeRoot ? zcodeRoot : typeof config.zcodeRoot === "string" && config.zcodeRoot ? config.zcodeRoot : path3.join(home, ".zcode");
  const zcodeRootPath = expandPath(rootSetting, baseEnv);
  const appPath = expandPath(
    typeof config.zcodeApp === "string" && config.zcodeApp ? config.zcodeApp : "/Applications/ZCode.app",
    baseEnv
  );
  const cliPath = expandPath(
    typeof config.zcodeCli === "string" && config.zcodeCli ? config.zcodeCli : path3.join(appPath, "Contents", "Resources", "glm", "zcode.cjs"),
    baseEnv
  );
  const runtimePath = expandPath(
    typeof config.zcodeRuntime === "string" && config.zcodeRuntime ? config.zcodeRuntime : path3.join(appPath, "Contents", "Frameworks", "ZCode Helper.app", "Contents", "MacOS", "ZCode Helper"),
    baseEnv
  );
  const base = {
    appPath,
    cliPath,
    runtimePath,
    zcodeRoot: zcodeRootPath,
    activeProviderConfigPath: null,
    bundledProviderConfigPath: null,
    appVersion: null,
    env: {}
  };
  if (!isFile(cliPath)) {
    return {
      ...base,
      available: false,
      unavailableReason: "\u672A\u627E\u5230 ZCode CLI\u3002\u8BF7\u786E\u8BA4\u5DF2\u5B89\u88C5 ZCode\uFF0C\u6216\u5728\u624B\u673A\u8BBF\u95EE\u63D2\u4EF6\u914D\u7F6E\u4E2D\u8BBE\u7F6E zcodeApp/zcodeCli\u3002"
    };
  }
  if (!isFile(runtimePath)) {
    return {
      ...base,
      available: false,
      unavailableReason: "\u672A\u627E\u5230 ZCode \u7684 Node \u8FD0\u884C\u65F6\u3002\u8BF7\u786E\u8BA4\u5DF2\u5B89\u88C5 ZCode\uFF0C\u6216\u5728\u624B\u673A\u8BBF\u95EE\u63D2\u4EF6\u914D\u7F6E\u4E2D\u8BBE\u7F6E zcodeRuntime\u3002"
    };
  }
  const activeProviderConfigPath = typeof config.zcodeActiveProviderConfig === "string" && config.zcodeActiveProviderConfig ? expandPath(config.zcodeActiveProviderConfig, baseEnv) : findActiveProviderConfig(zcodeRootPath);
  const bundledCandidates = [
    typeof config.zcodeProviderConfig === "string" && config.zcodeProviderConfig ? expandPath(config.zcodeProviderConfig, baseEnv) : null,
    path3.join(appPath, "Contents", "Resources", "config", "provider", "zcode-builtin.json"),
    path3.join(appPath, "Contents", "Resources", "glm", "provider", "zcode-builtin.json")
  ].filter(Boolean);
  const bundledProviderConfigPath = bundledCandidates.find(isFile) || null;
  const appVersion = typeof config.zcodeVersion === "string" && config.zcodeVersion ? config.zcodeVersion : activeProviderConfigPath ? path3.basename(path3.dirname(path3.dirname(activeProviderConfigPath))) : typeof baseEnv.ZCODE_APP_VERSION === "string" && baseEnv.ZCODE_APP_VERSION ? baseEnv.ZCODE_APP_VERSION : null;
  const baseUrl = typeof config.zcodeBaseUrl === "string" && config.zcodeBaseUrl ? config.zcodeBaseUrl : typeof baseEnv.ZCODE_BASE_URL === "string" && baseEnv.ZCODE_BASE_URL ? baseEnv.ZCODE_BASE_URL : "https://zcode.z.ai";
  const personalProviderConfigPath = path3.join(zcodeRootPath, "v2", "provider_config.json");
  const providerEnv = {
    ZCODE_BASE_URL: baseUrl,
    ZCODE_ENV: typeof config.zcodeEnv === "string" && config.zcodeEnv ? config.zcodeEnv : baseEnv.ZCODE_ENV || "production",
    ZCODE_RUNTIME_ENV: typeof config.zcodeRuntimeEnv === "string" && config.zcodeRuntimeEnv ? config.zcodeRuntimeEnv : baseEnv.ZCODE_RUNTIME_ENV || "production",
    ZCODE_PERSONAL_PROVIDER_CONFIG_FILE: personalProviderConfigPath,
    ...appVersion ? { ZCODE_APP_VERSION: appVersion } : {},
    ...activeProviderConfigPath ? { ZCODE_BUILTIN_PROVIDER_CONFIG_FILE: activeProviderConfigPath } : {},
    ...bundledProviderConfigPath ? { ZCODE_BUILTIN_PROVIDER_BUNDLED_CONFIG_FILE: bundledProviderConfigPath } : {}
  };
  return {
    ...base,
    available: true,
    unavailableReason: null,
    activeProviderConfigPath,
    bundledProviderConfigPath,
    appVersion,
    env: providerEnv
  };
}
function createZcodeProtocolFactory({ runtime, env = process.env, logger = console } = {}) {
  if (!runtime || runtime.available !== true) {
    throw new Error(runtime?.unavailableReason || "ZCode runtime is unavailable");
  }
  return function protocolFactory(context) {
    const workspacePath = context && context.workspace && typeof context.workspace.path === "string" ? context.workspace.path : "";
    if (!workspacePath) throw new Error("ZCode task requires a workspace directory");
    return createProtocolClient({
      spawnChild: () => spawn(
        runtime.runtimePath,
        [runtime.cliPath, "app-server", "--stdio", "--surface", "terminal", "--cwd", workspacePath],
        {
          cwd: workspacePath,
          env: {
            ...env,
            ...runtime.env,
            ELECTRON_RUN_AS_NODE: "1"
          },
          stdio: ["pipe", "pipe", "pipe"]
        }
      ),
      logger
    });
  };
}
function sessionOf(snapshot) {
  const session = snapshot && typeof snapshot === "object" && snapshot.session;
  return session && typeof session === "object" ? session : null;
}
function publicPermission(pending) {
  return {
    requestId: pending.requestId,
    toolCallId: pending.toolCallId,
    toolName: pending.toolName,
    reason: pending.reason,
    riskLevel: pending.riskLevel,
    input: pending.input,
    options: pending.options
  };
}
function publicUserInput(pending) {
  return {
    requestId: pending.requestId,
    prompt: pending.prompt,
    questions: pending.questions,
    input: pending.input,
    schema: pending.schema
  };
}
function createTaskManager(options = {}) {
  const {
    protocolFactory,
    workspaces = async () => [],
    logger = console,
    notify = async () => ({ sent: 0 }),
    available = true,
    unavailableReason = null,
    resolveModel = null,
    messageLimit = MESSAGE_LIMIT,
    maxContentLength = MAX_CONTENT_LENGTH,
    readTimeoutMs = READ_TIMEOUT_MS
  } = options;
  const tasks = /* @__PURE__ */ new Map();
  let disposed = false;
  const activeMessageLimit = clampLimit2(messageLimit, MESSAGE_LIMIT, 500);
  function isAvailable() {
    return available !== false && !disposed;
  }
  async function loadWorkspaces() {
    const value = typeof workspaces === "function" ? await workspaces() : workspaces;
    return normalizeWorkspaces(value);
  }
  function deliverNotify(payload) {
    if (typeof notify !== "function") return;
    try {
      const result = notify(payload);
      if (result && typeof result.catch === "function") {
        result.catch((error) => safeNotifyLogger(logger, error));
      }
    } catch (error) {
      safeNotifyLogger(logger, error);
    }
  }
  function fireNotify(task, status) {
    deliverNotify({
      title: task.title && task.title.trim() ? task.title.trim() : "ZCode",
      body: status === "completed" ? "ZCode \u624B\u673A\u4EFB\u52A1\u5DF2\u5B8C\u6210" : "ZCode \u624B\u673A\u4EFB\u52A1\u51FA\u9519",
      tag: `zcode-phone-${task.id}`,
      data: {
        kind: "zcode-phone",
        taskId: task.id,
        status,
        at: Date.now()
      }
    });
  }
  function fireAttention(task, kind) {
    deliverNotify({
      title: task.title && task.title.trim() ? task.title.trim() : "ZCode",
      body: kind === "permission" ? "ZCode \u624B\u673A\u4EFB\u52A1\u9700\u8981\u5BA1\u6279" : "ZCode \u624B\u673A\u4EFB\u52A1\u9700\u8981\u4F60\u56DE\u7B54",
      tag: `zcode-phone-${task.id}`,
      data: {
        kind: "zcode-phone",
        taskId: task.id,
        status: "waiting",
        attention: kind,
        at: Date.now()
      }
    });
  }
  function clearPending(task) {
    task.pendingPermissions = [];
    task.pendingUserInputs = [];
  }
  function canSendTask(task) {
    return isAvailable() && task.ready && !task.protocolClosed && !task.turnActive && task.pendingPermissions.length === 0 && task.pendingUserInputs.length === 0;
  }
  function canStopTask(task) {
    return isAvailable() && task.ready && !task.protocolClosed && (task.turnActive || task.pendingPermissions.length > 0 || task.pendingUserInputs.length > 0 || task.status === "running" || task.status === "waiting");
  }
  function detailFor(task) {
    return {
      id: task.id,
      status: task.status,
      title: task.title,
      workspacePath: task.workspacePath,
      workspaceLabel: task.workspaceLabel,
      mode: task.mode,
      model: task.model,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
      error: task.error,
      syncError: task.syncError,
      messages: task.messages,
      pendingPermissions: task.pendingPermissions.map(publicPermission),
      pendingUserInputs: task.pendingUserInputs.map(publicUserInput),
      canSend: canSendTask(task),
      canStop: canStopTask(task),
      protocolClosed: task.protocolClosed
    };
  }
  function summaryFor(task) {
    return {
      id: task.id,
      status: task.status,
      title: task.title,
      workspacePath: task.workspacePath,
      workspaceLabel: task.workspaceLabel,
      mode: task.mode,
      model: task.model,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
      pendingPermissionCount: task.pendingPermissions.length,
      pendingUserInputCount: task.pendingUserInputs.length
    };
  }
  function applySnapshot(task, snapshot) {
    if (!snapshot || typeof snapshot !== "object") return;
    const session = sessionOf(snapshot);
    if (session) {
      if (typeof session.title === "string" && session.title) {
        task.title = session.title;
      }
      if (typeof session.mode === "string" && session.mode) task.mode = session.mode;
      if (session.workspace && typeof session.workspace.workspacePath === "string" && session.workspace.workspacePath) {
        task.workspacePath = session.workspace.workspacePath;
      }
      const selection = parseModelSelection(session.model);
      if (selection) {
        task.modelSelection = selection;
        task.model = modelName(selection);
      }
      if (Number.isFinite(session.createdAt)) task.createdAt = session.createdAt;
      if (Number.isFinite(session.updatedAt) && session.updatedAt > task.updatedAt) {
        task.updatedAt = session.updatedAt;
      }
    }
    if (Array.isArray(snapshot.messages)) {
      task.messages = normalizeSessionMessages(snapshot.messages);
    }
  }
  function updateWaitingStatus(task) {
    if (task.pendingPermissions.length > 0 || task.pendingUserInputs.length > 0) {
      task.status = "waiting";
    } else if (task.turnActive) {
      task.status = "running";
    } else if (task.status === "waiting") {
      task.status = "idle";
    }
  }
  async function handleServerRequest(context, message) {
    const method = message && typeof message.method === "string" ? message.method : "";
    const params = message && message.params && typeof message.params === "object" ? message.params : {};
    if (method === "session/requestRuntimePreferences") {
      return { ...RUNTIME_PREFERENCES };
    }
    if (method === "interaction/requestProviderRuntimeHeaders") {
      return {
        headersApplied: false,
        errorMessage: "ZCode app-server \u9700\u8981 ZCode Desktop Host \u7684\u8D26\u53F7\u8FD0\u884C\u65F6\u6388\u6743\uFF1B\u5F53\u524D\u63D2\u4EF6\u65E0\u6CD5\u63D0\u4F9B\uFF0C\u624B\u673A\u65B0\u5EFA\u4EFB\u52A1\u6682\u4E0D\u53EF\u7528\u3002"
      };
    }
    if (method === "interaction/requestOfficialMcpAuthHeaders") {
      return { ok: false, reason: "official_auth_unavailable" };
    }
    if (method !== "interaction/requestPermission" && method !== "interaction/requestUserInput") {
      throw rpcError(-32601, `Unsupported ZCode server request: ${method || "unknown"}`);
    }
    const task = context.task;
    if (!task) throw rpcError(-32e3, "ZCode task is not ready for an interaction");
    const requestId = String(params.requestId ?? message.id ?? "");
    if (!requestId) throw rpcError(-32602, "ZCode interaction is missing a request id");
    if (task.pendingPermissions.some((item) => item.requestId === requestId) || task.pendingUserInputs.some((item) => item.requestId === requestId)) {
      throw rpcError(-32602, "ZCode interaction request id is already pending");
    }
    if (method === "interaction/requestPermission") {
      if (!Array.isArray(params.options) || params.options.length === 0) {
        throw rpcError(-32602, "ZCode permission request has no options");
      }
      const rawOptions = [];
      const optionsView = [];
      for (const option of params.options) {
        if (!option || typeof option !== "object" || typeof option.optionId !== "string" || !option.optionId) {
          throw rpcError(-32602, "ZCode permission option is invalid");
        }
        if (!option.response || typeof option.response !== "object") {
          throw rpcError(-32602, "ZCode permission option has no response");
        }
        rawOptions.push(option);
        optionsView.push({
          optionId: option.optionId,
          kind: typeof option.kind === "string" ? option.kind : "",
          name: typeof option.name === "string" && option.name ? option.name : option.optionId,
          description: typeof option.description === "string" ? option.description : ""
        });
      }
      const clipped = toDisplayText2(params.input, TOOL_LIMIT2);
      let resolve2;
      const promise2 = new Promise((done) => {
        resolve2 = done;
      });
      const pending2 = {
        requestId,
        envelopeId: message.id,
        toolCallId: typeof params.toolCallId === "string" ? params.toolCallId : null,
        toolName: typeof params.toolName === "string" && params.toolName ? params.toolName : "tool",
        reason: typeof params.reason === "string" ? params.reason : "",
        riskLevel: typeof params.riskLevel === "string" ? params.riskLevel : "",
        input: clipped.text,
        options: optionsView,
        rawOptions,
        resolve: resolve2
      };
      task.pendingPermissions.push(pending2);
      task.status = "waiting";
      task.updatedAt = Date.now();
      if (!task.notifiedInteractions.has(requestId)) {
        task.notifiedInteractions.add(requestId);
        fireAttention(task, "permission");
      }
      return promise2;
    }
    const clippedInput = toDisplayText2(params.input, TOOL_LIMIT2);
    let resolve;
    const promise = new Promise((done) => {
      resolve = done;
    });
    const questions = Array.isArray(params.questions) ? params.questions : [];
    const pending = {
      requestId,
      envelopeId: message.id,
      prompt: typeof params.prompt === "string" ? params.prompt : "",
      questions,
      input: clippedInput.text,
      schema: params.schema,
      resolve
    };
    task.pendingUserInputs.push(pending);
    task.status = "waiting";
    task.updatedAt = Date.now();
    if (!task.notifiedInteractions.has(requestId)) {
      task.notifiedInteractions.add(requestId);
      fireAttention(task, "question");
    }
    return promise;
  }
  function resolveInteraction(task, requestId, action) {
    const permissionIndex = task.pendingPermissions.findIndex((item) => item.requestId === requestId);
    if (permissionIndex !== -1) {
      const [pending] = task.pendingPermissions.splice(permissionIndex, 1);
      pending.resolve(action);
      updateWaitingStatus(task);
      task.updatedAt = Date.now();
      return true;
    }
    const inputIndex = task.pendingUserInputs.findIndex((item) => item.requestId === requestId);
    if (inputIndex !== -1) {
      const [pending] = task.pendingUserInputs.splice(inputIndex, 1);
      pending.resolve(action);
      updateWaitingStatus(task);
      task.updatedAt = Date.now();
      return true;
    }
    return false;
  }
  function dropInteraction(task, requestId) {
    let changed = false;
    if (typeof requestId === "string" && requestId) {
      const permissionBefore = task.pendingPermissions.length;
      task.pendingPermissions = task.pendingPermissions.filter((item) => item.requestId !== requestId);
      const inputBefore = task.pendingUserInputs.length;
      task.pendingUserInputs = task.pendingUserInputs.filter((item) => item.requestId !== requestId);
      changed = permissionBefore !== task.pendingPermissions.length || inputBefore !== task.pendingUserInputs.length;
    }
    if (changed) {
      updateWaitingStatus(task);
      task.updatedAt = Date.now();
    }
  }
  function handleTaskEvent(task, event) {
    if (!event || typeof event.type !== "string") return;
    if (Number.isFinite(event.timestamp)) task.updatedAt = event.timestamp;
    else task.updatedAt = Date.now();
    if (event.type === "turn.started") {
      task.turnActive = true;
      task.activeTurnId = typeof event.turnId === "string" ? event.turnId : null;
      task.hadTurn = true;
      task.terminalNotified = false;
      task.error = null;
      updateWaitingStatus(task);
    } else if (event.type === "session.titleUpdated") {
      const title = event.payload && event.payload.title;
      if (typeof title === "string" && title) {
        task.title = title;
      }
    } else if (event.type === "turn.completed") {
      const resultType = event.payload && typeof event.payload.resultType === "string" ? event.payload.resultType : "success";
      task.turnActive = false;
      task.activeTurnId = null;
      clearPending(task);
      if (resultType === "cancelled" || task.stopRequested) {
        task.status = "cancelled";
      } else if (resultType === "success") {
        task.status = "completed";
        if (!task.terminalNotified) fireNotify(task, "completed");
      } else {
        task.status = "error";
        task.error = `ZCode \u56DE\u5408\u672A\u6B63\u5E38\u5B8C\u6210\uFF08${resultType}\uFF09`;
        if (!task.terminalNotified) fireNotify(task, "error");
      }
      task.terminalNotified = true;
    } else if (event.type === "turn.failed") {
      task.turnActive = false;
      task.activeTurnId = null;
      clearPending(task);
      if (task.stopRequested) {
        task.status = "cancelled";
        task.error = null;
      } else {
        task.status = "error";
        task.error = friendlyZcodeMessage(event.payload?.error, "turn");
        if (!task.terminalNotified) fireNotify(task, "error");
      }
      task.terminalNotified = true;
    } else if (event.type === "permission.resolved" || event.type === "userInput.resolved") {
      const requestId = event.payload && typeof event.payload.requestId === "string" ? event.payload.requestId : null;
      if (requestId) dropInteraction(task, requestId);
    } else if (event.type === "session.closed") {
      if (!task.protocolClosed) {
        task.protocolClosed = true;
        task.turnActive = false;
        task.activeTurnId = null;
        clearPending(task);
        const stopped = task.stopRequested;
        const reason = event.payload && typeof event.payload.reason === "string" ? event.payload.reason : "";
        task.status = stopped ? "cancelled" : "error";
        task.error = stopped ? null : reason ? `ZCode \u4F1A\u8BDD\u5DF2\u5173\u95ED\uFF1A${reason}` : "ZCode \u4F1A\u8BDD\u5DF2\u5173\u95ED\u3002";
        if (!stopped && !task.terminalNotified && task.hadTurn) {
          fireNotify(task, "error");
          task.terminalNotified = true;
        }
        if (stopped) task.terminalNotified = true;
        if (task.context) {
          task.context.disposing = true;
          try {
            task.context.client?.dispose?.();
          } catch {
          }
        }
      }
    }
  }
  function handleNotification(context, message) {
    if (!message || message.method !== "session/event") return;
    if (context.disposing) return;
    const task = context.task;
    if (!task) return;
    const params = message.params && typeof message.params === "object" ? message.params : {};
    if (typeof params.sessionId === "string" && params.sessionId && params.sessionId !== task.sessionId) return;
    handleTaskEvent(task, params);
  }
  function handleExit(context, info) {
    if (context.disposing) return;
    if (context.creating) {
      context.exitInfo = info;
      return;
    }
    const task = context.task;
    if (!task || task.protocolClosed || disposed) return;
    const wasActive = task.turnActive || task.pendingPermissions.length > 0 || task.pendingUserInputs.length > 0;
    clearPending(task);
    task.protocolClosed = true;
    task.turnActive = false;
    task.activeTurnId = null;
    const stopped = task.stopRequested;
    task.status = stopped ? "cancelled" : "error";
    const code = info && info.code !== void 0 && info.code !== null ? `\uFF08exit ${info.code}\uFF09` : "";
    task.error = stopped ? null : `ZCode App Server \u8FDB\u7A0B\u5DF2\u9000\u51FA${code}\u3002`;
    task.updatedAt = Date.now();
    if (!stopped && !task.terminalNotified && (wasActive || task.hadTurn)) {
      fireNotify(task, "error");
      task.terminalNotified = true;
    }
    if (stopped) task.terminalNotified = true;
  }
  async function getTask(id) {
    const task = tasks.get(id);
    if (!task) throw taskError("ZCODE_TASK_NOT_FOUND", "ZCode \u4EFB\u52A1\u4E0D\u5B58\u5728\u6216\u5DF2\u8FC7\u671F\u3002");
    if (!task.protocolClosed && task.context && !task.context.disposing && !disposed) {
      if (!task.readInFlight) {
        task.readInFlight = (async () => {
          try {
            const snapshot = await task.context.client.request("session/read", {
              sessionId: task.sessionId,
              deliveryKind: "web-remote-replayable",
              messageLimit: activeMessageLimit
            }, { timeoutMs: readTimeoutMs });
            if (task.context.task === task && !task.protocolClosed) {
              applySnapshot(task, snapshot);
              task.syncError = null;
            }
          } catch (error) {
            if (task.context.task === task && !task.protocolClosed) {
              task.syncError = friendlyZcodeMessage(error, "read");
            }
          } finally {
            task.readInFlight = null;
          }
        })();
      }
      await task.readInFlight;
    }
    return detailFor(task);
  }
  async function create(input) {
    if (!isAvailable()) {
      throw taskError("ZCODE_TASK_UNAVAILABLE", unavailableReason || "ZCode \u624B\u673A\u4EFB\u52A1\u4E0D\u53EF\u7528\u3002");
    }
    if (typeof protocolFactory !== "function") {
      throw taskError("ZCODE_TASK_UNAVAILABLE", "ZCode \u624B\u673A\u4EFB\u52A1\u672A\u914D\u7F6E\u3002");
    }
    const request = input && typeof input === "object" ? input : {};
    const mode = request.mode === void 0 || request.mode === null || request.mode === "" ? DEFAULT_MODE : request.mode;
    if (typeof mode !== "string" || !ALLOWED_MODES.has(mode)) {
      throw taskError("ZCODE_TASK_INVALID", "ZCode \u4EFB\u52A1\u6A21\u5F0F\u65E0\u6548\u3002");
    }
    if (typeof request.workspacePath !== "string" || !request.workspacePath) {
      throw taskError("ZCODE_TASK_INVALID", "\u8BF7\u9009\u62E9\u5DE5\u4F5C\u533A\u3002");
    }
    let workspaceList;
    try {
      workspaceList = await loadWorkspaces();
    } catch (error) {
      throw taskError("ZCODE_TASK_BACKEND", `\u8BFB\u53D6\u5DE5\u4F5C\u533A\u5931\u8D25\uFF1A${truncateMessage(error) || "\u672A\u77E5\u9519\u8BEF"}`, error);
    }
    const workspace = workspaceList.find((item) => item.path === request.workspacePath);
    if (!workspace) {
      throw taskError("ZCODE_TASK_INVALID", "\u6240\u9009\u5DE5\u4F5C\u533A\u5DF2\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002");
    }
    let modelSelection = parseModelSelection(options.model);
    if (typeof resolveModel === "function") {
      try {
        const resolved = await resolveModel();
        const parsed = parseModelSelection(resolved);
        if (parsed) modelSelection = parsed;
      } catch (error) {
        logger?.warn?.("ZCode phone model resolution failed", { error: truncateMessage(error) });
      }
    }
    if (!modelSelection) {
      throw taskError(
        "ZCODE_TASK_MODEL_REQUIRED",
        "\u672A\u627E\u5230\u53EF\u7528\u7684 ZCode \u6A21\u578B\u3002\u8BF7\u5148\u5728 ZCode Desktop \u6253\u5F00\u4E00\u4E2A\u4EFB\u52A1\u4EE5\u7EE7\u627F\u6A21\u578B\uFF0C\u6216\u5728 ZCode \u4E2D\u5B8C\u6210\u767B\u5F55\u5E76\u9009\u62E9\u6A21\u578B\u540E\u91CD\u8BD5\u3002"
      );
    }
    let client;
    try {
      client = await protocolFactory({ workspace: { ...workspace }, mode, model: modelSelection });
    } catch (error) {
      throw taskError("ZCODE_TASK_BACKEND", friendlyZcodeMessage(error, "create"), error);
    }
    if (!client) {
      throw taskError("ZCODE_TASK_BACKEND", "\u65E0\u6CD5\u542F\u52A8 ZCode App Server\u3002");
    }
    const context = {
      client,
      task: null,
      creating: true,
      disposing: false,
      exitInfo: null
    };
    client.onRequest((message) => handleServerRequest(context, message));
    client.onNotification((message) => handleNotification(context, message));
    client.onExit((info) => handleExit(context, info));
    try {
      const capabilities = await client.request("runtime/capabilities", {}, { timeoutMs: REQUEST_TIMEOUT_MS });
      if (!capabilities || typeof capabilities !== "object") {
        throw new Error("ZCode App Server did not report runtime capabilities");
      }
      const createParams = {
        workspace: { workspacePath: workspace.path, workspaceKey: workspace.path },
        mode,
        ...modelSelection ? { model: modelSelection } : {}
      };
      const created = await client.request("session/create", createParams, { timeoutMs: REQUEST_TIMEOUT_MS });
      const session = sessionOf(created);
      if (!session || typeof session.sessionId !== "string" || !session.sessionId) {
        throw new Error("ZCode App Server did not return a session id");
      }
      const createdAt = Number.isFinite(session.createdAt) ? session.createdAt : Date.now();
      const task = {
        id: session.sessionId,
        sessionId: session.sessionId,
        context,
        workspacePath: workspace.path,
        workspaceLabel: workspace.label,
        mode,
        modelSelection,
        model: modelName(modelSelection),
        title: "",
        status: "idle",
        error: null,
        syncError: null,
        createdAt,
        updatedAt: Number.isFinite(session.updatedAt) ? session.updatedAt : createdAt,
        messages: [],
        pendingPermissions: [],
        pendingUserInputs: [],
        notifiedInteractions: /* @__PURE__ */ new Set(),
        turnActive: false,
        activeTurnId: null,
        stopRequested: false,
        terminalNotified: false,
        hadTurn: false,
        protocolClosed: false,
        ready: false,
        readInFlight: null
      };
      applySnapshot(task, created);
      context.task = task;
      tasks.set(task.id, task);
      const subscribed = await client.request("session/subscribe", {
        sessionId: task.sessionId,
        deliveryKind: "web-remote-replayable",
        includeSnapshot: true
      }, { timeoutMs: REQUEST_TIMEOUT_MS });
      if (subscribed && subscribed.snapshot) applySnapshot(task, subscribed.snapshot);
      task.ready = true;
      context.creating = false;
      return detailFor(task);
    } catch (error) {
      context.creating = false;
      context.disposing = true;
      if (context.task) tasks.delete(context.task.id);
      try {
        client.dispose();
      } catch {
      }
      throw taskError("ZCODE_TASK_BACKEND", friendlyZcodeMessage(error, "create"), error);
    }
  }
  async function send(id, content) {
    const task = tasks.get(id);
    if (!task) throw taskError("ZCODE_TASK_NOT_FOUND", "ZCode \u4EFB\u52A1\u4E0D\u5B58\u5728\u6216\u5DF2\u8FC7\u671F\u3002");
    if (typeof content !== "string" || content.trim().length === 0) {
      throw taskError("ZCODE_TASK_INVALID", "\u6D88\u606F\u4E0D\u80FD\u4E3A\u7A7A\u3002");
    }
    if (content.length > maxContentLength) {
      throw taskError("ZCODE_TASK_INVALID", "\u6D88\u606F\u8FC7\u957F\uFF0C\u8BF7\u7F29\u77ED\u540E\u91CD\u8BD5\u3002");
    }
    if (task.protocolClosed) {
      throw taskError("ZCODE_TASK_CONFLICT", "ZCode \u4F1A\u8BDD\u5DF2\u7ED3\u675F\uFF0C\u8BF7\u521B\u5EFA\u65B0\u4EFB\u52A1\u3002");
    }
    if (!task.ready) throw taskError("ZCODE_TASK_CONFLICT", "ZCode \u4EFB\u52A1\u4ECD\u5728\u542F\u52A8\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002");
    if (task.turnActive || task.pendingPermissions.length > 0 || task.pendingUserInputs.length > 0 || task.status === "running" || task.status === "waiting") {
      throw taskError("ZCODE_TASK_CONFLICT", "\u8BE5 ZCode \u4EFB\u52A1\u4ECD\u5728\u8FD0\u884C\u6216\u7B49\u5F85\u5904\u7406\uFF0C\u8BF7\u7B49\u5F85\u5B8C\u6210\u6216\u5148\u505C\u6B62\u3002");
    }
    if (!task.title) {
      task.title = provisionalTitle(content);
    }
    task.stopRequested = false;
    task.terminalNotified = false;
    task.hadTurn = true;
    task.turnActive = true;
    task.activeTurnId = null;
    task.status = "running";
    task.error = null;
    task.updatedAt = Date.now();
    const params = {
      sessionId: task.sessionId,
      content,
      ...task.modelSelection ? { modelSelection: task.modelSelection } : {}
    };
    try {
      await task.context.client.request("session/send", params, { timeoutMs: REQUEST_TIMEOUT_MS });
    } catch (error) {
      const message = friendlyZcodeMessage(error, "send");
      if (task.turnActive) {
        task.turnActive = false;
        task.status = "error";
        task.error = message;
      }
      task.updatedAt = Date.now();
      throw taskError("ZCODE_TASK_BACKEND", message, error);
    }
    task.updatedAt = Date.now();
    return getTask(id);
  }
  async function stop(id) {
    const task = tasks.get(id);
    if (!task) throw taskError("ZCODE_TASK_NOT_FOUND", "ZCode \u4EFB\u52A1\u4E0D\u5B58\u5728\u6216\u5DF2\u8FC7\u671F\u3002");
    if (task.protocolClosed) throw taskError("ZCODE_TASK_CONFLICT", "ZCode \u4F1A\u8BDD\u5DF2\u7ED3\u675F\u3002");
    if (!task.ready) throw taskError("ZCODE_TASK_CONFLICT", "ZCode \u4EFB\u52A1\u4ECD\u5728\u542F\u52A8\u3002");
    if (!canStopTask(task)) throw taskError("ZCODE_TASK_CONFLICT", "\u8BE5 ZCode \u4EFB\u52A1\u6CA1\u6709\u5728\u8FD0\u884C\u3002");
    const previousStopRequested = task.stopRequested;
    task.stopRequested = true;
    try {
      await task.context.client.request("session/stop", { sessionId: task.sessionId }, { timeoutMs: REQUEST_TIMEOUT_MS });
    } catch (error) {
      if (!task.protocolClosed && task.turnActive && !task.terminalNotified) {
        task.stopRequested = previousStopRequested;
      }
      throw taskError("ZCODE_TASK_BACKEND", friendlyZcodeMessage(error, "stop"), error);
    }
    task.updatedAt = Date.now();
    return getTask(id);
  }
  async function answerPermission(id, body = {}) {
    const task = tasks.get(id);
    if (!task) throw taskError("ZCODE_TASK_NOT_FOUND", "ZCode \u4EFB\u52A1\u4E0D\u5B58\u5728\u6216\u5DF2\u8FC7\u671F\u3002");
    const requestId = body && typeof body.requestId === "string" ? body.requestId : "";
    const optionId = body && typeof body.optionId === "string" ? body.optionId : "";
    if (!requestId || !optionId) throw taskError("ZCODE_TASK_INVALID", "\u5BA1\u6279\u53C2\u6570\u4E0D\u5B8C\u6574\u3002");
    const pending = task.pendingPermissions.find((item) => item.requestId === requestId);
    if (!pending) throw taskError("ZCODE_TASK_NOT_FOUND", "\u8BE5\u5BA1\u6279\u8BF7\u6C42\u5DF2\u5931\u6548\u3002");
    const option = pending.rawOptions.find((item) => item.optionId === optionId);
    if (!option) throw taskError("ZCODE_TASK_INVALID", "\u6240\u9009\u5BA1\u6279\u9009\u9879\u65E0\u6548\u3002");
    resolveInteraction(task, requestId, option.response);
    return getTask(id);
  }
  async function answerUserInput(id, body = {}) {
    const task = tasks.get(id);
    if (!task) throw taskError("ZCODE_TASK_NOT_FOUND", "ZCode \u4EFB\u52A1\u4E0D\u5B58\u5728\u6216\u5DF2\u8FC7\u671F\u3002");
    const requestId = body && typeof body.requestId === "string" ? body.requestId : "";
    const action = body && typeof body.action === "string" ? body.action : "";
    if (!requestId || !["accept", "decline", "cancel"].includes(action)) {
      throw taskError("ZCODE_TASK_INVALID", "\u7528\u6237\u8F93\u5165\u54CD\u5E94\u65E0\u6548\u3002");
    }
    if (!task.pendingUserInputs.some((item) => item.requestId === requestId)) {
      throw taskError("ZCODE_TASK_NOT_FOUND", "\u8BE5\u7528\u6237\u8F93\u5165\u8BF7\u6C42\u5DF2\u5931\u6548\u3002");
    }
    const result = { action };
    if (body.content !== void 0) result.content = body.content;
    resolveInteraction(task, requestId, result);
    return getTask(id);
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    for (const task of tasks.values()) {
      if (task.context) task.context.disposing = true;
      clearPending(task);
      task.protocolClosed = true;
      try {
        task.context?.client?.dispose?.();
      } catch {
      }
    }
    tasks.clear();
  }
  return {
    available: isAvailable,
    unavailableReason,
    list() {
      return [...tasks.values()].sort((left, right) => right.updatedAt - left.updatedAt).map(summaryFor);
    },
    get: getTask,
    create,
    send,
    stop,
    answerPermission,
    answerUserInput,
    async listWorkspaces() {
      if (disposed) throw taskError("ZCODE_TASK_UNAVAILABLE", unavailableReason || "ZCode \u624B\u673A\u4EFB\u52A1\u4E0D\u53EF\u7528\u3002");
      return loadWorkspaces();
    },
    dispose
  };
}

// src/host/index.js
var inject = ["webServer"];
function dshHome() {
  return process.env.DSH_HOME || path4.join(os2.homedir(), ".dsh");
}
function zcodeRootOf(config) {
  const configured = typeof config.zcodeRoot === "string" ? config.zcodeRoot.trim() : "";
  if (configured === "") return path4.join(os2.homedir(), ".zcode");
  if (configured === "~") return os2.homedir();
  if (configured.startsWith("~/")) return path4.join(os2.homedir(), configured.slice(2));
  return path4.resolve(configured);
}
function apply(ctx, config = {}) {
  const logger = ctx.logger ?? console;
  const publicHost = typeof config.publicHost === "string" && config.publicHost.trim() !== "" ? config.publicHost.trim() : null;
  const bridgePort = Number.isInteger(config.bridgePort) && config.bridgePort > 0 ? config.bridgePort : 17861;
  const store = createStore({
    dir: path4.join(dshHome(), "state", "dsh-mobile-companion"),
    logger
  });
  const push = createPush({ store, publicHost, logger });
  const notifier = createNotifier({ store, push, logger });
  const power = createPower({
    enabled: () => store.get().settings.keepAwake,
    logger
  });
  const zcodeRoot = zcodeRootOf(config);
  const zcode = createZcodeReader({ root: zcodeRoot, logger });
  const zcodeRuntime = resolveZcodeRuntime({ config, zcodeRoot, env: process.env });
  if (!zcodeRuntime.available) {
    logger.warn?.(`[mobile-companion] ZCode phone tasks disabled: ${zcodeRuntime.unavailableReason}`);
  }
  async function listTaskWorkspaces() {
    const entries = [];
    const seen = /* @__PURE__ */ new Set();
    const add = (workspacePath, label, source) => {
      if (typeof workspacePath !== "string" || !workspacePath || seen.has(workspacePath)) return;
      seen.add(workspacePath);
      entries.push({
        path: workspacePath,
        label: typeof label === "string" && label.trim() ? label.trim() : path4.basename(workspacePath),
        source
      });
    };
    try {
      const registry = ctx.workspaceRegistry ?? ctx.get?.("workspaceRegistry");
      if (registry && typeof registry.list === "function") {
        const list = await registry.list();
        if (Array.isArray(list)) {
          for (const workspace of list) {
            if (!workspace || typeof workspace !== "object") continue;
            add(workspace.path, workspace.title, "dsh");
          }
        }
      }
    } catch (error) {
      logger.warn?.(`[mobile-companion] could not list DSH workspaces: ${error?.message ?? error}`);
    }
    if (entries.length === 0) {
      try {
        if (zcode.available()) {
          for (const task of zcode.listDesktopTasks({ limit: 20 })) {
            add(task.workspacePath, "", "zcode");
          }
        }
      } catch (error) {
        logger.warn?.(`[mobile-companion] could not list recent ZCode workspaces: ${error?.message ?? error}`);
      }
    }
    return entries;
  }
  async function resolveLatestZcodeModel() {
    try {
      if (!zcode.available()) return null;
      const latest = zcode.listDesktopTasks({ limit: 1 })[0];
      return latest && typeof latest.model === "string" && latest.model ? latest.model : null;
    } catch {
      return null;
    }
  }
  const zcodeTasks = createTaskManager({
    protocolFactory: zcodeRuntime.available ? createZcodeProtocolFactory({ runtime: zcodeRuntime, env: process.env, logger }) : null,
    workspaces: listTaskWorkspaces,
    notify: notifier,
    logger,
    available: zcodeRuntime.available,
    unavailableReason: zcodeRuntime.unavailableReason,
    resolveModel: resolveLatestZcodeModel
  });
  const bridge = createBridge({
    port: bridgePort,
    targetPort: () => ctx.webServer.port,
    logger
  });
  const api = createApi({ store, bridge, publicHost, push, power, zcode, zcodeTasks, config, logger });
  const disposeRoutes = registerRoutes(ctx, api, { serviceWorkerSource, logger });
  async function resolveTitle(sessionId, session) {
    try {
      const titleService = ctx.get?.("sessionTitle");
      if (titleService && session) {
        const snapshot = titleService.get(session);
        if (snapshot?.title) return snapshot.title;
      }
    } catch {
    }
    if (typeof sessionId === "string" && sessionId.length > 0) {
      try {
        const query = ctx.get?.("sessionQuery");
        if (query && typeof query.readTitle === "function") {
          const snapshot = await query.readTitle(sessionId);
          if (snapshot?.title) return snapshot.title;
        }
      } catch {
      }
    }
    return "Harness";
  }
  ctx.effect(() => () => {
    disposeRoutes();
  }, "mobile-companion: routes");
  ctx.effect(() => installNotifications({
    ctx,
    push,
    store,
    logger,
    resolveTitle
  }), "mobile-companion: notifications");
  ctx.effect(() => {
    power.start();
    return () => {
      power.stop();
    };
  }, "mobile-companion: keep-awake");
  ctx.effect(() => {
    const watcher = createDesktopTaskWatcher({ reader: zcode, notify: notifier, logger });
    return () => {
      watcher.stop();
    };
  }, "mobile-companion: zcode watcher");
  ctx.effect(() => () => {
    zcodeTasks.dispose();
  }, "mobile-companion: zcode phone tasks");
  ctx.effect(() => {
    void bridge.start().then(
      (port) => logger.info?.(`[mobile-companion] loopback bridge listening on 127.0.0.1:${port} -> Harness web server`),
      (error) => logger.warn?.(`[mobile-companion] bridge did not start: ${error?.message ?? error}`)
    );
    return () => {
      void bridge.stop();
    };
  }, "mobile-companion: bridge");
}
export {
  apply,
  inject
};
