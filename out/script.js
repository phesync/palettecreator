(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e10) {
      throw mod = 0, e10;
    }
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

  // src/perlin.js
  var require_perlin = __commonJS({
    "src/perlin.js"(exports) {
      (function(global) {
        var module2 = global.noise = {};
        function Grad(x2, y3, z2) {
          this.x = x2;
          this.y = y3;
          this.z = z2;
        }
        Grad.prototype.dot2 = function(x2, y3) {
          return this.x * x2 + this.y * y3;
        };
        Grad.prototype.dot3 = function(x2, y3, z2) {
          return this.x * x2 + this.y * y3 + this.z * z2;
        };
        var grad3 = [
          new Grad(1, 1, 0),
          new Grad(-1, 1, 0),
          new Grad(1, -1, 0),
          new Grad(-1, -1, 0),
          new Grad(1, 0, 1),
          new Grad(-1, 0, 1),
          new Grad(1, 0, -1),
          new Grad(-1, 0, -1),
          new Grad(0, 1, 1),
          new Grad(0, -1, 1),
          new Grad(0, 1, -1),
          new Grad(0, -1, -1)
        ];
        var p4 = [
          151,
          160,
          137,
          91,
          90,
          15,
          131,
          13,
          201,
          95,
          96,
          53,
          194,
          233,
          7,
          225,
          140,
          36,
          103,
          30,
          69,
          142,
          8,
          99,
          37,
          240,
          21,
          10,
          23,
          190,
          6,
          148,
          247,
          120,
          234,
          75,
          0,
          26,
          197,
          62,
          94,
          252,
          219,
          203,
          117,
          35,
          11,
          32,
          57,
          177,
          33,
          88,
          237,
          149,
          56,
          87,
          174,
          20,
          125,
          136,
          171,
          168,
          68,
          175,
          74,
          165,
          71,
          134,
          139,
          48,
          27,
          166,
          77,
          146,
          158,
          231,
          83,
          111,
          229,
          122,
          60,
          211,
          133,
          230,
          220,
          105,
          92,
          41,
          55,
          46,
          245,
          40,
          244,
          102,
          143,
          54,
          65,
          25,
          63,
          161,
          1,
          216,
          80,
          73,
          209,
          76,
          132,
          187,
          208,
          89,
          18,
          169,
          200,
          196,
          135,
          130,
          116,
          188,
          159,
          86,
          164,
          100,
          109,
          198,
          173,
          186,
          3,
          64,
          52,
          217,
          226,
          250,
          124,
          123,
          5,
          202,
          38,
          147,
          118,
          126,
          255,
          82,
          85,
          212,
          207,
          206,
          59,
          227,
          47,
          16,
          58,
          17,
          182,
          189,
          28,
          42,
          223,
          183,
          170,
          213,
          119,
          248,
          152,
          2,
          44,
          154,
          163,
          70,
          221,
          153,
          101,
          155,
          167,
          43,
          172,
          9,
          129,
          22,
          39,
          253,
          19,
          98,
          108,
          110,
          79,
          113,
          224,
          232,
          178,
          185,
          112,
          104,
          218,
          246,
          97,
          228,
          251,
          34,
          242,
          193,
          238,
          210,
          144,
          12,
          191,
          179,
          162,
          241,
          81,
          51,
          145,
          235,
          249,
          14,
          239,
          107,
          49,
          192,
          214,
          31,
          181,
          199,
          106,
          157,
          184,
          84,
          204,
          176,
          115,
          121,
          50,
          45,
          127,
          4,
          150,
          254,
          138,
          236,
          205,
          93,
          222,
          114,
          67,
          29,
          24,
          72,
          243,
          141,
          128,
          195,
          78,
          66,
          215,
          61,
          156,
          180
        ];
        var perm = new Array(512);
        var gradP = new Array(512);
        module2.seed = function(seed) {
          if (seed > 0 && seed < 1) {
            seed *= 65536;
          }
          seed = Math.floor(seed);
          if (seed < 256) {
            seed |= seed << 8;
          }
          for (var i9 = 0; i9 < 256; i9++) {
            var v2;
            if (i9 & 1) {
              v2 = p4[i9] ^ seed & 255;
            } else {
              v2 = p4[i9] ^ seed >> 8 & 255;
            }
            perm[i9] = perm[i9 + 256] = v2;
            gradP[i9] = gradP[i9 + 256] = grad3[v2 % 12];
          }
        };
        module2.seed(0);
        var F2 = 0.5 * (Math.sqrt(3) - 1);
        var G2 = (3 - Math.sqrt(3)) / 6;
        var F3 = 1 / 3;
        var G3 = 1 / 6;
        module2.simplex2 = function(xin, yin) {
          var n0, n1, n22;
          var s4 = (xin + yin) * F2;
          var i9 = Math.floor(xin + s4);
          var j2 = Math.floor(yin + s4);
          var t7 = (i9 + j2) * G2;
          var x0 = xin - i9 + t7;
          var y0 = yin - j2 + t7;
          var i1, j1;
          if (x0 > y0) {
            i1 = 1;
            j1 = 0;
          } else {
            i1 = 0;
            j1 = 1;
          }
          var x1 = x0 - i1 + G2;
          var y1 = y0 - j1 + G2;
          var x2 = x0 - 1 + 2 * G2;
          var y22 = y0 - 1 + 2 * G2;
          i9 &= 255;
          j2 &= 255;
          var gi0 = gradP[i9 + perm[j2]];
          var gi1 = gradP[i9 + i1 + perm[j2 + j1]];
          var gi2 = gradP[i9 + 1 + perm[j2 + 1]];
          var t0 = 0.5 - x0 * x0 - y0 * y0;
          if (t0 < 0) {
            n0 = 0;
          } else {
            t0 *= t0;
            n0 = t0 * t0 * gi0.dot2(x0, y0);
          }
          var t1 = 0.5 - x1 * x1 - y1 * y1;
          if (t1 < 0) {
            n1 = 0;
          } else {
            t1 *= t1;
            n1 = t1 * t1 * gi1.dot2(x1, y1);
          }
          var t22 = 0.5 - x2 * x2 - y22 * y22;
          if (t22 < 0) {
            n22 = 0;
          } else {
            t22 *= t22;
            n22 = t22 * t22 * gi2.dot2(x2, y22);
          }
          return 70 * (n0 + n1 + n22);
        };
        module2.simplex3 = function(xin, yin, zin) {
          var n0, n1, n22, n32;
          var s4 = (xin + yin + zin) * F3;
          var i9 = Math.floor(xin + s4);
          var j2 = Math.floor(yin + s4);
          var k2 = Math.floor(zin + s4);
          var t7 = (i9 + j2 + k2) * G3;
          var x0 = xin - i9 + t7;
          var y0 = yin - j2 + t7;
          var z0 = zin - k2 + t7;
          var i1, j1, k1;
          var i22, j22, k22;
          if (x0 >= y0) {
            if (y0 >= z0) {
              i1 = 1;
              j1 = 0;
              k1 = 0;
              i22 = 1;
              j22 = 1;
              k22 = 0;
            } else if (x0 >= z0) {
              i1 = 1;
              j1 = 0;
              k1 = 0;
              i22 = 1;
              j22 = 0;
              k22 = 1;
            } else {
              i1 = 0;
              j1 = 0;
              k1 = 1;
              i22 = 1;
              j22 = 0;
              k22 = 1;
            }
          } else {
            if (y0 < z0) {
              i1 = 0;
              j1 = 0;
              k1 = 1;
              i22 = 0;
              j22 = 1;
              k22 = 1;
            } else if (x0 < z0) {
              i1 = 0;
              j1 = 1;
              k1 = 0;
              i22 = 0;
              j22 = 1;
              k22 = 1;
            } else {
              i1 = 0;
              j1 = 1;
              k1 = 0;
              i22 = 1;
              j22 = 1;
              k22 = 0;
            }
          }
          var x1 = x0 - i1 + G3;
          var y1 = y0 - j1 + G3;
          var z1 = z0 - k1 + G3;
          var x2 = x0 - i22 + 2 * G3;
          var y22 = y0 - j22 + 2 * G3;
          var z2 = z0 - k22 + 2 * G3;
          var x3 = x0 - 1 + 3 * G3;
          var y3 = y0 - 1 + 3 * G3;
          var z3 = z0 - 1 + 3 * G3;
          i9 &= 255;
          j2 &= 255;
          k2 &= 255;
          var gi0 = gradP[i9 + perm[j2 + perm[k2]]];
          var gi1 = gradP[i9 + i1 + perm[j2 + j1 + perm[k2 + k1]]];
          var gi2 = gradP[i9 + i22 + perm[j2 + j22 + perm[k2 + k22]]];
          var gi3 = gradP[i9 + 1 + perm[j2 + 1 + perm[k2 + 1]]];
          var t0 = 0.6 - x0 * x0 - y0 * y0 - z0 * z0;
          if (t0 < 0) {
            n0 = 0;
          } else {
            t0 *= t0;
            n0 = t0 * t0 * gi0.dot3(x0, y0, z0);
          }
          var t1 = 0.6 - x1 * x1 - y1 * y1 - z1 * z1;
          if (t1 < 0) {
            n1 = 0;
          } else {
            t1 *= t1;
            n1 = t1 * t1 * gi1.dot3(x1, y1, z1);
          }
          var t22 = 0.6 - x2 * x2 - y22 * y22 - z2 * z2;
          if (t22 < 0) {
            n22 = 0;
          } else {
            t22 *= t22;
            n22 = t22 * t22 * gi2.dot3(x2, y22, z2);
          }
          var t32 = 0.6 - x3 * x3 - y3 * y3 - z3 * z3;
          if (t32 < 0) {
            n32 = 0;
          } else {
            t32 *= t32;
            n32 = t32 * t32 * gi3.dot3(x3, y3, z3);
          }
          return 32 * (n0 + n1 + n22 + n32);
        };
        function fade(t7) {
          return t7 * t7 * t7 * (t7 * (t7 * 6 - 15) + 10);
        }
        function lerp(a4, b3, t7) {
          return (1 - t7) * a4 + t7 * b3;
        }
        module2.perlin2 = function(x2, y3) {
          var X = Math.floor(x2), Y = Math.floor(y3);
          x2 = x2 - X;
          y3 = y3 - Y;
          X = X & 255;
          Y = Y & 255;
          var n00 = gradP[X + perm[Y]].dot2(x2, y3);
          var n01 = gradP[X + perm[Y + 1]].dot2(x2, y3 - 1);
          var n10 = gradP[X + 1 + perm[Y]].dot2(x2 - 1, y3);
          var n11 = gradP[X + 1 + perm[Y + 1]].dot2(x2 - 1, y3 - 1);
          var u4 = fade(x2);
          return lerp(
            lerp(n00, n10, u4),
            lerp(n01, n11, u4),
            fade(y3)
          );
        };
        module2.perlin3 = function(x2, y3, z2) {
          var X = Math.floor(x2), Y = Math.floor(y3), Z2 = Math.floor(z2);
          x2 = x2 - X;
          y3 = y3 - Y;
          z2 = z2 - Z2;
          X = X & 255;
          Y = Y & 255;
          Z2 = Z2 & 255;
          var n000 = gradP[X + perm[Y + perm[Z2]]].dot3(x2, y3, z2);
          var n001 = gradP[X + perm[Y + perm[Z2 + 1]]].dot3(x2, y3, z2 - 1);
          var n010 = gradP[X + perm[Y + 1 + perm[Z2]]].dot3(x2, y3 - 1, z2);
          var n011 = gradP[X + perm[Y + 1 + perm[Z2 + 1]]].dot3(x2, y3 - 1, z2 - 1);
          var n100 = gradP[X + 1 + perm[Y + perm[Z2]]].dot3(x2 - 1, y3, z2);
          var n101 = gradP[X + 1 + perm[Y + perm[Z2 + 1]]].dot3(x2 - 1, y3, z2 - 1);
          var n110 = gradP[X + 1 + perm[Y + 1 + perm[Z2]]].dot3(x2 - 1, y3 - 1, z2);
          var n111 = gradP[X + 1 + perm[Y + 1 + perm[Z2 + 1]]].dot3(x2 - 1, y3 - 1, z2 - 1);
          var u4 = fade(x2);
          var v2 = fade(y3);
          var w2 = fade(z2);
          return lerp(
            lerp(
              lerp(n000, n100, u4),
              lerp(n001, n101, u4),
              w2
            ),
            lerp(
              lerp(n010, n110, u4),
              lerp(n011, n111, u4),
              w2
            ),
            v2
          );
        };
      })(exports);
    }
  });

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.R7QX4M6R.js
  var MirrorValidator = () => {
    return {
      checkValidity(element) {
        const formControl = element.input;
        const validity = {
          message: "",
          isValid: true,
          invalidKeys: []
        };
        if (!formControl) {
          return validity;
        }
        let isValid = true;
        if ("checkValidity" in formControl) {
          isValid = formControl.checkValidity();
        }
        if (isValid) {
          return validity;
        }
        validity.isValid = false;
        if ("validationMessage" in formControl) {
          validity.message = formControl.validationMessage;
        }
        if (!("validity" in formControl)) {
          validity.invalidKeys.push("customError");
          return validity;
        }
        for (const key in formControl.validity) {
          if (key === "valid") {
            continue;
          }
          const checkedKey = key;
          if (formControl.validity[checkedKey]) {
            validity.invalidKeys.push(checkedKey);
          }
        }
        return validity;
      }
    };
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.VC3BPUZJ.js
  var WaInvalidEvent = class extends Event {
    constructor() {
      super("wa-invalid", { bubbles: true, cancelable: false, composed: true });
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.7VGCIHDG.js
  var __defProp2 = Object.defineProperty;
  var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __decorateClass = (decorators, target, key, kind) => {
    var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc2(target, key) : target;
    for (var i9 = decorators.length - 1, decorator; i9 >= 0; i9--)
      if (decorator = decorators[i9])
        result = (kind ? decorator(target, key, result) : decorator(result)) || result;
    if (kind && result) __defProp2(target, key, result);
    return result;
  };
  var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
  var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);

  // node_modules/@lit/reactive-element/css-tag.js
  var t = globalThis;
  var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
  var s = /* @__PURE__ */ Symbol();
  var o = /* @__PURE__ */ new WeakMap();
  var n = class {
    constructor(t7, e10, o11) {
      if (this._$cssResult$ = true, o11 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
      this.cssText = t7, this.t = e10;
    }
    get styleSheet() {
      let t7 = this.o;
      const s4 = this.t;
      if (e && void 0 === t7) {
        const e10 = void 0 !== s4 && 1 === s4.length;
        e10 && (t7 = o.get(s4)), void 0 === t7 && ((this.o = t7 = new CSSStyleSheet()).replaceSync(this.cssText), e10 && o.set(s4, t7));
      }
      return t7;
    }
    toString() {
      return this.cssText;
    }
  };
  var r = (t7) => new n("string" == typeof t7 ? t7 : t7 + "", void 0, s);
  var i = (t7, ...e10) => {
    const o11 = 1 === t7.length ? t7[0] : e10.reduce((e11, s4, o12) => e11 + ((t8) => {
      if (true === t8._$cssResult$) return t8.cssText;
      if ("number" == typeof t8) return t8;
      throw Error("Value passed to 'css' function must be a 'css' function result: " + t8 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
    })(s4) + t7[o12 + 1], t7[0]);
    return new n(o11, t7, s);
  };
  var S = (s4, o11) => {
    if (e) s4.adoptedStyleSheets = o11.map((t7) => t7 instanceof CSSStyleSheet ? t7 : t7.styleSheet);
    else for (const e10 of o11) {
      const o12 = document.createElement("style"), n7 = t.litNonce;
      void 0 !== n7 && o12.setAttribute("nonce", n7), o12.textContent = e10.cssText, s4.appendChild(o12);
    }
  };
  var c = e ? (t7) => t7 : (t7) => t7 instanceof CSSStyleSheet ? ((t8) => {
    let e10 = "";
    for (const s4 of t8.cssRules) e10 += s4.cssText;
    return r(e10);
  })(t7) : t7;

  // node_modules/@lit/reactive-element/reactive-element.js
  var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
  var a = globalThis;
  var c2 = a.trustedTypes;
  var l = c2 ? c2.emptyScript : "";
  var p = a.reactiveElementPolyfillSupport;
  var d = (t7, s4) => t7;
  var u = { toAttribute(t7, s4) {
    switch (s4) {
      case Boolean:
        t7 = t7 ? l : null;
        break;
      case Object:
      case Array:
        t7 = null == t7 ? t7 : JSON.stringify(t7);
    }
    return t7;
  }, fromAttribute(t7, s4) {
    let i9 = t7;
    switch (s4) {
      case Boolean:
        i9 = null !== t7;
        break;
      case Number:
        i9 = null === t7 ? null : Number(t7);
        break;
      case Object:
      case Array:
        try {
          i9 = JSON.parse(t7);
        } catch (t8) {
          i9 = null;
        }
    }
    return i9;
  } };
  var f = (t7, s4) => !i2(t7, s4);
  var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
  Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), a.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
  var y = class extends HTMLElement {
    static addInitializer(t7) {
      this._$Ei(), (this.l ??= []).push(t7);
    }
    static get observedAttributes() {
      return this.finalize(), this._$Eh && [...this._$Eh.keys()];
    }
    static createProperty(t7, s4 = b) {
      if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t7) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t7, s4), !s4.noAccessor) {
        const i9 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t7, i9, s4);
        void 0 !== h3 && e2(this.prototype, t7, h3);
      }
    }
    static getPropertyDescriptor(t7, s4, i9) {
      const { get: e10, set: r8 } = h(this.prototype, t7) ?? { get() {
        return this[s4];
      }, set(t8) {
        this[s4] = t8;
      } };
      return { get: e10, set(s5) {
        const h3 = e10?.call(this);
        r8?.call(this, s5), this.requestUpdate(t7, h3, i9);
      }, configurable: true, enumerable: true };
    }
    static getPropertyOptions(t7) {
      return this.elementProperties.get(t7) ?? b;
    }
    static _$Ei() {
      if (this.hasOwnProperty(d("elementProperties"))) return;
      const t7 = n2(this);
      t7.finalize(), void 0 !== t7.l && (this.l = [...t7.l]), this.elementProperties = new Map(t7.elementProperties);
    }
    static finalize() {
      if (this.hasOwnProperty(d("finalized"))) return;
      if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
        const t8 = this.properties, s4 = [...r2(t8), ...o2(t8)];
        for (const i9 of s4) this.createProperty(i9, t8[i9]);
      }
      const t7 = this[Symbol.metadata];
      if (null !== t7) {
        const s4 = litPropertyMetadata.get(t7);
        if (void 0 !== s4) for (const [t8, i9] of s4) this.elementProperties.set(t8, i9);
      }
      this._$Eh = /* @__PURE__ */ new Map();
      for (const [t8, s4] of this.elementProperties) {
        const i9 = this._$Eu(t8, s4);
        void 0 !== i9 && this._$Eh.set(i9, t8);
      }
      this.elementStyles = this.finalizeStyles(this.styles);
    }
    static finalizeStyles(s4) {
      const i9 = [];
      if (Array.isArray(s4)) {
        const e10 = new Set(s4.flat(1 / 0).reverse());
        for (const s5 of e10) i9.unshift(c(s5));
      } else void 0 !== s4 && i9.push(c(s4));
      return i9;
    }
    static _$Eu(t7, s4) {
      const i9 = s4.attribute;
      return false === i9 ? void 0 : "string" == typeof i9 ? i9 : "string" == typeof t7 ? t7.toLowerCase() : void 0;
    }
    constructor() {
      super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
    }
    _$Ev() {
      this._$ES = new Promise((t7) => this.enableUpdating = t7), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t7) => t7(this));
    }
    addController(t7) {
      (this._$EO ??= /* @__PURE__ */ new Set()).add(t7), void 0 !== this.renderRoot && this.isConnected && t7.hostConnected?.();
    }
    removeController(t7) {
      this._$EO?.delete(t7);
    }
    _$E_() {
      const t7 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
      for (const i9 of s4.keys()) this.hasOwnProperty(i9) && (t7.set(i9, this[i9]), delete this[i9]);
      t7.size > 0 && (this._$Ep = t7);
    }
    createRenderRoot() {
      const t7 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
      return S(t7, this.constructor.elementStyles), t7;
    }
    connectedCallback() {
      this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(true), this._$EO?.forEach((t7) => t7.hostConnected?.());
    }
    enableUpdating(t7) {
    }
    disconnectedCallback() {
      this._$EO?.forEach((t7) => t7.hostDisconnected?.());
    }
    attributeChangedCallback(t7, s4, i9) {
      this._$AK(t7, i9);
    }
    _$ET(t7, s4) {
      const i9 = this.constructor.elementProperties.get(t7), e10 = this.constructor._$Eu(t7, i9);
      if (void 0 !== e10 && true === i9.reflect) {
        const h3 = (void 0 !== i9.converter?.toAttribute ? i9.converter : u).toAttribute(s4, i9.type);
        this._$Em = t7, null == h3 ? this.removeAttribute(e10) : this.setAttribute(e10, h3), this._$Em = null;
      }
    }
    _$AK(t7, s4) {
      const i9 = this.constructor, e10 = i9._$Eh.get(t7);
      if (void 0 !== e10 && this._$Em !== e10) {
        const t8 = i9.getPropertyOptions(e10), h3 = "function" == typeof t8.converter ? { fromAttribute: t8.converter } : void 0 !== t8.converter?.fromAttribute ? t8.converter : u;
        this._$Em = e10;
        const r8 = h3.fromAttribute(s4, t8.type);
        this[e10] = r8 ?? this._$Ej?.get(e10) ?? r8, this._$Em = null;
      }
    }
    requestUpdate(t7, s4, i9, e10 = false, h3) {
      if (void 0 !== t7) {
        const r8 = this.constructor;
        if (false === e10 && (h3 = this[t7]), i9 ??= r8.getPropertyOptions(t7), !((i9.hasChanged ?? f)(h3, s4) || i9.useDefault && i9.reflect && h3 === this._$Ej?.get(t7) && !this.hasAttribute(r8._$Eu(t7, i9)))) return;
        this.C(t7, s4, i9);
      }
      false === this.isUpdatePending && (this._$ES = this._$EP());
    }
    C(t7, s4, { useDefault: i9, reflect: e10, wrapped: h3 }, r8) {
      i9 && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t7) && (this._$Ej.set(t7, r8 ?? s4 ?? this[t7]), true !== h3 || void 0 !== r8) || (this._$AL.has(t7) || (this.hasUpdated || i9 || (s4 = void 0), this._$AL.set(t7, s4)), true === e10 && this._$Em !== t7 && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t7));
    }
    async _$EP() {
      this.isUpdatePending = true;
      try {
        await this._$ES;
      } catch (t8) {
        Promise.reject(t8);
      }
      const t7 = this.scheduleUpdate();
      return null != t7 && await t7, !this.isUpdatePending;
    }
    scheduleUpdate() {
      return this.performUpdate();
    }
    performUpdate() {
      if (!this.isUpdatePending) return;
      if (!this.hasUpdated) {
        if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
          for (const [t9, s5] of this._$Ep) this[t9] = s5;
          this._$Ep = void 0;
        }
        const t8 = this.constructor.elementProperties;
        if (t8.size > 0) for (const [s5, i9] of t8) {
          const { wrapped: t9 } = i9, e10 = this[s5];
          true !== t9 || this._$AL.has(s5) || void 0 === e10 || this.C(s5, void 0, i9, e10);
        }
      }
      let t7 = false;
      const s4 = this._$AL;
      try {
        t7 = this.shouldUpdate(s4), t7 ? (this.willUpdate(s4), this._$EO?.forEach((t8) => t8.hostUpdate?.()), this.update(s4)) : this._$EM();
      } catch (s5) {
        throw t7 = false, this._$EM(), s5;
      }
      t7 && this._$AE(s4);
    }
    willUpdate(t7) {
    }
    _$AE(t7) {
      this._$EO?.forEach((t8) => t8.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t7)), this.updated(t7);
    }
    _$EM() {
      this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
    }
    get updateComplete() {
      return this.getUpdateComplete();
    }
    getUpdateComplete() {
      return this._$ES;
    }
    shouldUpdate(t7) {
      return true;
    }
    update(t7) {
      this._$Eq &&= this._$Eq.forEach((t8) => this._$ET(t8, this[t8])), this._$EM();
    }
    updated(t7) {
    }
    firstUpdated(t7) {
    }
  };
  y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ??= []).push("2.1.2");

  // node_modules/lit-html/lit-html.js
  var t2 = globalThis;
  var i3 = (t7) => t7;
  var s2 = t2.trustedTypes;
  var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t7) => t7 }) : void 0;
  var h2 = "$lit$";
  var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
  var n3 = "?" + o3;
  var r3 = `<${n3}>`;
  var l2 = document;
  var c3 = () => l2.createComment("");
  var a2 = (t7) => null === t7 || "object" != typeof t7 && "function" != typeof t7;
  var u2 = Array.isArray;
  var d2 = (t7) => u2(t7) || "function" == typeof t7?.[Symbol.iterator];
  var f2 = "[ 	\n\f\r]";
  var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
  var _ = /-->/g;
  var m = />/g;
  var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
  var g = /'/g;
  var $ = /"/g;
  var y2 = /^(?:script|style|textarea|title)$/i;
  var x = (t7) => (i9, ...s4) => ({ _$litType$: t7, strings: i9, values: s4 });
  var b2 = x(1);
  var w = x(2);
  var T = x(3);
  var E = /* @__PURE__ */ Symbol.for("lit-noChange");
  var A = /* @__PURE__ */ Symbol.for("lit-nothing");
  var C = /* @__PURE__ */ new WeakMap();
  var P = l2.createTreeWalker(l2, 129);
  function V(t7, i9) {
    if (!u2(t7) || !t7.hasOwnProperty("raw")) throw Error("invalid template strings array");
    return void 0 !== e3 ? e3.createHTML(i9) : i9;
  }
  var N = (t7, i9) => {
    const s4 = t7.length - 1, e10 = [];
    let n7, l6 = 2 === i9 ? "<svg>" : 3 === i9 ? "<math>" : "", c5 = v;
    for (let i10 = 0; i10 < s4; i10++) {
      const s5 = t7[i10];
      let a4, u4, d3 = -1, f3 = 0;
      for (; f3 < s5.length && (c5.lastIndex = f3, u4 = c5.exec(s5), null !== u4); ) f3 = c5.lastIndex, c5 === v ? "!--" === u4[1] ? c5 = _ : void 0 !== u4[1] ? c5 = m : void 0 !== u4[2] ? (y2.test(u4[2]) && (n7 = RegExp("</" + u4[2], "g")), c5 = p2) : void 0 !== u4[3] && (c5 = p2) : c5 === p2 ? ">" === u4[0] ? (c5 = n7 ?? v, d3 = -1) : void 0 === u4[1] ? d3 = -2 : (d3 = c5.lastIndex - u4[2].length, a4 = u4[1], c5 = void 0 === u4[3] ? p2 : '"' === u4[3] ? $ : g) : c5 === $ || c5 === g ? c5 = p2 : c5 === _ || c5 === m ? c5 = v : (c5 = p2, n7 = void 0);
      const x2 = c5 === p2 && t7[i10 + 1].startsWith("/>") ? " " : "";
      l6 += c5 === v ? s5 + r3 : d3 >= 0 ? (e10.push(a4), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i10 : x2);
    }
    return [V(t7, l6 + (t7[s4] || "<?>") + (2 === i9 ? "</svg>" : 3 === i9 ? "</math>" : "")), e10];
  };
  var S2 = class _S {
    constructor({ strings: t7, _$litType$: i9 }, e10) {
      let r8;
      this.parts = [];
      let l6 = 0, a4 = 0;
      const u4 = t7.length - 1, d3 = this.parts, [f3, v2] = N(t7, i9);
      if (this.el = _S.createElement(f3, e10), P.currentNode = this.el.content, 2 === i9 || 3 === i9) {
        const t8 = this.el.content.firstChild;
        t8.replaceWith(...t8.childNodes);
      }
      for (; null !== (r8 = P.nextNode()) && d3.length < u4; ) {
        if (1 === r8.nodeType) {
          if (r8.hasAttributes()) for (const t8 of r8.getAttributeNames()) if (t8.endsWith(h2)) {
            const i10 = v2[a4++], s4 = r8.getAttribute(t8).split(o3), e11 = /([.?@])?(.*)/.exec(i10);
            d3.push({ type: 1, index: l6, name: e11[2], strings: s4, ctor: "." === e11[1] ? I : "?" === e11[1] ? L : "@" === e11[1] ? z : H }), r8.removeAttribute(t8);
          } else t8.startsWith(o3) && (d3.push({ type: 6, index: l6 }), r8.removeAttribute(t8));
          if (y2.test(r8.tagName)) {
            const t8 = r8.textContent.split(o3), i10 = t8.length - 1;
            if (i10 > 0) {
              r8.textContent = s2 ? s2.emptyScript : "";
              for (let s4 = 0; s4 < i10; s4++) r8.append(t8[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l6 });
              r8.append(t8[i10], c3());
            }
          }
        } else if (8 === r8.nodeType) if (r8.data === n3) d3.push({ type: 2, index: l6 });
        else {
          let t8 = -1;
          for (; -1 !== (t8 = r8.data.indexOf(o3, t8 + 1)); ) d3.push({ type: 7, index: l6 }), t8 += o3.length - 1;
        }
        l6++;
      }
    }
    static createElement(t7, i9) {
      const s4 = l2.createElement("template");
      return s4.innerHTML = t7, s4;
    }
  };
  function M(t7, i9, s4 = t7, e10) {
    if (i9 === E) return i9;
    let h3 = void 0 !== e10 ? s4._$Co?.[e10] : s4._$Cl;
    const o11 = a2(i9) ? void 0 : i9._$litDirective$;
    return h3?.constructor !== o11 && (h3?._$AO?.(false), void 0 === o11 ? h3 = void 0 : (h3 = new o11(t7), h3._$AT(t7, s4, e10)), void 0 !== e10 ? (s4._$Co ??= [])[e10] = h3 : s4._$Cl = h3), void 0 !== h3 && (i9 = M(t7, h3._$AS(t7, i9.values), h3, e10)), i9;
  }
  var R = class {
    constructor(t7, i9) {
      this._$AV = [], this._$AN = void 0, this._$AD = t7, this._$AM = i9;
    }
    get parentNode() {
      return this._$AM.parentNode;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    u(t7) {
      const { el: { content: i9 }, parts: s4 } = this._$AD, e10 = (t7?.creationScope ?? l2).importNode(i9, true);
      P.currentNode = e10;
      let h3 = P.nextNode(), o11 = 0, n7 = 0, r8 = s4[0];
      for (; void 0 !== r8; ) {
        if (o11 === r8.index) {
          let i10;
          2 === r8.type ? i10 = new k(h3, h3.nextSibling, this, t7) : 1 === r8.type ? i10 = new r8.ctor(h3, r8.name, r8.strings, this, t7) : 6 === r8.type && (i10 = new Z(h3, this, t7)), this._$AV.push(i10), r8 = s4[++n7];
        }
        o11 !== r8?.index && (h3 = P.nextNode(), o11++);
      }
      return P.currentNode = l2, e10;
    }
    p(t7) {
      let i9 = 0;
      for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t7, s4, i9), i9 += s4.strings.length - 2) : s4._$AI(t7[i9])), i9++;
    }
  };
  var k = class _k {
    get _$AU() {
      return this._$AM?._$AU ?? this._$Cv;
    }
    constructor(t7, i9, s4, e10) {
      this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t7, this._$AB = i9, this._$AM = s4, this.options = e10, this._$Cv = e10?.isConnected ?? true;
    }
    get parentNode() {
      let t7 = this._$AA.parentNode;
      const i9 = this._$AM;
      return void 0 !== i9 && 11 === t7?.nodeType && (t7 = i9.parentNode), t7;
    }
    get startNode() {
      return this._$AA;
    }
    get endNode() {
      return this._$AB;
    }
    _$AI(t7, i9 = this) {
      t7 = M(this, t7, i9), a2(t7) ? t7 === A || null == t7 || "" === t7 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t7 !== this._$AH && t7 !== E && this._(t7) : void 0 !== t7._$litType$ ? this.$(t7) : void 0 !== t7.nodeType ? this.T(t7) : d2(t7) ? this.k(t7) : this._(t7);
    }
    O(t7) {
      return this._$AA.parentNode.insertBefore(t7, this._$AB);
    }
    T(t7) {
      this._$AH !== t7 && (this._$AR(), this._$AH = this.O(t7));
    }
    _(t7) {
      this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t7 : this.T(l2.createTextNode(t7)), this._$AH = t7;
    }
    $(t7) {
      const { values: i9, _$litType$: s4 } = t7, e10 = "number" == typeof s4 ? this._$AC(t7) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
      if (this._$AH?._$AD === e10) this._$AH.p(i9);
      else {
        const t8 = new R(e10, this), s5 = t8.u(this.options);
        t8.p(i9), this.T(s5), this._$AH = t8;
      }
    }
    _$AC(t7) {
      let i9 = C.get(t7.strings);
      return void 0 === i9 && C.set(t7.strings, i9 = new S2(t7)), i9;
    }
    k(t7) {
      u2(this._$AH) || (this._$AH = [], this._$AR());
      const i9 = this._$AH;
      let s4, e10 = 0;
      for (const h3 of t7) e10 === i9.length ? i9.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i9[e10], s4._$AI(h3), e10++;
      e10 < i9.length && (this._$AR(s4 && s4._$AB.nextSibling, e10), i9.length = e10);
    }
    _$AR(t7 = this._$AA.nextSibling, s4) {
      for (this._$AP?.(false, true, s4); t7 !== this._$AB; ) {
        const s5 = i3(t7).nextSibling;
        i3(t7).remove(), t7 = s5;
      }
    }
    setConnected(t7) {
      void 0 === this._$AM && (this._$Cv = t7, this._$AP?.(t7));
    }
  };
  var H = class {
    get tagName() {
      return this.element.tagName;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    constructor(t7, i9, s4, e10, h3) {
      this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t7, this.name = i9, this._$AM = e10, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
    }
    _$AI(t7, i9 = this, s4, e10) {
      const h3 = this.strings;
      let o11 = false;
      if (void 0 === h3) t7 = M(this, t7, i9, 0), o11 = !a2(t7) || t7 !== this._$AH && t7 !== E, o11 && (this._$AH = t7);
      else {
        const e11 = t7;
        let n7, r8;
        for (t7 = h3[0], n7 = 0; n7 < h3.length - 1; n7++) r8 = M(this, e11[s4 + n7], i9, n7), r8 === E && (r8 = this._$AH[n7]), o11 ||= !a2(r8) || r8 !== this._$AH[n7], r8 === A ? t7 = A : t7 !== A && (t7 += (r8 ?? "") + h3[n7 + 1]), this._$AH[n7] = r8;
      }
      o11 && !e10 && this.j(t7);
    }
    j(t7) {
      t7 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t7 ?? "");
    }
  };
  var I = class extends H {
    constructor() {
      super(...arguments), this.type = 3;
    }
    j(t7) {
      this.element[this.name] = t7 === A ? void 0 : t7;
    }
  };
  var L = class extends H {
    constructor() {
      super(...arguments), this.type = 4;
    }
    j(t7) {
      this.element.toggleAttribute(this.name, !!t7 && t7 !== A);
    }
  };
  var z = class extends H {
    constructor(t7, i9, s4, e10, h3) {
      super(t7, i9, s4, e10, h3), this.type = 5;
    }
    _$AI(t7, i9 = this) {
      if ((t7 = M(this, t7, i9, 0) ?? A) === E) return;
      const s4 = this._$AH, e10 = t7 === A && s4 !== A || t7.capture !== s4.capture || t7.once !== s4.once || t7.passive !== s4.passive, h3 = t7 !== A && (s4 === A || e10);
      e10 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t7), this._$AH = t7;
    }
    handleEvent(t7) {
      "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t7) : this._$AH.handleEvent(t7);
    }
  };
  var Z = class {
    constructor(t7, i9, s4) {
      this.element = t7, this.type = 6, this._$AN = void 0, this._$AM = i9, this.options = s4;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    _$AI(t7) {
      M(this, t7);
    }
  };
  var j = { M: h2, P: o3, A: n3, C: 1, L: N, R, D: d2, V: M, I: k, H, N: L, U: z, B: I, F: Z };
  var B = t2.litHtmlPolyfillSupport;
  B?.(S2, k), (t2.litHtmlVersions ??= []).push("3.3.3");
  var D = (t7, i9, s4) => {
    const e10 = s4?.renderBefore ?? i9;
    let h3 = e10._$litPart$;
    if (void 0 === h3) {
      const t8 = s4?.renderBefore ?? null;
      e10._$litPart$ = h3 = new k(i9.insertBefore(c3(), t8), t8, void 0, s4 ?? {});
    }
    return h3._$AI(t7), h3;
  };

  // node_modules/lit-element/lit-element.js
  var s3 = globalThis;
  var i4 = class extends y {
    constructor() {
      super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
    }
    createRenderRoot() {
      const t7 = super.createRenderRoot();
      return this.renderOptions.renderBefore ??= t7.firstChild, t7;
    }
    update(t7) {
      const r8 = this.render();
      this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t7), this._$Do = D(r8, this.renderRoot, this.renderOptions);
    }
    connectedCallback() {
      super.connectedCallback(), this._$Do?.setConnected(true);
    }
    disconnectedCallback() {
      super.disconnectedCallback(), this._$Do?.setConnected(false);
    }
    render() {
      return E;
    }
  };
  i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
  var o4 = s3.litElementPolyfillSupport;
  o4?.({ LitElement: i4 });
  (s3.litElementVersions ??= []).push("4.2.2");

  // node_modules/lit-html/is-server.js
  var o5 = false;

  // node_modules/@lit/reactive-element/decorators/custom-element.js
  var t3 = (t7) => (e10, o11) => {
    void 0 !== o11 ? o11.addInitializer(() => {
      customElements.define(t7, e10);
    }) : customElements.define(t7, e10);
  };

  // node_modules/@lit/reactive-element/decorators/property.js
  var o6 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
  var r4 = (t7 = o6, e10, r8) => {
    const { kind: n7, metadata: i9 } = r8;
    let s4 = globalThis.litPropertyMetadata.get(i9);
    if (void 0 === s4 && globalThis.litPropertyMetadata.set(i9, s4 = /* @__PURE__ */ new Map()), "setter" === n7 && ((t7 = Object.create(t7)).wrapped = true), s4.set(r8.name, t7), "accessor" === n7) {
      const { name: o11 } = r8;
      return { set(r9) {
        const n8 = e10.get.call(this);
        e10.set.call(this, r9), this.requestUpdate(o11, n8, t7, true, r9);
      }, init(e11) {
        return void 0 !== e11 && this.C(o11, void 0, t7, e11), e11;
      } };
    }
    if ("setter" === n7) {
      const { name: o11 } = r8;
      return function(r9) {
        const n8 = this[o11];
        e10.call(this, r9), this.requestUpdate(o11, n8, t7, true, r9);
      };
    }
    throw Error("Unsupported decorator location: " + n7);
  };
  function n4(t7) {
    return (e10, o11) => "object" == typeof o11 ? r4(t7, e10, o11) : ((t8, e11, o12) => {
      const r8 = e11.hasOwnProperty(o12);
      return e11.constructor.createProperty(o12, t8), r8 ? Object.getOwnPropertyDescriptor(e11, o12) : void 0;
    })(t7, e10, o11);
  }

  // node_modules/@lit/reactive-element/decorators/state.js
  function r5(r8) {
    return n4({ ...r8, state: true, attribute: false });
  }

  // node_modules/@lit/reactive-element/decorators/event-options.js
  function t4(t7) {
    return (n7, o11) => {
      const c5 = "function" == typeof n7 ? n7 : n7[o11];
      Object.assign(c5, t7);
    };
  }

  // node_modules/@lit/reactive-element/decorators/base.js
  var e4 = (e10, t7, c5) => (c5.configurable = true, c5.enumerable = true, Reflect.decorate && "object" != typeof t7 && Object.defineProperty(e10, t7, c5), c5);

  // node_modules/@lit/reactive-element/decorators/query.js
  function e5(e10, r8) {
    return (n7, s4, i9) => {
      const o11 = (t7) => t7.renderRoot?.querySelector(e10) ?? null;
      if (r8) {
        const { get: e11, set: r9 } = "object" == typeof s4 ? n7 : i9 ?? /* @__PURE__ */ (() => {
          const t7 = /* @__PURE__ */ Symbol();
          return { get() {
            return this[t7];
          }, set(e12) {
            this[t7] = e12;
          } };
        })();
        return e4(n7, s4, { get() {
          let t7 = e11.call(this);
          return void 0 === t7 && (t7 = o11(this), (null !== t7 || this.hasUpdated) && r9.call(this, t7)), t7;
        } });
      }
      return e4(n7, s4, { get() {
        return o11(this);
      } });
    };
  }

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.AOKMSJXD.js
  var host_styles_default = i`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden],
  :host([hidden]) {
    display: none !important;
  }
`;
  var HAS_ENDING_COLON = /;\s+$/;
  function camelToKebab(str) {
    return str.replace(/[A-Z]/g, (c5) => `-${c5.toLowerCase()}`);
  }
  function buildStyleAttribute(options) {
    const { property: property2, value, element } = options;
    if (value) {
      let style = element.getAttribute("style") || "";
      if (style) {
        if (!style.match(HAS_ENDING_COLON)) {
          style += ";";
        }
        style += " ";
      }
      const str = `${property2}: ${value}`;
      if (style.includes(str)) {
        return;
      }
      return `${style}${str};`;
    }
    return null;
  }
  var _hasRecordedInitialProperties;
  var WebAwesomeElement = class extends i4 {
    constructor() {
      super();
      __privateAdd(this, _hasRecordedInitialProperties, false);
      this.initialReflectedProperties = /* @__PURE__ */ new Map();
      this.didSSR = o5 || Boolean(this.shadowRoot);
      this.customStates = {
        /** Adds or removes the specified custom state. */
        set: (customState, active) => {
          if (!Boolean(this.internals?.states)) return;
          try {
            if (active) {
              this.internals.states.add(customState);
            } else {
              this.internals.states.delete(customState);
            }
          } catch (e10) {
            if (String(e10).includes("must start with '--'")) {
              console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");
            } else {
              throw e10;
            }
          }
        },
        /** Determines whether or not the element currently has the specified state. */
        has: (customState) => {
          if (!Boolean(this.internals?.states)) return false;
          try {
            return this.internals.states.has(customState);
          } catch {
            return false;
          }
        }
      };
      try {
        this.internals = this.attachInternals();
      } catch {
        console.error("Element internals are not supported in your browser. Consider using a polyfill");
      }
      this.customStates.set("wa-defined", true);
      let Self = this.constructor;
      for (let [property2, spec] of Self.elementProperties) {
        if (spec.default === "inherit" && spec.initial !== void 0 && typeof property2 === "string") {
          this.customStates.set(`initial-${property2}-${spec.initial}`, true);
        }
      }
    }
    /** Prepends host styles to the component's styles. */
    static get styles() {
      const styles = Array.isArray(this.css) ? this.css : this.css ? [this.css] : [];
      return [host_styles_default, ...styles];
    }
    connectedCallback() {
      super.connectedCallback();
      if (!this.didSSR) {
        this.shadowRoot?.prepend(
          document.createComment(
            ` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-", "")} `
          )
        );
      }
      if (this.didSSR) {
        this.updateComplete.then(() => {
          this.shadowRoot?.prepend(
            document.createComment(
              ` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-", "")} `
            )
          );
        });
      }
    }
    attributeChangedCallback(name, oldValue, newValue) {
      if (!__privateGet(this, _hasRecordedInitialProperties)) {
        this.constructor.elementProperties.forEach(
          (obj, prop) => {
            if (obj.reflect && this[prop] != null) {
              this.initialReflectedProperties.set(prop, this[prop]);
            }
          }
        );
        __privateSet(this, _hasRecordedInitialProperties, true);
      }
      super.attributeChangedCallback(name, oldValue, newValue);
    }
    willUpdate(changedProperties) {
      super.willUpdate(changedProperties);
      this.initialReflectedProperties.forEach((value, prop) => {
        if (changedProperties.has(prop) && this[prop] == null) {
          this[prop] = value;
        }
      });
    }
    firstUpdated(changedProperties) {
      super.firstUpdated(changedProperties);
      if (this.didSSR) {
        this.shadowRoot?.querySelectorAll("slot").forEach((slotElement) => {
          slotElement.dispatchEvent(new Event("slotchange", { bubbles: true, composed: false, cancelable: false }));
        });
      }
    }
    update(changedProperties) {
      try {
        super.update(changedProperties);
      } catch (e10) {
        if (this.didSSR && !this.hasUpdated) {
          const event = new Event("lit-hydration-error", { bubbles: true, composed: true, cancelable: false });
          event.error = e10;
          this.dispatchEvent(event);
        }
        throw e10;
      }
    }
    /**
     * @internal
     * Internal way to set styles across both client and server
     */
    setStyle(property2, value) {
      if (!this.style) {
        const str = buildStyleAttribute({
          // because this is going to be serialized to an HTML style attribute, need to transform the casing.
          property: camelToKebab(property2),
          value,
          element: this
        });
        if (str) {
          this.setAttribute("style", str);
        }
        return;
      }
      this.style[property2] = value;
    }
    /**
     * @internal
     * Internal way to set a CSS custom property across both client and server.
     */
    setStyleProperty(property2, value) {
      if (!this.style) {
        const str = buildStyleAttribute({
          // because this is going to be serialized to an HTML style attribute, need to transform the casing.
          property: property2,
          value,
          element: this
        });
        if (str) {
          this.setAttribute("style", str);
        }
        return;
      }
      this.style.setProperty(property2, value);
    }
    /**
     * @internal Given a native event, this function cancels it and dispatches it again from the host element using the desired
     * event options.
     */
    relayNativeEvent(event, eventOptions) {
      event.stopImmediatePropagation();
      this.dispatchEvent(
        new event.constructor(event.type, {
          ...event,
          ...eventOptions
        })
      );
    }
  };
  _hasRecordedInitialProperties = /* @__PURE__ */ new WeakMap();
  __decorateClass([
    n4()
  ], WebAwesomeElement.prototype, "dir", 2);
  __decorateClass([
    n4()
  ], WebAwesomeElement.prototype, "lang", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true, attribute: "did-ssr" })
  ], WebAwesomeElement.prototype, "didSSR", 2);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.QZIJJDLY.js
  var CustomErrorValidator = () => {
    return {
      observedAttributes: ["custom-error"],
      checkValidity(element) {
        const validity = {
          message: "",
          isValid: true,
          invalidKeys: []
        };
        if (element.customError) {
          validity.message = element.customError;
          validity.isValid = false;
          validity.invalidKeys = ["customError"];
        }
        return validity;
      }
    };
  };
  var WebAwesomeFormAssociatedElement = class extends WebAwesomeElement {
    constructor() {
      super();
      this.name = null;
      this.disabled = false;
      this.required = false;
      this.assumeInteractionOn = ["input"];
      this.validators = [];
      this.valueHasChanged = false;
      this.hasInteracted = false;
      this.customError = null;
      this.emittedEvents = [];
      this.emitInvalid = (e10) => {
        if (e10.target !== this) return;
        this.hasInteracted = true;
        this.dispatchEvent(new WaInvalidEvent());
      };
      this.handleInteraction = (event) => {
        const emittedEvents = this.emittedEvents;
        if (!emittedEvents.includes(event.type)) {
          emittedEvents.push(event.type);
        }
        if (emittedEvents.length === this.assumeInteractionOn?.length) {
          this.hasInteracted = true;
        }
      };
      if ("addEventListener" in this) {
        this.addEventListener("invalid", this.emitInvalid);
      }
    }
    /**
     * @internal
     * Validators are static because they have `observedAttributes`, essentially attributes to "watch"
     * for changes. Whenever these attributes change, we want to be notified and update the validator.
     */
    static get validators() {
      return o5 ? [] : [CustomErrorValidator()];
    }
    // Append all Validator "observedAttributes" into the "observedAttributes" so they can run.
    static get observedAttributes() {
      const parentAttrs = new Set(super.observedAttributes || []);
      for (const validator of this.validators) {
        if (!validator.observedAttributes) {
          continue;
        }
        for (const attr of validator.observedAttributes) {
          parentAttrs.add(attr);
        }
      }
      return [...parentAttrs];
    }
    connectedCallback() {
      super.connectedCallback();
      if (this.didSSR && !this.hasUpdated) {
        this.updateComplete.then(() => {
          this.updateValidity();
        });
      } else {
        this.updateValidity();
      }
      this.assumeInteractionOn.forEach((event) => {
        this.addEventListener?.(event, this.handleInteraction);
      });
    }
    firstUpdated(...args) {
      super.firstUpdated(...args);
      this.updateValidity();
    }
    willUpdate(changedProperties) {
      if (!o5 && changedProperties.has("customError")) {
        if (!this.customError) {
          this.customError = null;
        }
        this.setCustomValidity(this.customError || "");
      }
      if (changedProperties.has("value") || changedProperties.has("disabled") || changedProperties.has("defaultValue")) {
        const value = this.value;
        this.updateFormValue(value);
      }
      if (changedProperties.has("disabled")) {
        this.customStates.set("disabled", this.disabled);
        if (this.hasAttribute("disabled") || !o5 && !this.matches(":disabled")) {
          this.toggleAttribute("disabled", this.disabled);
        }
      }
      super.willUpdate(changedProperties);
      if (this.didSSR && !this.hasUpdated) {
        this.updateComplete.then(() => this.updateValidity());
      } else {
        this.updateValidity();
      }
    }
    /**
     * @internal
     */
    updateFormValue(value) {
      if (Array.isArray(value)) {
        if (this.name) {
          const formData = new FormData();
          for (const val of value) {
            formData.append(this.name, val);
          }
          this.setValue(formData, formData);
        }
      } else {
        this.setValue(value, value);
      }
    }
    get labels() {
      return this.internals.labels;
    }
    getForm() {
      return this.internals.form;
    }
    /**
     * By default, form controls are associated with the nearest containing `<form>` element. This attribute allows you
     * to place the form control outside of a form and associate it with the form that has this `id`. The form must be in
     * the same document or shadow root for this to work.
     */
    set form(val) {
      if (val) {
        this.setAttribute("form", val);
      } else {
        this.removeAttribute("form");
      }
    }
    get form() {
      return this.internals.form;
    }
    get validity() {
      return this.internals.validity;
    }
    // Not sure if this supports `novalidate`. Will need to test.
    get willValidate() {
      return this.internals.willValidate;
    }
    get validationMessage() {
      return this.internals.validationMessage;
    }
    checkValidity() {
      this.updateValidity();
      return this.internals.checkValidity();
    }
    reportValidity() {
      this.updateValidity();
      this.hasInteracted = true;
      return this.internals.reportValidity();
    }
    /**
     * @internal Override this to change where constraint validation popups are anchored.
     */
    get validationTarget() {
      return this.input || void 0;
    }
    setValidity(...args) {
      const flags = args[0];
      const message = args[1];
      let anchor = args[2];
      if (!anchor) {
        anchor = this.validationTarget;
      }
      this.internals.setValidity(flags, message, anchor || void 0);
      this.requestUpdate("validity");
      this.setCustomStates();
    }
    setCustomStates() {
      const required = Boolean(this.required);
      const isValid = this.internals.validity.valid;
      const hasInteracted = this.hasInteracted;
      this.customStates.set("required", required);
      this.customStates.set("optional", !required);
      this.customStates.set("invalid", !isValid);
      this.customStates.set("valid", isValid);
      this.customStates.set("user-invalid", !isValid && hasInteracted);
      this.customStates.set("user-valid", isValid && hasInteracted);
    }
    // Not for use inside a Validator. Custom errors are tracked so validators don't clear them by accident.
    /**
     * Sets a custom validation message. While the message is set, the form control is invalid and the message is shown
     * when validity is reported. Pass an empty string to clear it.
     */
    setCustomValidity(message) {
      if (!message) {
        this.customError = null;
        this.setValidity({});
        return;
      }
      this.customError = message;
      this.setValidity({ customError: true }, message, this.validationTarget);
    }
    formResetCallback() {
      this.resetValidity();
      this.hasInteracted = false;
      this.valueHasChanged = false;
      this.emittedEvents = [];
      this.updateValidity();
    }
    formDisabledCallback(isDisabled) {
      this.disabled = isDisabled;
      this.updateValidity();
    }
    /**
     * @internal
     * Called when the browser is trying to restore element’s state to state in which case reason is "restore", or when
     * the browser is trying to fulfill autofill on behalf of user in which case reason is "autocomplete". In the case of
     * "restore", state is a string, File, or FormData object previously set as the second argument to setFormValue.
     */
    formStateRestoreCallback(state, reason) {
      if (this.didSSR && !this.hasUpdated) {
        this.updateComplete.then(() => {
          this.value = state;
          if (reason === "restore") {
            this.resetValidity();
          }
          this.updateValidity();
        });
      } else {
        this.value = state;
        if (reason === "restore") {
          this.resetValidity();
        }
        this.updateValidity();
      }
    }
    setValue(...args) {
      const [value, state] = args;
      this.internals.setFormValue(value, state);
    }
    get allValidators() {
      const staticValidators = this.constructor.validators || [];
      const validators = this.validators || [];
      return [...staticValidators, ...validators];
    }
    /**
     * @internal Reset validity is a way of removing manual custom errors and native validation.
     */
    resetValidity() {
      this.setCustomValidity("");
      this.setValidity({});
    }
    updateValidity() {
      if (this.disabled || this.hasAttribute("disabled") || !this.willValidate) {
        this.resetValidity();
        return;
      }
      const validators = this.allValidators;
      if (!validators?.length) {
        return;
      }
      const flags = {
        // Don't trust custom errors from the Browser. Safari breaks the spec.
        customError: Boolean(this.customError)
      };
      const formControl = this.validationTarget || this.input || void 0;
      let finalMessage = "";
      for (const validator of validators) {
        const { isValid, message, invalidKeys } = validator.checkValidity(this);
        if (isValid) {
          continue;
        }
        if (!finalMessage) {
          finalMessage = message;
        }
        if (invalidKeys?.length >= 0) {
          invalidKeys.forEach((str) => flags[str] = true);
        }
      }
      if (!finalMessage) {
        finalMessage = this.validationMessage;
      }
      this.setValidity(flags, finalMessage, formControl);
    }
  };
  WebAwesomeFormAssociatedElement.formAssociated = true;
  __decorateClass([
    n4({ reflect: true })
  ], WebAwesomeFormAssociatedElement.prototype, "name", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WebAwesomeFormAssociatedElement.prototype, "disabled", 2);
  __decorateClass([
    n4({ state: true, attribute: false })
  ], WebAwesomeFormAssociatedElement.prototype, "valueHasChanged", 2);
  __decorateClass([
    n4({ state: true, attribute: false })
  ], WebAwesomeFormAssociatedElement.prototype, "hasInteracted", 2);
  __decorateClass([
    n4({ attribute: "custom-error", reflect: true })
  ], WebAwesomeFormAssociatedElement.prototype, "customError", 2);
  __decorateClass([
    n4({ attribute: false, state: true, type: Object })
  ], WebAwesomeFormAssociatedElement.prototype, "validity", 1);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.RPQJAXXR.js
  var DEPRECATION_MAP = {
    small: "s",
    medium: "m",
    large: "l"
  };
  var warned = /* @__PURE__ */ new Set();
  function warnDeprecatedSize(tagName, value) {
    if (value in DEPRECATION_MAP && !warned.has(`${tagName}:${value}`)) {
      warned.add(`${tagName}:${value}`);
      console.warn(
        `[${tagName}] size="${value}" is deprecated. Use size="${DEPRECATION_MAP[value]}" instead. The long-form value will be removed in the next major version.`
      );
    }
  }

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.RWNXKUCF.js
  var HasSlotController = class {
    constructor(host, ...slotNames) {
      this.slotNames = [];
      this.handleSlotChange = (event) => {
        const slot = event.target;
        if (this.slotNames.includes("[default]") && !slot.name || slot.name && this.slotNames.includes(slot.name)) {
          this.host.requestUpdate();
        }
      };
      (this.host = host).addController(this);
      this.slotNames = slotNames;
    }
    hasDefaultSlot() {
      if (!this.host.childNodes) {
        return false;
      }
      return [...this.host.childNodes].some((node) => {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== "") {
          return true;
        }
        if (node.nodeType === Node.ELEMENT_NODE) {
          const el = node;
          const tagName = el.tagName.toLowerCase();
          if (tagName === "wa-visually-hidden") {
            return false;
          }
          if (!el.hasAttribute("slot")) {
            return true;
          }
        }
        return false;
      });
    }
    hasNamedSlot(name) {
      return this.host.querySelector?.(`:scope > [slot="${name}"]`) !== null;
    }
    /**
     * @param slotName     - Name of the slot to look for
     * @param propertyName - Generally we infer via `withHeader` property on the host, but in cases where its different, you can specify a manual property name.
     */
    test(slotName, propertyName) {
      if (propertyName && this.host.didSSR && !this.host.hasUpdated) {
        return Boolean(this.host[propertyName]);
      }
      return slotName === "[default]" ? this.hasDefaultSlot() : this.hasNamedSlot(slotName);
    }
    hostConnected() {
      const shadowRoot = this.host.shadowRoot;
      if (shadowRoot && "addEventListener" in shadowRoot) {
        shadowRoot.addEventListener("slotchange", this.handleSlotChange);
      }
    }
    hostDisconnected() {
      const shadowRoot = this.host.shadowRoot;
      if (shadowRoot && "removeEventListener" in shadowRoot) {
        shadowRoot.removeEventListener("slotchange", this.handleSlotChange);
      }
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.G5ZZIGWB.js
  var size_styles_default = i`
  :host([size='xs']) {
    font-size: var(--wa-font-size-xs);
  }

  :host([size='s']),
  :host([size='small']) {
    font-size: var(--wa-font-size-s);
  }

  :host([size='m']),
  :host([size='medium']) {
    font-size: var(--wa-font-size-m);
  }

  :host([size='l']),
  :host([size='large']) {
    font-size: var(--wa-font-size-l);
  }

  :host([size='xl']) {
    font-size: var(--wa-font-size-xl);
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.XNTP7DEQ.js
  var variants_styles_default = i`
  :where(:root),
  .wa-neutral,
  :host([variant='neutral']) {
    --wa-color-fill-loud: var(--wa-color-neutral-fill-loud);
    --wa-color-fill-normal: var(--wa-color-neutral-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-neutral-fill-quiet);
    --wa-color-border-loud: var(--wa-color-neutral-border-loud);
    --wa-color-border-normal: var(--wa-color-neutral-border-normal);
    --wa-color-border-quiet: var(--wa-color-neutral-border-quiet);
    --wa-color-on-loud: var(--wa-color-neutral-on-loud);
    --wa-color-on-normal: var(--wa-color-neutral-on-normal);
    --wa-color-on-quiet: var(--wa-color-neutral-on-quiet);
  }

  .wa-brand,
  :host([variant='brand']) {
    --wa-color-fill-loud: var(--wa-color-brand-fill-loud);
    --wa-color-fill-normal: var(--wa-color-brand-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-brand-fill-quiet);
    --wa-color-border-loud: var(--wa-color-brand-border-loud);
    --wa-color-border-normal: var(--wa-color-brand-border-normal);
    --wa-color-border-quiet: var(--wa-color-brand-border-quiet);
    --wa-color-on-loud: var(--wa-color-brand-on-loud);
    --wa-color-on-normal: var(--wa-color-brand-on-normal);
    --wa-color-on-quiet: var(--wa-color-brand-on-quiet);
  }

  .wa-success,
  :host([variant='success']) {
    --wa-color-fill-loud: var(--wa-color-success-fill-loud);
    --wa-color-fill-normal: var(--wa-color-success-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-success-fill-quiet);
    --wa-color-border-loud: var(--wa-color-success-border-loud);
    --wa-color-border-normal: var(--wa-color-success-border-normal);
    --wa-color-border-quiet: var(--wa-color-success-border-quiet);
    --wa-color-on-loud: var(--wa-color-success-on-loud);
    --wa-color-on-normal: var(--wa-color-success-on-normal);
    --wa-color-on-quiet: var(--wa-color-success-on-quiet);
  }

  .wa-warning,
  :host([variant='warning']) {
    --wa-color-fill-loud: var(--wa-color-warning-fill-loud);
    --wa-color-fill-normal: var(--wa-color-warning-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-warning-fill-quiet);
    --wa-color-border-loud: var(--wa-color-warning-border-loud);
    --wa-color-border-normal: var(--wa-color-warning-border-normal);
    --wa-color-border-quiet: var(--wa-color-warning-border-quiet);
    --wa-color-on-loud: var(--wa-color-warning-on-loud);
    --wa-color-on-normal: var(--wa-color-warning-on-normal);
    --wa-color-on-quiet: var(--wa-color-warning-on-quiet);
  }

  .wa-danger,
  :host([variant='danger']) {
    --wa-color-fill-loud: var(--wa-color-danger-fill-loud);
    --wa-color-fill-normal: var(--wa-color-danger-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-danger-fill-quiet);
    --wa-color-border-loud: var(--wa-color-danger-border-loud);
    --wa-color-border-normal: var(--wa-color-danger-border-normal);
    --wa-color-border-quiet: var(--wa-color-danger-border-quiet);
    --wa-color-on-loud: var(--wa-color-danger-on-loud);
    --wa-color-on-normal: var(--wa-color-danger-on-normal);
    --wa-color-on-quiet: var(--wa-color-danger-on-quiet);
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.FXSW5TAK.js
  var button_styles_default = i`
  @layer wa-component {
    /* Apply relative positioning only when needed to position wa-badge
     * This avoids creating a new stacking context for every button
     */

    /*
     * This rule needs to be before
     * :host {
         &:has(wa-badge) { position: relative; }
       }
     * Or else Safari breaks due to some unknown issue with Safari's CSS handling.
     * https://github.com/shoelace-style/webawesome/issues/3113
     */
    :host(:has(wa-badge)) {
      position: relative;
    }

    :host {
      display: inline-block;

      /* Workaround because Chrome doesn't like :host(:has()) below
       * https://issues.chromium.org/issues/40062355
       * Firefox doesn't like this nested rule, so both are needed */
      &:has(wa-badge) {
        position: relative;
      }
    }
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    transition-property: background, border, box-shadow, color, opacity, transform;
    transition-duration: var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    transform-origin: center;
    cursor: pointer;
    padding: 0 var(--wa-form-control-padding-inline);
    font-family: inherit;
    font-size: inherit;
    font-weight: var(--wa-font-weight-action);
    height: var(--wa-form-control-height);
    width: 100%;

    background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));

    border-color: transparent;
    color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-form-control-border-radius));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-form-control-border-radius));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-form-control-border-radius));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-form-control-border-radius));
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
  }

  /* Hover and active transforms */
  .button:not(.disabled):not(.loading) {
    @media (hover: hover) {
      &:hover {
        transform: var(--wa-button-transform-hover);
      }
    }
    &:active {
      transform: var(--wa-button-transform-active);
    }

    @media (prefers-reduced-motion: reduce) {
      &:hover,
      &:active {
        transform: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled-outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='accent']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
        var(--wa-color-mix-active)
      );
    }
  }

  /* Focus states */
  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled state */
  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;

    /* When disabled, prevent mouse events from bubbling up from children */
    .button {
      pointer-events: none;
    }
  }

  /* Keep it last so Safari doesn't stop parsing this block */
  .button::-moz-focus-inner {
    border: 0;
  }

  /* Icon buttons */
  .button.is-icon-button {
    outline-offset: 2px;
    width: var(--wa-form-control-height);
    aspect-ratio: 1;
  }

  /* Icon buttons with a caret need to grow to fit both the icon and the caret */
  .button.is-icon-button.caret {
    width: auto;
    aspect-ratio: auto;
    min-width: var(--wa-form-control-height);
  }

  /* Pill modifier */
  :host([pill]) .button {
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-border-radius-pill));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-border-radius-pill));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-border-radius-pill));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-border-radius-pill));
  }

  /*
   * Label
   */

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .label {
    display: inline-block;
  }

  .is-icon-button .label {
    display: flex;
    justify-content: center;
  }

  .label::slotted(wa-icon) {
    align-self: center;
  }

  /*
   * Caret modifier
   */

  wa-icon[part='caret'] {
    display: flex;
    align-self: center;
    align-items: center;

    &::part(svg) {
      width: 0.875em;
      height: 0.875em;
    }

    .button:has(&) .end {
      display: none;
    }
  }

  /*
   * Loading modifier
   */

  .loading {
    position: relative;
    cursor: wait;

    .start,
    .label,
    .end,
    .caret {
      /* Hidden with opacity, not visibility, so the label stays in the accessibility tree */
      opacity: 0;

      /* Unlike visibility: hidden, opacity leaves the content clickable */
      pointer-events: none;
    }

    wa-spinner {
      --indicator-color: currentColor;
      --track-color: color-mix(in oklab, currentColor, transparent 90%);

      position: absolute;
      font-size: 1em;
      height: 1em;
      width: 1em;
      top: calc(50% - 0.5em);
      left: calc(50% - 0.5em);
    }
  }

  /*
   * Badges
   */

  .button ::slotted(wa-badge) {
    border-color: var(--wa-color-surface-default);
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  :host(:dir(rtl)) ::slotted(wa-badge) {
    translate: -50% -50%;
  }

  /*
  * Button spacing
  */

  slot[name='start']::slotted(*) {
    margin-inline-end: 0.75em;
  }

  slot[name='end']::slotted(*),
  .button:not(.visually-hidden-label) [part='caret'] {
    margin-inline-start: 0.75em;
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.PZAN6FPN.js
  function watch(propertyName, options) {
    const resolvedOptions = {
      waitUntilFirstUpdate: false,
      ...options
    };
    return (proto, decoratedFnName) => {
      const { update: update2 } = proto;
      const watchedProperties = Array.isArray(propertyName) ? propertyName : [propertyName];
      proto.update = function(changedProps) {
        watchedProperties.forEach((property) => {
          const key = property;
          if (changedProps.has(key)) {
            const oldValue = changedProps.get(key);
            const newValue = this[key];
            if (oldValue !== newValue) {
              if (!resolvedOptions.waitUntilFirstUpdate || this.hasUpdated) {
                this[decoratedFnName](oldValue, newValue);
              }
            }
          }
        });
        update2.call(this, changedProps);
      };
    };
  }

  // node_modules/@shoelace-style/localize/dist/index.js
  var connectedElements = /* @__PURE__ */ new Set();
  var translations = /* @__PURE__ */ new Map();
  var fallback;
  var documentDirection = "ltr";
  var documentLanguage = "en";
  var isClient = typeof MutationObserver !== "undefined" && typeof document !== "undefined" && typeof document.documentElement !== "undefined";
  if (isClient) {
    const documentElementObserver = new MutationObserver(update);
    documentDirection = document.documentElement.dir || "ltr";
    documentLanguage = document.documentElement.lang || navigator.language;
    documentElementObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir", "lang"]
    });
  }
  function registerTranslation(...translation2) {
    translation2.map((t7) => {
      const code = t7.$code.toLowerCase();
      if (translations.has(code)) {
        translations.set(code, Object.assign(Object.assign({}, translations.get(code)), t7));
      } else {
        translations.set(code, t7);
      }
      if (!fallback) {
        fallback = t7;
      }
    });
    update();
  }
  function update() {
    if (isClient) {
      documentDirection = document.documentElement.dir || "ltr";
      documentLanguage = document.documentElement.lang || navigator.language;
    }
    [...connectedElements.keys()].map((el) => {
      if (typeof el.requestUpdate === "function") {
        el.requestUpdate();
      }
    });
  }
  var LocalizeController = class {
    constructor(host) {
      this.host = host;
      this.host.addController(this);
    }
    hostConnected() {
      connectedElements.add(this.host);
    }
    hostDisconnected() {
      connectedElements.delete(this.host);
    }
    dir() {
      return `${this.host.dir || documentDirection}`.toLowerCase();
    }
    lang() {
      const lang = `${this.host.lang || documentLanguage}`.toLowerCase().replace(/_/g, "-");
      try {
        new Intl.Locale(lang);
        return lang;
      } catch (_a) {
        return fallback ? fallback.$code.toLowerCase() : "en";
      }
    }
    getTranslationData(lang) {
      var _a, _b;
      let locale;
      try {
        locale = new Intl.Locale(lang.replace(/_/g, "-"));
      } catch (_c) {
        return { locale: void 0, language: "", region: "", primary: void 0, secondary: void 0 };
      }
      const language = locale.language.toLowerCase();
      const region = (_b = (_a = locale.region) === null || _a === void 0 ? void 0 : _a.toLowerCase()) !== null && _b !== void 0 ? _b : "";
      const primary = translations.get(`${language}-${region}`);
      const secondary = translations.get(language);
      return { locale, language, region, primary, secondary };
    }
    exists(key, options) {
      var _a;
      const { primary, secondary } = this.getTranslationData((_a = options.lang) !== null && _a !== void 0 ? _a : this.lang());
      options = Object.assign({ includeFallback: false }, options);
      if (primary && primary[key] || secondary && secondary[key] || options.includeFallback && fallback && fallback[key]) {
        return true;
      }
      return false;
    }
    term(key, ...args) {
      const { primary, secondary } = this.getTranslationData(this.lang());
      let term;
      if (primary && primary[key]) {
        term = primary[key];
      } else if (secondary && secondary[key]) {
        term = secondary[key];
      } else if (fallback && fallback[key]) {
        term = fallback[key];
      } else {
        console.error(`No translation found for: ${String(key)}`);
        return String(key);
      }
      if (typeof term === "function") {
        return term(...args);
      }
      return term;
    }
    date(dateToFormat, options) {
      dateToFormat = new Date(dateToFormat);
      return new Intl.DateTimeFormat(this.lang(), options).format(dateToFormat);
    }
    number(numberToFormat, options) {
      numberToFormat = Number(numberToFormat);
      return isNaN(numberToFormat) ? "" : new Intl.NumberFormat(this.lang(), options).format(numberToFormat);
    }
    relativeTime(value, unit, options) {
      return new Intl.RelativeTimeFormat(this.lang(), options).format(value, unit);
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.6A2QCYWV.js
  var translation = {
    $code: "en",
    $name: "English",
    $dir: "ltr",
    alignCenter: "Align center",
    alignEnd: "Align end",
    alignJustify: "Justify",
    alignment: "Alignment",
    alignStart: "Align start",
    allTagsRemoved: "All tags removed",
    alternativeText: "Alternative text",
    am: "AM",
    apply: "Apply",
    autosizeColumn: "Autosize column",
    blockquote: "Blockquote",
    bold: "Bold",
    bulletList: "Bulleted list",
    caption: "Caption",
    captions: "Captions",
    carousel: "Carousel",
    cell: "Cell",
    chooseDate: "Choose date",
    chooseDecade: "Choose decade",
    chooseMonth: "Choose month",
    chooseTime: "Choose time",
    chooseYear: "Choose year",
    clearEntry: "Clear entry",
    clearFilter: "Clear filter",
    clearFormatting: "Clear formatting",
    clearSort: "Clear sort",
    close: "Close",
    closeCalendar: "Close calendar",
    closeTimeInput: "Close time picker",
    code: "Code",
    codeBlock: "Code block",
    collapseRow: "Collapse row",
    colorBlue: "Blue",
    colorGray: "Gray",
    colorGreen: "Green",
    colorOrange: "Orange",
    colorPink: "Pink",
    colorPurple: "Purple",
    colorRed: "Red",
    colorYellow: "Yellow",
    column: "Column",
    columnMenu: "Column options",
    columnMovedToPosition: (label, position, total) => `${label} moved to position ${position} of ${total}`,
    columns: "Columns",
    compactPageXOfY: (page, total) => `${page} of ${total}`,
    completed: "Completed",
    copied: "Copied",
    copy: "Copy",
    createOption: (value) => `Create "${value}"`,
    currentlyPlaying: "currently playing",
    currentValue: "Current value",
    date: "Date",
    datePickerKeyboardHelp: "Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",
    day: "Day",
    dayPeriod: "AM/PM",
    decrement: "Decrement",
    deleteColumn: "Delete column",
    deleteRow: "Delete row",
    deleteTable: "Delete table",
    deselectAllRows: "Deselect all rows",
    disabled: "Disabled",
    dropFileHere: "Drop file here or click to browse",
    dropFilesHere: "Drop files here or click to browse",
    editEmbed: "Edit embed",
    editImage: "Edit image",
    editLink: "Edit link",
    embed: "Embed",
    embedPlaceholder: "Paste a URL or embed code",
    embedRemoved: "Embed removed",
    embedUrl: "Embed URL",
    empty: "Empty",
    endDate: "End date",
    enterAtLeastNumCharacters: (min2) => `Enter at least ${min2} characters`,
    enterFullscreen: "Enter fullscreen",
    enterUpToNumCharacters: (max2) => `Enter up to ${max2} characters`,
    error: "Error",
    exitFullscreen: "Exit fullscreen",
    expandRow: "Expand row",
    filterByColumn: (label) => `Filter by ${label}`,
    filterFrom: "From",
    filterMax: "Max",
    filterMin: "Min",
    filterTo: "To",
    firstPage: "First page",
    formatMenu: "More formatting",
    formatting: "Formatting",
    goToSlide: (slide, count) => `Go to slide ${slide} of ${count}`,
    heading: "Heading",
    headingLevel: (level) => `Heading ${level}`,
    hideColumn: "Hide column",
    hidePassword: "Hide password",
    highlight: "Highlight",
    highlightColor: "Highlight color",
    horizontalRule: "Horizontal rule",
    hour: "Hour",
    image: "Image",
    imageRemoved: "Image removed",
    imageUrl: "Image URL",
    incompleteDate: "Enter a valid date.",
    increment: "Increment",
    indent: "Indent",
    inlineWithText: "In line with text",
    insertColumnAfter: "Insert column after",
    insertColumnBefore: "Insert column before",
    insertEmbed: "Insert embed",
    insertImage: "Insert image",
    insertLink: "Insert link",
    insertRowAbove: "Insert row above",
    insertRowBelow: "Insert row below",
    insertTable: "Insert table",
    insertTableOfSize: (rows, columns) => `Insert ${rows} by ${columns} table`,
    italic: "Italic",
    jumpBackwardX: (count) => `Jump back ${count} pages`,
    jumpForwardX: (count) => `Jump forward ${count} pages`,
    keyAlt: "Alt",
    keyCtrl: "Ctrl",
    keyShift: "Shift",
    lastPage: "Last page",
    lightbox: "Lightbox",
    link: "Link",
    linkRemoved: "Link removed",
    linkUrl: "Link URL",
    lists: "Lists",
    loading: "Loading",
    locked: "Locked",
    mediaLoadError: "Unable to load media",
    mergeCells: "Merge cells",
    minute: "Minute",
    month: "Month",
    moreOptions: "More Options",
    moveColumnAfter: "Move column after",
    moveColumnBefore: "Move column before",
    moveRowDown: "Move row down",
    moveRowUp: "Move row up",
    mute: "Mute",
    nextDecade: "Next decade",
    nextMonth: "Next month",
    nextPage: "Next page",
    nextSlide: "Next slide",
    nextVideo: "Next Video",
    nextYear: "Next year",
    noColor: "No color",
    noData: "No data",
    noOptions: "No options",
    noResults: "No matching results",
    noSuggestions: "No suggestions",
    notCompleted: "Not completed",
    now: "Now",
    numCharacters: (num) => {
      if (num === 1) return "1 character";
      return `${num} characters`;
    },
    numCharactersRemaining: (num) => {
      if (num === 1) return "1 character remaining";
      return `${num} characters remaining`;
    },
    numOptionsAvailable: (num) => {
      if (num === 0) return "No options available";
      if (num === 1) return "1 option available";
      return `${num} options available`;
    },
    numOptionsSelected: (num) => {
      if (num === 0) return "No options selected";
      if (num === 1) return "1 option selected";
      return `${num} options selected`;
    },
    numRowsCopied: (num) => num === 1 ? "1 row copied" : `${num} rows copied`,
    numRowsSelected: (num) => num === 1 ? "1 row selected" : `${num} rows selected`,
    openInNewTab: "Open in new tab",
    openLink: "Open link",
    optionPosition: (label, position, total) => `${label}, ${position} of ${total}`,
    optionsLoadError: "Options could not be loaded",
    orderedList: "Numbered list",
    outdent: "Outdent",
    pageXOfY: (page, total) => `Page ${page} of ${total}`,
    pagination: "Pagination",
    paragraph: "Paragraph",
    pasteAsPlainText: "Paste as plain text",
    pause: "Pause",
    pauseAnimation: "Pause animation",
    pictureInPicture: "Picture in picture",
    pinLeft: "Pin left",
    pinRight: "Pin right",
    play: "Play",
    playAnimation: "Play animation",
    playbackSpeed: "Playback speed",
    playlist: "Playlist",
    pm: "PM",
    previousDecade: "Previous decade",
    previousMonth: "Previous month",
    previousPage: "Previous page",
    previousSlide: "Previous slide",
    previousVideo: "Previous video",
    previousYear: "Previous year",
    progress: "Progress",
    rangeTooLong: (max2) => {
      if (max2 === 1) return "Select a range no longer than 1 day";
      return `Select a range no longer than ${max2} days`;
    },
    rangeTooShort: (min2) => {
      if (min2 === 1) return "Select a range at least 1 day long";
      return `Select a range at least ${min2} days long`;
    },
    readonly: "Read-only",
    redo: "Redo",
    remove: "Remove",
    removeLink: "Remove link",
    resetColumns: "Reset columns",
    resetColumnWidths: "Reset column widths",
    resize: "Resize",
    resizeColumn: "Resize column",
    row: "Row",
    rowsAndColumns: (rows, columns) => `${rows} rows, ${columns} columns`,
    rowsPerPage: "Rows per page",
    scrollableRegion: "Scrollable region",
    scrollToEnd: "Scroll to end",
    scrollToStart: "Scroll to start",
    search: "Search",
    second: "Second",
    seek: "Seek",
    seekProgress: (current, duration) => `${current} of ${duration}`,
    selectAColorFromTheScreen: "Select a color from the screen",
    selectAllRows: "Select all rows",
    selectCell: "Select cell",
    selectColumn: "Select column",
    selected: "Selected",
    selectedDateLabel: (date) => `Selected: ${date}`,
    selectedRangeLabel: (range) => `Selected range: ${range}`,
    selectGroup: "Select group",
    selectionCleared: "Selection cleared",
    selectRow: "Select row",
    selectTable: "Select table",
    showingNofMRows: (shown, total) => `Showing ${shown} of ${total} rows`,
    showingXtoYofZ: (start, end, total) => `${start}\u2013${end} of ${total}`,
    showPassword: "Show password",
    slideNum: (slide) => `Slide ${slide}`,
    sortAscending: "Sort ascending",
    sortColumn: "Sort column",
    sortDescending: "Sort descending",
    splitCell: "Split cell",
    startDate: "Start date",
    steps: "Steps",
    stepXOfY: (step, total) => `Step ${step} of ${total}`,
    strikethrough: "Strikethrough",
    subscript: "Subscript",
    suggestions: "Suggestions",
    suggestionsAvailable: (count) => count === 1 ? "1 suggestion available" : `${count} suggestions available`,
    suggestionsLoadError: "Suggestions could not be loaded",
    superscript: "Superscript",
    tableInserted: "Table inserted",
    tableOptions: "Table options",
    tableSize: "Table size",
    tagAdded: (tag) => `${tag} added`,
    tagAlreadyAdded: (tag) => `${tag} is already added`,
    tagInputKeyboardHelp: "Press Backspace or Delete to remove this tag.",
    tagRemoved: (tag) => `${tag} removed`,
    textColor: "Text color",
    textStyle: "Text style",
    time: "Time",
    timeInputKeyboardHelp: "Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",
    title: "Title",
    today: "Today",
    toggleColorFormat: "Toggle color format",
    toggleHeaderColumn: "Header column",
    toggleHeaderRow: "Header row",
    tooFewTags: (min2) => min2 === 1 ? "Add at least 1 tag" : `Add at least ${min2} tags`,
    tooManyTags: (max2) => max2 === 1 ? "Add no more than 1 tag" : `Add no more than ${max2} tags`,
    underline: "Underline",
    undo: "Undo",
    unmute: "Unmute",
    unpin: "Unpin",
    unpinColumn: "Unpin column",
    url: "URL",
    videoPlayer: "Video player",
    volume: "Volume",
    wrapTextEnd: "Image at end, text wraps",
    wrapTextStart: "Image at start, text wraps",
    year: "Year",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out"
  };
  registerTranslation(translation);
  var en_default = translation;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.I44XFDAB.js
  var LocalizeController2 = class extends LocalizeController {
    lang() {
      if (this.host.didSSR && !this.host.hasUpdated) {
        return this.host.lang || "en";
      }
      return super.lang();
    }
  };
  registerTranslation(en_default);

  // node_modules/lit-html/directive.js
  var t5 = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4, EVENT: 5, ELEMENT: 6 };
  var e6 = (t7) => (...e10) => ({ _$litDirective$: t7, values: e10 });
  var i5 = class {
    constructor(t7) {
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    _$AT(t7, e10, i9) {
      this._$Ct = t7, this._$AM = e10, this._$Ci = i9;
    }
    _$AS(t7, e10) {
      return this.update(t7, e10);
    }
    update(t7, e10) {
      return this.render(...e10);
    }
  };

  // node_modules/lit-html/directives/class-map.js
  var e7 = e6(class extends i5 {
    constructor(t7) {
      if (super(t7), t7.type !== t5.ATTRIBUTE || "class" !== t7.name || t7.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
    }
    render(t7) {
      return " " + Object.keys(t7).filter((s4) => t7[s4]).join(" ") + " ";
    }
    update(s4, [i9]) {
      if (void 0 === this.st) {
        this.st = /* @__PURE__ */ new Set(), void 0 !== s4.strings && (this.nt = new Set(s4.strings.join(" ").split(/\s/).filter((t7) => "" !== t7)));
        for (const t7 in i9) i9[t7] && !this.nt?.has(t7) && this.st.add(t7);
        return this.render(i9);
      }
      const r8 = s4.element.classList;
      for (const t7 of this.st) t7 in i9 || (r8.remove(t7), this.st.delete(t7));
      for (const t7 in i9) {
        const s5 = !!i9[t7];
        s5 === this.st.has(t7) || this.nt?.has(t7) || (s5 ? (r8.add(t7), this.st.add(t7)) : (r8.remove(t7), this.st.delete(t7)));
      }
      return E;
    }
  });

  // node_modules/lit-html/directives/if-defined.js
  var o7 = (o11) => o11 ?? A;

  // node_modules/lit-html/static.js
  var a3 = /* @__PURE__ */ Symbol.for("");
  var o8 = (t7) => {
    if (t7?.r === a3) return t7?._$litStatic$;
  };
  var i6 = (t7, ...r8) => ({ _$litStatic$: r8.reduce((r9, e10, a4) => r9 + ((t8) => {
    if (void 0 !== t8._$litStatic$) return t8._$litStatic$;
    throw Error(`Value passed to 'literal' function must be a 'literal' result: ${t8}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`);
  })(e10) + t7[a4 + 1], t7[0]), r: a3 });
  var l3 = /* @__PURE__ */ new Map();
  var n5 = (t7) => (r8, ...e10) => {
    const a4 = e10.length;
    let s4, i9;
    const n7 = [], u4 = [];
    let c5, $3 = 0, f3 = false;
    for (; $3 < a4; ) {
      for (c5 = r8[$3]; $3 < a4 && void 0 !== (i9 = e10[$3], s4 = o8(i9)); ) c5 += s4 + r8[++$3], f3 = true;
      $3 !== a4 && u4.push(i9), n7.push(c5), $3++;
    }
    if ($3 === a4 && n7.push(r8[a4]), f3) {
      const t8 = n7.join("$$lit$$");
      void 0 === (r8 = l3.get(t8)) && (n7.raw = n7, l3.set(t8, r8 = n7)), e10 = u4;
    }
    return t7(r8, ...e10);
  };
  var u3 = n5(b2);
  var c4 = n5(w);
  var $2 = n5(T);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.UTUZX7MH.js
  var WaButton = class extends WebAwesomeFormAssociatedElement {
    constructor() {
      super(...arguments);
      this.assumeInteractionOn = ["click"];
      this.hasSlotController = new HasSlotController(this, "[default]", "start", "end");
      this.localize = new LocalizeController2(this);
      this.invalid = false;
      this.isIconButton = false;
      this.title = "";
      this.variant = "neutral";
      this.appearance = "accent";
      this.size = "m";
      this.withCaret = false;
      this.withStart = false;
      this.withEnd = false;
      this.disabled = false;
      this.loading = false;
      this.pill = false;
      this.type = "button";
    }
    static get validators() {
      return [...super.validators, MirrorValidator()];
    }
    handleSizeChange() {
      warnDeprecatedSize(this.localName, this.size);
    }
    constructLightDOMButton() {
      const button = document.createElement("button");
      for (const attribute of this.attributes) {
        if (attribute.name === "style") {
          continue;
        }
        button.setAttribute(attribute.name, attribute.value);
      }
      button.type = this.type;
      button.style.position = "absolute !important";
      button.style.width = "0 !important";
      button.style.height = "0 !important";
      button.style.clipPath = "inset(50%) !important";
      button.style.overflow = "hidden !important";
      button.style.whiteSpace = "nowrap !important";
      if (this.name) {
        button.name = this.name;
      }
      button.value = this.value || "";
      return button;
    }
    handleClick(event) {
      if (this.disabled || this.loading) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      if (this.type !== "submit" && this.type !== "reset") {
        return;
      }
      const form = this.getForm();
      if (!form) return;
      let handled = false;
      const activate = () => {
        if (handled) {
          return;
        }
        handled = true;
        window.removeEventListener("click", onWindowClick);
        if (event.defaultPrevented) {
          return;
        }
        const lightDOMButton = this.constructLightDOMButton();
        this.parentElement?.append(lightDOMButton);
        lightDOMButton.click();
        lightDOMButton.remove();
      };
      const onWindowClick = (e10) => {
        if (e10 === event) {
          activate();
        }
      };
      window.addEventListener("click", onWindowClick);
      setTimeout(activate);
    }
    handleInvalid() {
      this.dispatchEvent(new WaInvalidEvent());
    }
    handleLabelSlotChange() {
      const nodes = this.labelSlot.assignedNodes({ flatten: true });
      let hasIconLabel = false;
      let hasIcon = false;
      let hasText = false;
      let hasOtherElements = false;
      [...nodes].forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const element = node;
          if (element.localName === "wa-icon") {
            hasIcon = true;
            if (!hasIconLabel) hasIconLabel = element.label !== void 0;
          } else {
            hasOtherElements = true;
          }
        } else if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent?.trim() || "";
          if (text.length > 0) {
            hasText = true;
          }
        }
      });
      this.isIconButton = hasIcon && !hasText && !hasOtherElements;
      this.customStates.set("icon-button", this.isIconButton);
      if (this.isIconButton && !hasIconLabel) {
        console.warn(
          'Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',
          this
        );
      }
    }
    isButton() {
      return this.href ? false : true;
    }
    isLink() {
      return this.href ? true : false;
    }
    handleDisabledChange() {
      this.customStates.set("disabled", this.disabled);
      this.updateValidity();
    }
    handleHrefChange() {
      this.customStates.set("link", this.isLink());
    }
    handleLoadingChange() {
      this.customStates.set("loading", this.loading);
    }
    // eslint-disable-next-line
    setValue(..._args) {
    }
    /** Simulates a click on the button. */
    click() {
      this.button.click();
    }
    /** Sets focus on the button. */
    focus(options) {
      this.button.focus(options);
    }
    /** Removes focus from the button. */
    blur() {
      this.button.blur();
    }
    render() {
      const isLink = this.isLink();
      const tag = isLink ? i6`a` : i6`button`;
      return u3`
      <${tag}
        part="base button"
        class=${e7({
        button: true,
        caret: this.withCaret,
        disabled: this.disabled,
        loading: this.loading,
        rtl: this.localize.dir() === "rtl",
        "has-label": this.hasSlotController.test("[default]"),
        "has-start": this.hasSlotController.test("start", "withStart"),
        "has-end": this.hasSlotController.test("end", "withEnd"),
        "is-icon-button": this.isIconButton
      })}
        ?disabled=${o7(isLink ? void 0 : this.disabled)}
        type=${o7(isLink ? void 0 : this.type)}
        title=${this.title}
        name=${o7(isLink ? void 0 : this.name)}
        value=${o7(isLink ? void 0 : this.value)}
        href=${o7(isLink ? this.href : void 0)}
        target=${o7(isLink ? this.target : void 0)}
        download=${o7(isLink ? this.download : void 0)}
        rel=${o7(isLink && this.rel ? this.rel : void 0)}
        role=${o7(isLink ? void 0 : "button")}
        aria-disabled=${o7(isLink && this.disabled ? "true" : void 0)}
        aria-busy=${this.loading ? "true" : "false"}
        tabindex=${this.disabled ? "-1" : "0"}
        @invalid=${this.isButton() ? this.handleInvalid : null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret ? u3`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              ` : ""}
        ${this.loading ? u3`<wa-spinner part="spinner"></wa-spinner>` : ""}
      </${tag}>
    `;
    }
  };
  WaButton.shadowRootOptions = { ...WebAwesomeFormAssociatedElement.shadowRootOptions, delegatesFocus: true };
  WaButton.css = [button_styles_default, variants_styles_default, size_styles_default];
  __decorateClass([
    e5(".button")
  ], WaButton.prototype, "button", 2);
  __decorateClass([
    e5("slot:not([name])")
  ], WaButton.prototype, "labelSlot", 2);
  __decorateClass([
    r5()
  ], WaButton.prototype, "invalid", 2);
  __decorateClass([
    r5()
  ], WaButton.prototype, "isIconButton", 2);
  __decorateClass([
    n4()
  ], WaButton.prototype, "title", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaButton.prototype, "variant", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaButton.prototype, "appearance", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaButton.prototype, "size", 2);
  __decorateClass([
    watch("size")
  ], WaButton.prototype, "handleSizeChange", 1);
  __decorateClass([
    n4({ attribute: "with-caret", type: Boolean, reflect: true })
  ], WaButton.prototype, "withCaret", 2);
  __decorateClass([
    n4({ attribute: "with-start", type: Boolean })
  ], WaButton.prototype, "withStart", 2);
  __decorateClass([
    n4({ attribute: "with-end", type: Boolean })
  ], WaButton.prototype, "withEnd", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaButton.prototype, "disabled", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaButton.prototype, "loading", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaButton.prototype, "pill", 2);
  __decorateClass([
    n4()
  ], WaButton.prototype, "type", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaButton.prototype, "name", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaButton.prototype, "value", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaButton.prototype, "href", 2);
  __decorateClass([
    n4()
  ], WaButton.prototype, "target", 2);
  __decorateClass([
    n4()
  ], WaButton.prototype, "rel", 2);
  __decorateClass([
    n4()
  ], WaButton.prototype, "download", 2);
  __decorateClass([
    n4({ attribute: "formaction" })
  ], WaButton.prototype, "formAction", 2);
  __decorateClass([
    n4({ attribute: "formenctype" })
  ], WaButton.prototype, "formEnctype", 2);
  __decorateClass([
    n4({ attribute: "formmethod" })
  ], WaButton.prototype, "formMethod", 2);
  __decorateClass([
    n4({ attribute: "formnovalidate", type: Boolean })
  ], WaButton.prototype, "formNoValidate", 2);
  __decorateClass([
    n4({ attribute: "formtarget" })
  ], WaButton.prototype, "formTarget", 2);
  __decorateClass([
    watch("disabled", { waitUntilFirstUpdate: true })
  ], WaButton.prototype, "handleDisabledChange", 1);
  __decorateClass([
    watch("href")
  ], WaButton.prototype, "handleHrefChange", 1);
  __decorateClass([
    watch("loading", { waitUntilFirstUpdate: true })
  ], WaButton.prototype, "handleLoadingChange", 1);
  WaButton = __decorateClass([
    t3("wa-button")
  ], WaButton);
  WaButton.disableWarning?.("change-in-update");

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.W7A2VLCT.js
  var spinner_styles_default = i`
  :host {
    --track-width: 2px;
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-color: var(--wa-color-brand-fill-loud);
    --speed: 2s;
    --size: 1em;

    /*
      Resizing a spinner element using anything but font-size will break the animation because the animation uses em
      units. Therefore, if a spinner is used in a flex container without \`flex: none\` applied, the spinner can
      grow/shrink and break the animation. The use of \`flex: none\` on the host element prevents this by always having
      the spinner sized according to its actual dimensions.
    */
    flex: none;
    display: inline-flex;
    width: var(--size);
    height: var(--size);
  }

  svg {
    width: 100%;
    height: 100%;
    aspect-ratio: 1;
    animation: spin var(--speed) linear infinite;
  }

  .track,
  .indicator {
    --radius: calc(var(--size) / 2 - var(--track-width) / 2);
    --circumference: calc(var(--radius) * 2 * 3.141592654);

    cx: calc(var(--size) / 2);
    cy: calc(var(--size) / 2);
    r: var(--radius);
    fill: none;
    stroke-width: var(--track-width);
  }

  .track {
    stroke: var(--track-color);
  }

  .indicator {
    stroke: var(--indicator-color);
    stroke-linecap: round;
    stroke-dasharray: calc(0.597 * var(--circumference)), calc(0.796 * var(--circumference));
    stroke-dashoffset: calc(-0.04 * var(--circumference));
    animation: dash 1.5s ease-in-out infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: calc(0.008 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.278 * var(--circumference));
    }
    100% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.987 * var(--circumference));
    }
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.F5GCMWEA.js
  var WaSpinner = class extends WebAwesomeElement {
    constructor() {
      super(...arguments);
      this.localize = new LocalizeController2(this);
    }
    render() {
      return b2`
      <svg
        part="base spinner"
        role="progressbar"
        aria-label=${this.localize.term("loading")}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `;
    }
  };
  WaSpinner.css = spinner_styles_default;
  WaSpinner = __decorateClass([
    t3("wa-spinner")
  ], WaSpinner);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.Q3VTLUCL.js
  var icon_styles_default = i`
  :host {
    --primary-color: currentColor;
    --primary-opacity: 1;
    --secondary-color: currentColor;
    --secondary-opacity: 0.4;
    --rotate-angle: 0deg;

    box-sizing: content-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: -0.125em;
  }

  /* #region Canvas — the box the icon is centered within (mirrors Font Awesome's icon canvas). Orthogonal to font-size. */

  /* Fixed width (default): 1.25em × 1em (20 × 16px) */
  :host(:not([canvas])),
  :host([canvas='fixed']) {
    width: 1.25em;
    height: 1em;
    min-width: 1.25em; /* <-- this is what Safari respects for intrinsic */
    min-height: 1em;
  }

  /* Auto: hug the icon's width. \`auto-width\` is the deprecated alias for canvas="auto". */
  :host([canvas='auto']),
  :host([auto-width]:not([canvas])) {
    width: auto;
    height: 1em;
  }

  /* Square: 1.25em × 1.25em (20 × 20px) */
  :host([canvas='square']) {
    width: 1.25em;
    height: 1.25em;
    min-width: 1.25em;
    min-height: 1.25em;
  }

  /* Roomy: 1.5em × 1.5em (24 × 24px) */
  :host([canvas='roomy']) {
    width: 1.5em;
    height: 1.5em;
    min-width: 1.5em;
    min-height: 1.5em;
  }

  /* #endregion */

  svg {
    /* NOTE: Avoid setting fill here. A stylesheet rule beats SVG presentation attributes, breaking stroke-based
       libraries like Lucide (fill="none" stroke="currentColor") and attribute-based mutators (issue #1733). The default
       library applies fill="currentColor" in its mutator instead. */
    height: 1em;
    overflow: visible;
    width: auto;

    /* Sprite sheet svgs have no viewBox or width, so default to square instead of 300px */
    &:not([viewBox], [width]) {
      aspect-ratio: 1;
    }

    /* Duotone colors with path-specific opacity fallback */
    path[data-duotone-primary] {
      color: var(--primary-color);
      opacity: var(--path-opacity, var(--primary-opacity));
    }

    path[data-duotone-secondary] {
      color: var(--secondary-color);
      opacity: var(--path-opacity, var(--secondary-opacity));
    }
  }

  /* Rotation */
  :host([rotate]) {
    transform: rotate(var(--rotate-angle, 0deg));
  }

  /* Flipping */
  :host([flip='x']) {
    transform: scaleX(-1);
  }
  :host([flip='y']) {
    transform: scaleY(-1);
  }
  :host([flip='both']) {
    transform: scale(-1, -1);
  }

  /* Rotation and Flipping combined */
  :host([rotate][flip='x']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleX(-1);
  }
  :host([rotate][flip='y']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleY(-1);
  }
  :host([rotate][flip='both']) {
    transform: rotate(var(--rotate-angle, 0deg)) scale(-1, -1);
  }

  /* #region Animations — ported from Font Awesome 7.3 (--fa-* props mapped to wa-icon's --* names) */

  :host([animation='beat']) {
    animation-name: beat;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='bounce']) {
    animation-name: bounce;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
  }

  :host([animation='fade']) {
    animation-name: fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='beat-fade']) {
    animation-name: beat-fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip']) {
    animation-name: flip;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.5s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip-360']) {
    animation-name: flip-360;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='shake']) {
    animation-name: shake;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.75s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='spin']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-pulse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, steps(8));
  }

  /* spin-reverse is FA's reverse modifier expressed as a standalone value; reverse any spin via --animation-direction: reverse */
  :host([animation='spin-reverse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, reverse);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap']) {
    animation-name: spin-snap;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-4']) {
    animation-name: spin-snap-4;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2.4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-8']) {
    animation-name: spin-snap-8;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='buzz']) {
    animation-name: buzz;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.6s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='wag']) {
    animation-name: wag;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: bottom center;
  }

  :host([animation='float']) {
    animation-name: float;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
    will-change: transform;
  }

  :host([animation='swing']) {
    animation-name: swing;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: top center;
  }

  :host([animation='jello']) {
    animation-name: jello;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
  }

  @media (prefers-reduced-motion: reduce) {
    :host([animation='beat']),
    :host([animation='bounce']),
    :host([animation='fade']),
    :host([animation='beat-fade']),
    :host([animation='flip']),
    :host([animation='flip-360']),
    :host([animation='shake']),
    :host([animation='spin']),
    :host([animation='spin-pulse']),
    :host([animation='spin-reverse']),
    :host([animation='spin-snap']),
    :host([animation='spin-snap-4']),
    :host([animation='spin-snap-8']),
    :host([animation='buzz']),
    :host([animation='wag']),
    :host([animation='float']),
    :host([animation='swing']),
    :host([animation='jello']) {
      animation: none !important;
      transition: none !important;
    }
  }

  /* #endregion */

  /* #region Keyframes — ported verbatim from Font Awesome 7.3 */

  @keyframes beat {
    0% {
      transform: scale(1);
    }
    25% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    45% {
      transform: scale(calc(1.22 * var(--beat-scale, 1.22)));
    }
    65% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    90% {
      transform: scale(1);
    }
  }

  @keyframes bounce {
    0% {
      transform: scale(1, 1) translateY(0);
      /* No fallback by design (ported from FA 7.3): the first segment uses the user's --animation-timing or the CSS
         initial ease, while the explicit cubic-beziers on later stops drive the bounce physics. */
      animation-timing-function: var(--animation-timing);
    }
    14% {
      transform: scale(var(--bounce-start-scale-x, 1.06), var(--bounce-start-scale-y, 0.94))
        translateY(var(--bounce-anticipation, 3px));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    32% {
      transform: scale(var(--bounce-jump-scale-x, 0.94), var(--bounce-jump-scale-y, 1.12))
        translateY(calc(-1 * var(--bounce-height, 0.5em)));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    52% {
      transform: scale(1, 1) translateY(calc(-1 * var(--bounce-height, 0.5em) * 1.1));
      animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
    }
    70% {
      transform: scale(var(--bounce-land-scale-x, 1.06), var(--bounce-land-scale-y, 0.92)) translateY(0);
      animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
    }
    85% {
      transform: scale(0.98, 1.04) translateY(calc(-2px * var(--bounce-rebound, 1)));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: scale(1, 1) translateY(0);
    }
  }

  @keyframes fade {
    0% {
      opacity: 1;
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    40% {
      opacity: var(--fade-opacity, 0.4);
      transform: scale(0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes beat-fade {
    0% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    25% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    45% {
      opacity: 1;
      transform: scale(var(--beat-fade-scale, 1.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    65% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
    }
  }

  @keyframes flip {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    35% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: linear;
    }
    65% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.5));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    92% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes flip-360 {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    50% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    80% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes shake {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(35deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    20% {
      transform: rotate(-22deg) translateX(-1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    35% {
      transform: rotate(15deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    50% {
      transform: rotate(-9deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    65% {
      transform: rotate(5deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    78% {
      transform: rotate(-3deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    90% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    12% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    16.67% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    28.67% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    33.33% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    45.33% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    62% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    66.67% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    78.67% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    83.33% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    95.33% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-4 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    15% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    40% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    65% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    90% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-8 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    9% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    12.5% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    21.5% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    34% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    37.5% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    46.5% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    59% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    62.5% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    71.5% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    84% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    87.5% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    96.5% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes buzz {
    0% {
      transform: translateX(0) rotate(0deg);
      animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
    }
    5% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.5deg);
    }
    10% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.5deg);
    }
    15% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.3deg);
    }
    20% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.3deg);
    }
    25% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.7)) rotate(0.2deg);
    }
    30% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
    }
    35% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.4)) rotate(0.1deg);
    }
    40% {
      transform: translateX(0) rotate(0deg);
    }
    100% {
      transform: translateX(0) rotate(0deg);
    }
  }

  @keyframes wag {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    12% {
      transform: rotate(var(--wag-angle, 12deg));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    24% {
      transform: rotate(2deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    36% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.85));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    48% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    58% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.6));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes float {
    0% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    15% {
      transform: translateY(calc(-0.4 * var(--float-height, 6px))) translateX(var(--float-drift, 1px))
        rotate(var(--float-tilt, 1deg)) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    35% {
      transform: translateY(calc(-1 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-stretch-x, 0.98), var(--float-stretch-y, 1.03));
      animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
    }
    50% {
      transform: translateY(calc(-0.92 * var(--float-height, 6px))) translateX(calc(-0.5 * var(--float-drift, 1px)))
        rotate(calc(-0.5 * var(--float-tilt, 1deg))) scale(0.995, 1.01);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    70% {
      transform: translateY(calc(-0.3 * var(--float-height, 6px))) translateX(calc(-1 * var(--float-drift, 1px)))
        rotate(calc(-1 * var(--float-tilt, 1deg))) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    90% {
      transform: translateY(calc(0.05 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
    }
  }

  @keyframes swing {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(var(--swing-angle, 22deg));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    18% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.85));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    28% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.65));
      animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
    }
    38% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.45));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    56% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.1));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    64% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes jello {
    0% {
      transform: scale(1, 1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    12% {
      transform: scale(var(--jello-scale-x, 1.15), calc(2 - var(--jello-scale-x, 1.15)));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    24% {
      transform: scale(calc(2 - var(--jello-scale-y, 1.12)), var(--jello-scale-y, 1.12));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    36% {
      transform: scale(
        calc(1 + (var(--jello-scale-x, 1.15) - 1) * 0.5),
        calc(2 - (1 + (var(--jello-scale-x, 1.15) - 1) * 0.5))
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: scale(
        calc(2 - (1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)),
        calc(1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    58% {
      transform: scale(1.02, 0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: scale(1, 1);
    }
    100% {
      transform: scale(1, 1);
    }
  }

  /* #endregion */
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.PM4OOGCP.js
  var defaultIconFamily = "";
  var defaultIconVariant = "";
  function getDefaultIconFamily() {
    if (!defaultIconFamily) {
      defaultIconFamily = document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family") || "classic";
    }
    return defaultIconFamily;
  }
  function getDefaultIconVariant() {
    if (!defaultIconVariant) {
      defaultIconVariant = document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant") || "solid";
    }
    return defaultIconVariant;
  }

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.NX2QTWKA.js
  var iconPath = "";
  var kitCode;
  function getIconPath() {
    return iconPath.replace(/\/$/, "");
  }
  function getKitCode() {
    if (kitCode === void 0) {
      kitCode = document.querySelector("[data-fa-kit-code]")?.getAttribute("data-fa-kit-code") || "";
    }
    return kitCode;
  }

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.VTRXK6S6.js
  var FA_VERSION = "7.3.0";
  function getIconFolder(_name, family, variant) {
    let folder = "solid";
    if (family === "chisel") {
      folder = "chisel-regular";
    }
    if (family === "etch") {
      folder = "etch-solid";
    }
    if (family === "graphite") {
      folder = "graphite-thin";
    }
    if (family === "jelly") {
      folder = "jelly-regular";
      if (variant === "duo-regular") folder = "jelly-duo-regular";
      if (variant === "fill-regular") folder = "jelly-fill-regular";
    }
    if (family === "jelly-duo") {
      folder = "jelly-duo-regular";
    }
    if (family === "jelly-fill") {
      folder = "jelly-fill-regular";
    }
    if (family === "notdog") {
      if (variant === "solid") folder = "notdog-solid";
      if (variant === "duo-solid") folder = "notdog-duo-solid";
    }
    if (family === "notdog-duo") {
      folder = "notdog-duo-solid";
    }
    if (family === "slab") {
      if (variant === "solid" || variant === "regular") folder = "slab-regular";
      if (variant === "press-regular") folder = "slab-press-regular";
    }
    if (family === "slab-press") {
      folder = "slab-press-regular";
    }
    if (family === "slab-duo") {
      folder = "slab-duo-regular";
    }
    if (family === "slab-press-duo") {
      folder = "slab-press-duo-regular";
    }
    if (family === "thumbprint") {
      folder = "thumbprint-light";
    }
    if (family === "utility") {
      folder = "utility-semibold";
    }
    if (family === "utility-duo") {
      folder = "utility-duo-semibold";
    }
    if (family === "utility-fill") {
      folder = "utility-fill-semibold";
    }
    if (family === "whiteboard") {
      folder = "whiteboard-semibold";
    }
    if (family === "mosaic") {
      folder = "mosaic-solid";
    }
    if (family === "pixel") {
      folder = "pixel-regular";
    }
    if (family === "vellum") {
      folder = "vellum-solid";
    }
    if (family === "classic") {
      if (variant === "thin") folder = "thin";
      if (variant === "light") folder = "light";
      if (variant === "regular") folder = "regular";
      if (variant === "solid") folder = "solid";
    }
    if (family === "duotone") {
      if (variant === "thin") folder = "duotone-thin";
      if (variant === "light") folder = "duotone-light";
      if (variant === "regular") folder = "duotone-regular";
      if (variant === "solid") folder = "duotone";
    }
    if (family === "sharp") {
      if (variant === "thin") folder = "sharp-thin";
      if (variant === "light") folder = "sharp-light";
      if (variant === "regular") folder = "sharp-regular";
      if (variant === "solid") folder = "sharp-solid";
    }
    if (family === "sharp-duotone") {
      if (variant === "thin") folder = "sharp-duotone-thin";
      if (variant === "light") folder = "sharp-duotone-light";
      if (variant === "regular") folder = "sharp-duotone-regular";
      if (variant === "solid") folder = "sharp-duotone-solid";
    }
    if (family === "brands") {
      folder = "brands";
    }
    return folder;
  }
  function getIconUrl(name, family, variant) {
    const folder = getIconFolder(name, family, variant);
    const iconBase = getIconPath();
    if (iconBase) {
      return `${iconBase}/${folder}/${name}.svg`;
    }
    const kitCode2 = getKitCode();
    const isPro = kitCode2.length > 0;
    return isPro ? `https://ka-p.fontawesome.com/releases/v${FA_VERSION}/svgs/${folder}/${name}.svg?token=${encodeURIComponent(kitCode2)}` : `https://ka-f.fontawesome.com/releases/v${FA_VERSION}/svgs/${folder}/${name}.svg`;
  }
  var library = {
    name: "default",
    resolver: (name, family, variant) => {
      return getIconUrl(name, family || getDefaultIconFamily(), variant || getDefaultIconVariant());
    },
    mutator: (svg, hostEl) => {
      if (!svg.hasAttribute("fill")) {
        svg.setAttribute("fill", "currentColor");
      }
      if (hostEl && !svg.hasAttribute("data-duotone-initialized")) {
        const family = hostEl.family || getDefaultIconFamily();
        const { variant } = hostEl;
        if (
          // Duotone
          family === "duotone" || // Sharp duotone
          family === "sharp-duotone" || // Notdog duo (correct usage: family="notdog-duo")
          family === "notdog-duo" || // NOTE: family="notdog" variant="duo-solid" is deprecated
          family === "notdog" && variant === "duo-solid" || // Jelly duo (correct usage: family="jelly-duo")
          family === "jelly-duo" || // NOTE: family="jelly" variant="duo-regular" is deprecated
          family === "jelly" && variant === "duo-regular" || // Utility duo (correct usage: family="utility-duo")
          family === "utility-duo" || // Slab duo (new in 7.3)
          family === "slab-duo" || family === "slab-press-duo" || // Thumbprint
          family === "thumbprint"
        ) {
          const paths = [...svg.querySelectorAll("path")];
          const primaryPath = paths.find((p4) => !p4.hasAttribute("opacity"));
          const secondaryPath = paths.find((p4) => p4.hasAttribute("opacity"));
          if (!primaryPath || !secondaryPath) return;
          primaryPath.setAttribute("data-duotone-primary", "");
          secondaryPath.setAttribute("data-duotone-secondary", "");
          if (hostEl.swapOpacity && primaryPath && secondaryPath) {
            const originalOpacity = secondaryPath.getAttribute("opacity") || "0.4";
            primaryPath.style.setProperty("--path-opacity", originalOpacity);
            secondaryPath.style.setProperty("--path-opacity", "1");
          }
          svg.setAttribute("data-duotone-initialized", "");
        }
      }
    }
  };
  var library_default_default = library;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.NRKYOGEO.js
  var systemIconSets = {};

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.IBWPWE2X.js
  function dataUri(svg) {
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }
  var icons = {
    //
    // Solid variant
    //
    solid: {
      "align-center": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>`,
      "align-justify": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>`,
      "align-left": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>`,
      "align-right": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>`,
      "arrow-down": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>`,
      "arrow-up": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>`,
      "arrow-up-right-from-square": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>`,
      backward: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>`,
      "backward-step": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>`,
      bars: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>`,
      "angles-left": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>`,
      "angles-right": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>`,
      bold: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>`,
      check: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>`,
      "chevron-down": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>`,
      "chevron-left": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>`,
      "chevron-right": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>`,
      circle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>`,
      "closed-captioning": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>`,
      "closed-captioning-slash": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>`,
      code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>`,
      compress: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>`,
      ellipsis: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>`,
      "ellipsis-vertical": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>`,
      eraser: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>`,
      expand: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>`,
      eyedropper: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>`,
      "fill-drip": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>`,
      film: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>`,
      filter: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>`,
      font: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>`,
      forward: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>`,
      file: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>`,
      "file-audio": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>`,
      "file-code": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>`,
      "file-excel": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>`,
      "file-image": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>`,
      "file-pdf": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>`,
      "file-powerpoint": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>`,
      "file-video": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>`,
      "file-word": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>`,
      "file-zipper": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>`,
      "forward-step": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>`,
      gauge: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>`,
      gear: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>`,
      "grip-lines": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>`,
      "grip-vertical": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>`,
      heading: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>`,
      highlighter: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>`,
      image: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>`,
      indent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>`,
      indeterminate: `<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>`,
      italic: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>`,
      link: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>`,
      "link-slash": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>`,
      "list-ol": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>`,
      "list-ul": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>`,
      "magnifying-glass": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>`,
      "magnifying-glass-minus": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>`,
      "magnifying-glass-plus": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>`,
      minus: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>`,
      outdent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>`,
      palette: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>`,
      paragraph: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>`,
      paste: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>`,
      pause: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>`,
      "picture-in-picture": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>`,
      play: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>`,
      "play-circle": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>`,
      plus: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>`,
      "quote-left": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>`,
      "rotate-left": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>`,
      "rotate-right": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>`,
      star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>`,
      strikethrough: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>`,
      subscript: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>`,
      superscript: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>`,
      table: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>`,
      "table-cells": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>`,
      "table-cells-large": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>`,
      "table-columns": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>`,
      "text-slash": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>`,
      thumbtack: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>`,
      trash: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>`,
      underline: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>`,
      "up-down": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>`,
      upload: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>`,
      user: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>`,
      volume: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>`,
      "volume-low": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>`,
      "volume-xmark": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>`,
      xmark: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>`
    },
    //
    // Regular variant
    //
    regular: {
      calendar: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>`,
      "circle-question": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>`,
      "circle-xmark": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>`,
      clock: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>`,
      copy: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>`,
      eye: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>`,
      "eye-slash": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>`,
      star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>`
    }
  };
  var loadedSets = /* @__PURE__ */ new Map();
  var systemLibrary = {
    name: "system",
    resolver: (name, _family = "classic", variant = "solid") => {
      const resolve = (set2) => {
        const svg = set2?.[variant]?.[name] ?? (icons[variant] ?? icons.solid)[name] ?? icons.regular[name] ?? icons.regular["circle-question"];
        return svg ? dataUri(svg) : "";
      };
      const folder = getIconFolder(name, getDefaultIconFamily(), getDefaultIconVariant());
      const loader = systemIconSets[folder];
      if (!loader) {
        return resolve();
      }
      let set = loadedSets.get(folder);
      if (!set) {
        set = loader().then(
          (module) => module.default,
          () => void 0
        );
        loadedSets.set(folder, set);
      }
      return set.then(resolve);
    },
    mutator: (svg) => {
      if (!svg.hasAttribute("fill")) {
        svg.setAttribute("fill", "currentColor");
      }
    }
  };
  var library_system_default = systemLibrary;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.GQC6SCH2.js
  var registry = [library_default_default, library_system_default];
  var watchedIcons = /* @__PURE__ */ new Set();
  function watchIcon(icon) {
    watchedIcons.add(icon);
  }
  function unwatchIcon(icon) {
    watchedIcons.delete(icon);
  }
  function getIconLibrary(name) {
    return registry.find((lib) => lib.name === name);
  }

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.YDQCS2HK.js
  var WaErrorEvent = class extends Event {
    constructor() {
      super("wa-error", { bubbles: true, cancelable: false, composed: true });
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.WDIIGUNP.js
  var WaLoadEvent = class extends Event {
    constructor() {
      super("wa-load", { bubbles: true, cancelable: false, composed: true });
    }
  };

  // node_modules/lit-html/directive-helpers.js
  var { I: t6 } = j;
  var l4 = (o11, t7) => void 0 === t7 ? void 0 !== o11?._$litType$ : o11?._$litType$ === t7;
  var r6 = (o11) => void 0 === o11.strings;
  var m2 = {};
  var p3 = (o11, t7 = m2) => o11._$AH = t7;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.GLCHG5AS.js
  var CACHEABLE_ERROR = /* @__PURE__ */ Symbol();
  var RETRYABLE_ERROR = /* @__PURE__ */ Symbol();
  var parser;
  var iconCache = /* @__PURE__ */ new Map();
  var WaIcon = class extends WebAwesomeElement {
    constructor() {
      super(...arguments);
      this.svg = null;
      this.autoWidth = false;
      this.swapOpacity = false;
      this.label = "";
      this.library = "default";
      this.rotate = 0;
      this.resolveIcon = async (url, library2) => {
        let fileData;
        if (library2?.spriteSheet) {
          if (!this.hasUpdated) {
            await this.updateComplete;
          }
          this.svg = b2`<svg part="svg">
        <use part="use" href="${url}"></use>
      </svg>`;
          await this.updateComplete;
          const svg = this.shadowRoot.querySelector("[part='svg']");
          if (typeof library2.mutator === "function") {
            library2.mutator(svg, this);
          }
          return this.svg;
        }
        try {
          fileData = await fetch(url, { mode: "cors" });
          if (!fileData.ok) return fileData.status === 410 ? CACHEABLE_ERROR : RETRYABLE_ERROR;
        } catch {
          return RETRYABLE_ERROR;
        }
        try {
          const div = document.createElement("div");
          div.innerHTML = await fileData.text();
          const svg = div.firstElementChild;
          if (svg?.tagName?.toLowerCase() !== "svg") return CACHEABLE_ERROR;
          if (!parser) parser = new DOMParser();
          const doc = parser.parseFromString(svg.outerHTML, "text/html");
          const svgEl = doc.body.querySelector("svg");
          if (!svgEl) return CACHEABLE_ERROR;
          svgEl.part.add("svg");
          return document.adoptNode(svgEl);
        } catch {
          return CACHEABLE_ERROR;
        }
      };
    }
    connectedCallback() {
      super.connectedCallback();
      watchIcon(this);
    }
    firstUpdated(changedProperties) {
      super.firstUpdated(changedProperties);
      if (this.hasAttribute("rotate")) {
        this.style.setProperty("--rotate-angle", `${this.rotate}deg`);
      }
      this.setIcon();
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      unwatchIcon(this);
    }
    async getIconSource() {
      const library2 = getIconLibrary(this.library);
      const family = this.family || getDefaultIconFamily();
      if (this.name && library2) {
        const autoWidth = this.canvas === "auto" || this.autoWidth;
        let url;
        try {
          url = await library2.resolver(this.name, family, this.variant, autoWidth);
        } catch {
          url = void 0;
        }
        return { url, fromLibrary: true };
      }
      return {
        url: this.src,
        fromLibrary: false
      };
    }
    handleLabelChange() {
      const hasLabel = typeof this.label === "string" && this.label.length > 0;
      if (hasLabel) {
        this.setAttribute("role", "img");
        this.setAttribute("aria-label", this.label);
        this.removeAttribute("aria-hidden");
      } else {
        this.removeAttribute("role");
        this.removeAttribute("aria-label");
        this.setAttribute("aria-hidden", "true");
      }
    }
    async setIcon() {
      const { url, fromLibrary } = await this.getIconSource();
      const library2 = fromLibrary ? getIconLibrary(this.library) : void 0;
      if (!url) {
        this.svg = null;
        return;
      }
      let iconResolver = iconCache.get(url);
      if (!iconResolver) {
        iconResolver = this.resolveIcon(url, library2);
        iconCache.set(url, iconResolver);
      }
      const svg = await iconResolver;
      if (svg === RETRYABLE_ERROR) {
        iconCache.delete(url);
      }
      const sourceAfterFetch = await this.getIconSource();
      if (url !== sourceAfterFetch.url) {
        return;
      }
      if (l4(svg)) {
        this.svg = svg;
        return;
      }
      switch (svg) {
        case RETRYABLE_ERROR:
        case CACHEABLE_ERROR:
          this.svg = null;
          this.dispatchEvent(new WaErrorEvent());
          break;
        default:
          this.svg = svg.cloneNode(true);
          library2?.mutator?.(this.svg, this);
          this.dispatchEvent(new WaLoadEvent());
      }
    }
    willUpdate(changedProperties) {
      if (!this.style) {
        this.setStyleProperty("--rotate-angle", `${this.rotate}deg`);
      }
      return super.willUpdate(changedProperties);
    }
    updated(changedProperties) {
      super.updated(changedProperties);
      const library2 = getIconLibrary(this.library);
      if (this.hasAttribute("rotate")) {
        this.style.setProperty("--rotate-angle", `${this.rotate}deg`);
      }
      const svg = this.shadowRoot?.querySelector("svg");
      if (svg) {
        library2?.mutator?.(svg, this);
      }
    }
    render() {
      if (this.hasUpdated) {
        return this.svg;
      }
      return b2`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`;
    }
  };
  WaIcon.css = icon_styles_default;
  __decorateClass([
    r5()
  ], WaIcon.prototype, "svg", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaIcon.prototype, "name", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaIcon.prototype, "family", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaIcon.prototype, "variant", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaIcon.prototype, "canvas", 2);
  __decorateClass([
    n4({ attribute: "auto-width", type: Boolean, reflect: true })
  ], WaIcon.prototype, "autoWidth", 2);
  __decorateClass([
    n4({ attribute: "swap-opacity", type: Boolean, reflect: true })
  ], WaIcon.prototype, "swapOpacity", 2);
  __decorateClass([
    n4()
  ], WaIcon.prototype, "src", 2);
  __decorateClass([
    n4()
  ], WaIcon.prototype, "label", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaIcon.prototype, "library", 2);
  __decorateClass([
    n4({ type: Number, reflect: true })
  ], WaIcon.prototype, "rotate", 2);
  __decorateClass([
    n4({ type: String, reflect: true })
  ], WaIcon.prototype, "flip", 2);
  __decorateClass([
    n4({ type: String, reflect: true })
  ], WaIcon.prototype, "animation", 2);
  __decorateClass([
    watch("label")
  ], WaIcon.prototype, "handleLabelChange", 1);
  __decorateClass([
    watch(["family", "name", "library", "variant", "src", "autoWidth", "canvas", "swapOpacity"], {
      waitUntilFirstUpdate: true
    })
  ], WaIcon.prototype, "setIcon", 1);
  WaIcon = __decorateClass([
    t3("wa-icon")
  ], WaIcon);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.HEEBTYY6.js
  var visually_hidden_styles_default = i`
  .wa-visually-hidden:not(:focus-within),
  .wa-visually-hidden-force,
  .wa-visually-hidden-hint::part(hint),
  .wa-visually-hidden-label::part(label),
  .wa-visually-hidden-label::part(form-control-label) {
    top: 0px !important;
    left: 0px !important;
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    clip: rect(0 0 0 0) !important;
    clip-path: inset(50%) !important;
    border: none !important;
    overflow: hidden !important;
    white-space: nowrap !important;
    padding: 0 !important;
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.3H2FQERJ.js
  var dismissibleStack = [];
  function registerDismissible(key) {
    unregisterDismissible(key);
    dismissibleStack.push(key);
  }
  function unregisterDismissible(key) {
    for (let i9 = dismissibleStack.length - 1; i9 >= 0; i9--) {
      if (dismissibleStack[i9] === key) {
        dismissibleStack.splice(i9, 1);
        break;
      }
    }
  }
  function isTopDismissible(key) {
    return dismissibleStack.length > 0 && dismissibleStack[dismissibleStack.length - 1] === key;
  }

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.TWUR23FC.js
  var color_picker_styles_default = i`
  :host {
    --grid-width: 17em;
    --grid-height: 12em;
    --grid-handle-size: 1.25em;
    --slider-height: 1em;
    --slider-handle-size: calc(var(--slider-height) + 0.25em);
  }

  .color-picker {
    background-color: var(--wa-color-surface-raised);
    border-radius: var(--wa-border-radius-m);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    border-color: var(--wa-color-surface-border);
    box-shadow: var(--wa-shadow-m);
    color: var(--color);
    font: inherit;
    font-size: inherit;
    user-select: none;
    width: var(--grid-width);
    -webkit-user-select: none;
  }

  .grid {
    position: relative;
    height: var(--grid-height);
    background-image:
      linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 100%),
      linear-gradient(to right, #fff 0%, rgba(255, 255, 255, 0) 100%);
    border-top-left-radius: calc(var(--wa-border-radius-m) - var(--wa-border-width-s));
    border-top-right-radius: calc(var(--wa-border-radius-m) - var(--wa-border-width-s));
    cursor: crosshair;
    forced-color-adjust: none;
  }

  .grid-handle {
    position: absolute;
    width: var(--grid-handle-size);
    height: var(--grid-handle-size);
    border-radius: var(--wa-border-radius-circle);
    box-shadow: 0 0 0 0.0625rem rgba(0, 0, 0, 0.2);
    border: solid 0.125rem white;
    margin-top: calc(var(--grid-handle-size) / -2);
    margin-left: calc(var(--grid-handle-size) / -2);
    transition: scale var(--wa-transition-normal) var(--wa-transition-easing);
  }

  .grid-handle-dragging {
    cursor: none;
    scale: 1.5;
  }

  .grid-handle:focus-visible {
    outline: var(--wa-focus-ring);
  }

  .controls {
    padding: 0.75em;
    display: flex;
    align-items: center;
  }

  .sliders {
    flex: 1 1 auto;
  }

  .slider {
    position: relative;
    height: var(--slider-height);
    border-radius: var(--wa-border-radius-s);
    box-shadow: inset 0 0 0 0.0625rem rgba(0, 0, 0, 0.2);
    forced-color-adjust: none;
  }

  .slider:not(:last-of-type) {
    margin-bottom: 0.75em;
  }

  .slider-handle {
    position: absolute;
    top: calc(50% - var(--slider-handle-size) / 2);
    width: var(--slider-handle-size);
    height: var(--slider-handle-size);
    border-radius: var(--wa-border-radius-circle);
    border: solid 0.125rem white;
    box-shadow: 0 0 0 0.0625rem rgba(0, 0, 0, 0.2);
    margin-left: calc(var(--slider-handle-size) / -2);
  }

  .slider-handle:focus-visible {
    outline: var(--wa-focus-ring);
  }

  .hue {
    background-image: linear-gradient(
      to right,
      rgb(255, 0, 0) 0%,
      rgb(255, 255, 0) 17%,
      rgb(0, 255, 0) 33%,
      rgb(0, 255, 255) 50%,
      rgb(0, 0, 255) 67%,
      rgb(255, 0, 255) 83%,
      rgb(255, 0, 0) 100%
    );
  }

  .alpha .alpha-gradient {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
  }

  .preview {
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: 3em;
    height: 3em;
    border: none;
    border-radius: var(--wa-border-radius-circle);
    background: none;
    font-size: inherit;
    margin-inline-start: 0.75em;
    cursor: copy;
    forced-color-adjust: none;
  }

  .preview:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
    box-shadow: inset 0 0 0 0.0625rem rgba(0, 0, 0, 0.2);

    /* We use a custom property in lieu of currentColor because of https://bugs.webkit.org/show_bug.cgi?id=216780 */
    background-color: var(--preview-color);
  }

  .preview:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  .preview-color {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: solid 0.0625rem rgba(0, 0, 0, 0.125);
  }

  .preview-color-copied {
    animation: pulse 850ms;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 var(--wa-color-brand-fill-loud);
    }
    70% {
      box-shadow: 0 0 0 0.5rem transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }

  .user-input {
    display: flex;
    align-items: center;
    padding: 0 0.75em 0.75em 0.75em;
  }

  .user-input wa-input {
    min-width: 0; /* fix input width in Safari */
    flex: 1 1 auto;

    &::part(form-control-label) {
      /* Visually hidden */
      position: absolute !important;
      width: 1px !important;
      height: 1px !important;
      clip: rect(0 0 0 0) !important;
      clip-path: inset(50%) !important;
      border: none !important;
      overflow: hidden !important;
      white-space: nowrap !important;
      padding: 0 !important;
    }
  }

  .user-input wa-button-group {
    margin-inline-start: 0.75em;

    &::part(button-group) {
      flex-wrap: nowrap;
    }
  }

  .user-input wa-button:first-of-type {
    min-width: 3em;
    max-width: 3em;
  }

  .swatches {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(1.5em, 100%), 1fr));
    grid-gap: 0.5em;
    justify-items: center;
    border-block-start: var(--wa-form-control-border-style) var(--wa-form-control-border-width)
      var(--wa-color-surface-border);
    padding: 0.5em;
    forced-color-adjust: none;
  }

  .swatch {
    position: relative;
    aspect-ratio: 1 / 1;
    width: 100%;
    border-radius: var(--wa-border-radius-s);
  }

  .swatch .swatch-color {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: solid 0.0625rem rgba(0, 0, 0, 0.125);
    border-radius: inherit;
    cursor: pointer;
  }

  .swatch:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  .transparent-bg {
    background-image:
      linear-gradient(45deg, var(--wa-color-neutral-fill-normal) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, var(--wa-color-neutral-fill-normal) 75%),
      linear-gradient(45deg, transparent 75%, var(--wa-color-neutral-fill-normal) 75%),
      linear-gradient(45deg, var(--wa-color-neutral-fill-normal) 25%, transparent 25%);
    background-size: 0.5rem 0.5rem;
    background-position:
      0 0,
      0 0,
      -0.25rem -0.25rem,
      0.25rem 0.25rem;
  }

  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;

    .grid,
    .grid-handle,
    .slider,
    .slider-handle,
    .preview,
    .swatch,
    .swatch-color {
      pointer-events: none;
    }
  }

  /*
   * Color dropdown
   */

  .color-dropdown {
    display: contents;
  }

  .color-dropdown::part(panel) {
    max-height: none;
    background-color: var(--wa-color-surface-raised);
    border: var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    overflow: visible;
  }

  .trigger {
    display: block;
    position: relative;
    background-color: transparent;
    border: none;
    cursor: pointer;
    font-size: inherit;
    forced-color-adjust: none;
    width: var(--wa-form-control-height);
    height: var(--wa-form-control-height);
    border-radius: var(--wa-form-control-border-radius);
  }

  .trigger:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
    background-color: currentColor;
    box-shadow:
      inset 0 0 0 var(--wa-form-control-border-width) var(--wa-form-control-border-color),
      inset 0 0 0 calc(var(--wa-form-control-border-width) * 3) var(--wa-color-surface-default);
  }

  .trigger-empty:before {
    background-color: transparent;
  }

  .trigger:focus-visible {
    outline: none;
  }

  .trigger:focus-visible:not(.trigger:disabled) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  :host([disabled]) :is(.label, .trigger) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .form-control.form-control-has-label .label {
    cursor: pointer;
    display: inline-block;
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.LLYR675Q.js
  function capturePointer(el, event) {
    try {
      el.setPointerCapture(event.pointerId);
    } catch {
    }
  }
  function drag(container, options) {
    function move(pointerEvent) {
      const dims = container.getBoundingClientRect();
      const defaultView = container.ownerDocument.defaultView;
      const offsetX = dims.left + defaultView.pageXOffset;
      const offsetY = dims.top + defaultView.pageYOffset;
      const x2 = pointerEvent.pageX - offsetX;
      const y3 = pointerEvent.pageY - offsetY;
      if (options?.onMove) {
        options.onMove(x2, y3);
      }
    }
    function stop() {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", stop);
      if (options?.onStop) {
        options.onStop();
      }
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerup", stop);
    if (options?.initialEvent instanceof PointerEvent) {
      const pressed = options.initialEvent.currentTarget;
      capturePointer(pressed instanceof Element ? pressed : container, options.initialEvent);
      move(options.initialEvent);
    }
  }
  var supportsTouch = typeof window !== "undefined" && "ontouchstart" in window;
  var DraggableElement = class {
    constructor(el, options) {
      this.isActive = false;
      this.isDragging = false;
      this.handleDragStart = (event) => {
        const clientX = "touches" in event ? event.touches[0].clientX : event.clientX;
        const clientY = "touches" in event ? event.touches[0].clientY : event.clientY;
        if (this.isDragging || // Prevent right-clicks from triggering drags
        !supportsTouch && event.buttons > 1) {
          return;
        }
        this.isDragging = true;
        if (event instanceof PointerEvent) {
          capturePointer(this.element, event);
        }
        document.addEventListener("pointerup", this.handleDragStop);
        document.addEventListener("pointermove", this.handleDragMove);
        document.addEventListener("pointercancel", this.handleDragStop);
        document.addEventListener("touchend", this.handleDragStop);
        document.addEventListener("touchmove", this.handleDragMove);
        document.addEventListener("touchcancel", this.handleDragStop);
        this.options.start(clientX, clientY);
      };
      this.handleDragStop = (event) => {
        const clientX = "changedTouches" in event ? event.changedTouches[0].clientX : event.clientX;
        const clientY = "changedTouches" in event ? event.changedTouches[0].clientY : event.clientY;
        this.isDragging = false;
        document.removeEventListener("pointerup", this.handleDragStop);
        document.removeEventListener("pointermove", this.handleDragMove);
        document.removeEventListener("pointercancel", this.handleDragStop);
        document.removeEventListener("touchend", this.handleDragStop);
        document.removeEventListener("touchmove", this.handleDragMove);
        document.removeEventListener("touchcancel", this.handleDragStop);
        this.options.stop(clientX, clientY);
      };
      this.handleDragMove = (event) => {
        const clientX = "touches" in event ? event.touches[0].clientX : event.clientX;
        const clientY = "touches" in event ? event.touches[0].clientY : event.clientY;
        window.getSelection()?.removeAllRanges();
        this.options.move(clientX, clientY);
      };
      this.element = el;
      this.options = {
        start: () => void 0,
        stop: () => void 0,
        move: () => void 0,
        ...options
      };
      this.start();
    }
    /** Start listening to drags. */
    start() {
      if (!this.isActive) {
        this.element.addEventListener("pointerdown", this.handleDragStart);
        if (supportsTouch) {
          this.element.addEventListener("touchstart", this.handleDragStart);
        }
        this.isActive = true;
      }
    }
    /** Stop listening to drags. */
    stop() {
      document.removeEventListener("pointerup", this.handleDragStop);
      document.removeEventListener("pointermove", this.handleDragMove);
      document.removeEventListener("pointercancel", this.handleDragStop);
      document.removeEventListener("touchend", this.handleDragStop);
      document.removeEventListener("touchmove", this.handleDragMove);
      document.removeEventListener("touchcancel", this.handleDragStop);
      this.element.removeEventListener("pointerdown", this.handleDragStart);
      if (supportsTouch) {
        this.element.removeEventListener("touchstart", this.handleDragStart);
      }
      this.isActive = false;
      this.isDragging = false;
    }
    /** Starts or stops the drag listeners. */
    toggle(isActive) {
      const isGoingToBeActive = isActive !== void 0 ? isActive : !this.isActive;
      if (isGoingToBeActive) {
        this.start();
      } else {
        this.stop();
      }
    }
  };

  // node_modules/nanoid/url-alphabet/index.js
  var urlAlphabet = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";

  // node_modules/nanoid/index.browser.js
  var nanoid = (size3 = 21) => {
    let id3 = "";
    let bytes = crypto.getRandomValues(new Uint8Array(size3 |= 0));
    while (size3--) {
      id3 += urlAlphabet[bytes[size3] & 63];
    }
    return id3;
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.KNJT7KBU.js
  function clamp(value, min2, max2) {
    const noNegativeZero = (n7) => Object.is(n7, -0) ? 0 : n7;
    if (value < min2) {
      return noNegativeZero(min2);
    }
    if (value > max2) {
      return noNegativeZero(max2);
    }
    return noNegativeZero(value);
  }
  function uniqueId(prefix = "") {
    return `${prefix}${nanoid()}`;
  }

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.GWSUX3V5.js
  var RequiredValidator = (options = {}) => {
    let { validationElement, validationProperty } = options;
    if (!validationElement) {
      if (typeof document !== "undefined" && "createElement" in document) {
        validationElement = Object.assign(document.createElement("input"), { required: true });
      }
    }
    if (!validationProperty) {
      validationProperty = "value";
    }
    const obj = {
      observedAttributes: ["required"],
      message: validationElement?.validationMessage,
      // @TODO: Add a translation.
      checkValidity(element) {
        const validity = {
          message: "",
          isValid: true,
          invalidKeys: []
        };
        const isRequired = element.required ?? element.hasAttribute("required");
        if (!isRequired) {
          return validity;
        }
        const value = element[validationProperty];
        const isEmpty = !value;
        if (isEmpty) {
          validity.message = typeof obj.message === "function" ? obj.message(element) : obj.message || "";
          validity.isValid = false;
          validity.invalidKeys.push("valueMissing");
        }
        return validity;
      }
    };
    return obj;
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.JPBXG7RE.js
  var form_control_styles_default = i`
  :host {
    display: flex;
    flex-direction: column;
  }

  /* Treat wrapped labels, inputs, and hints as direct children of the host element */
  [part~='form-control'] {
    display: contents;
  }

  /* Label */
  :is([part~='form-control-label'], [part~='label']):has(*:not(:empty)),
  :is([part~='form-control-label'], [part~='label']).has-label {
    display: inline-flex;
    color: var(--wa-form-control-label-color);
    font-weight: var(--wa-form-control-label-font-weight);
    line-height: var(--wa-form-control-label-line-height);
    margin-block-end: 0.5em;
  }

  :host([required]) :is([part~='form-control-label'], [part~='label'])::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
    color: var(--wa-form-control-required-content-color);
  }

  /* Help text */
  [part~='hint'] {
    display: block;
    color: var(--wa-form-control-hint-color);
    font-weight: var(--wa-form-control-hint-font-weight);
    line-height: var(--wa-form-control-hint-line-height);
    margin-block-start: 0.5em;
    font-size: var(--wa-font-size-smaller);

    &:not(.has-slotted, .has-hint, .has-count) {
      display: none;
    }
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.F25QOBDY.js
  function waitForEvent(el, eventName) {
    return new Promise((resolve) => {
      function done(event) {
        if (event.target === el) {
          el.removeEventListener(eventName, done);
          resolve();
        }
      }
      el.addEventListener(eventName, done);
    });
  }

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.JATN5J6W.js
  async function animateWithClass(el, className) {
    el.getAnimations();
    el.classList.add(className);
    await new Promise((resolve) => requestAnimationFrame(() => resolve()));
    const animationPromises = [];
    for (const animation of el.getAnimations()) {
      if (animation instanceof CSSAnimation && animation.effect?.getComputedTiming().endTime !== Infinity) {
        animationPromises.push(animation.finished);
      }
    }
    await Promise.allSettled(animationPromises);
    el.classList.remove(className);
  }

  // node_modules/@ctrl/tinycolor/dist/module/util.js
  function bound01(n7, max2) {
    if (isOnePointZero(n7)) {
      n7 = "100%";
    }
    const isPercent = isPercentage(n7);
    n7 = max2 === 360 ? n7 : Math.min(max2, Math.max(0, parseFloat(n7)));
    if (isPercent) {
      n7 = parseInt(String(n7 * max2), 10) / 100;
    }
    if (Math.abs(n7 - max2) < 1e-6) {
      return 1;
    }
    if (max2 === 360) {
      n7 = (n7 < 0 ? n7 % max2 + max2 : n7 % max2) / parseFloat(String(max2));
    } else {
      n7 = n7 % max2 / parseFloat(String(max2));
    }
    return n7;
  }
  function clamp01(val) {
    return Math.min(1, Math.max(0, val));
  }
  function isOnePointZero(n7) {
    return typeof n7 === "string" && n7.indexOf(".") !== -1 && parseFloat(n7) === 1;
  }
  function isPercentage(n7) {
    return typeof n7 === "string" && n7.indexOf("%") !== -1;
  }
  function boundAlpha(a4) {
    a4 = parseFloat(a4);
    if (isNaN(a4) || a4 < 0 || a4 > 1) {
      a4 = 1;
    }
    return a4;
  }
  function convertToPercentage(n7) {
    if (Number(n7) <= 1) {
      return `${Number(n7) * 100}%`;
    }
    return n7;
  }
  function pad2(c5) {
    return c5.length === 1 ? "0" + c5 : String(c5);
  }

  // node_modules/@ctrl/tinycolor/dist/module/conversion.js
  function rgbToRgb(r8, g2, b3) {
    return {
      r: bound01(r8, 255) * 255,
      g: bound01(g2, 255) * 255,
      b: bound01(b3, 255) * 255
    };
  }
  function rgbToHsl(r8, g2, b3) {
    r8 = bound01(r8, 255);
    g2 = bound01(g2, 255);
    b3 = bound01(b3, 255);
    const max2 = Math.max(r8, g2, b3);
    const min2 = Math.min(r8, g2, b3);
    let h3 = 0;
    let s4 = 0;
    const l6 = (max2 + min2) / 2;
    if (max2 === min2) {
      s4 = 0;
      h3 = 0;
    } else {
      const d3 = max2 - min2;
      s4 = l6 > 0.5 ? d3 / (2 - max2 - min2) : d3 / (max2 + min2);
      switch (max2) {
        case r8:
          h3 = (g2 - b3) / d3 + (g2 < b3 ? 6 : 0);
          break;
        case g2:
          h3 = (b3 - r8) / d3 + 2;
          break;
        case b3:
          h3 = (r8 - g2) / d3 + 4;
          break;
        default:
          break;
      }
      h3 /= 6;
    }
    return { h: h3, s: s4, l: l6 };
  }
  function hue2rgb(p4, q, t7) {
    if (t7 < 0) {
      t7 += 1;
    }
    if (t7 > 1) {
      t7 -= 1;
    }
    if (t7 < 1 / 6) {
      return p4 + (q - p4) * (6 * t7);
    }
    if (t7 < 1 / 2) {
      return q;
    }
    if (t7 < 2 / 3) {
      return p4 + (q - p4) * (2 / 3 - t7) * 6;
    }
    return p4;
  }
  function hslToRgb(h3, s4, l6) {
    let r8;
    let g2;
    let b3;
    h3 = bound01(h3, 360);
    s4 = bound01(s4, 100);
    l6 = bound01(l6, 100);
    if (s4 === 0) {
      g2 = l6;
      b3 = l6;
      r8 = l6;
    } else {
      const q = l6 < 0.5 ? l6 * (1 + s4) : l6 + s4 - l6 * s4;
      const p4 = 2 * l6 - q;
      r8 = hue2rgb(p4, q, h3 + 1 / 3);
      g2 = hue2rgb(p4, q, h3);
      b3 = hue2rgb(p4, q, h3 - 1 / 3);
    }
    return { r: r8 * 255, g: g2 * 255, b: b3 * 255 };
  }
  function rgbToHsv(r8, g2, b3) {
    r8 = bound01(r8, 255);
    g2 = bound01(g2, 255);
    b3 = bound01(b3, 255);
    const max2 = Math.max(r8, g2, b3);
    const min2 = Math.min(r8, g2, b3);
    let h3 = 0;
    const v2 = max2;
    const d3 = max2 - min2;
    const s4 = max2 === 0 ? 0 : d3 / max2;
    if (max2 === min2) {
      h3 = 0;
    } else {
      switch (max2) {
        case r8:
          h3 = (g2 - b3) / d3 + (g2 < b3 ? 6 : 0);
          break;
        case g2:
          h3 = (b3 - r8) / d3 + 2;
          break;
        case b3:
          h3 = (r8 - g2) / d3 + 4;
          break;
        default:
          break;
      }
      h3 /= 6;
    }
    return { h: h3, s: s4, v: v2 };
  }
  function hsvToRgb(h3, s4, v2) {
    h3 = bound01(h3, 360) * 6;
    s4 = bound01(s4, 100);
    v2 = bound01(v2, 100);
    const i9 = Math.floor(h3);
    const f3 = h3 - i9;
    const p4 = v2 * (1 - s4);
    const q = v2 * (1 - f3 * s4);
    const t7 = v2 * (1 - (1 - f3) * s4);
    const mod = i9 % 6;
    const r8 = [v2, q, p4, p4, t7, v2][mod];
    const g2 = [t7, v2, v2, q, p4, p4][mod];
    const b3 = [p4, p4, t7, v2, v2, q][mod];
    return { r: r8 * 255, g: g2 * 255, b: b3 * 255 };
  }
  function rgbToHex(r8, g2, b3, allow3Char) {
    const hex = [
      pad2(Math.round(r8).toString(16)),
      pad2(Math.round(g2).toString(16)),
      pad2(Math.round(b3).toString(16))
    ];
    if (allow3Char && hex[0].startsWith(hex[0].charAt(1)) && hex[1].startsWith(hex[1].charAt(1)) && hex[2].startsWith(hex[2].charAt(1))) {
      return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0);
    }
    return hex.join("");
  }
  function rgbaToHex(r8, g2, b3, a4, allow4Char) {
    const hex = [
      pad2(Math.round(r8).toString(16)),
      pad2(Math.round(g2).toString(16)),
      pad2(Math.round(b3).toString(16)),
      pad2(convertDecimalToHex(a4))
    ];
    if (allow4Char && hex[0].startsWith(hex[0].charAt(1)) && hex[1].startsWith(hex[1].charAt(1)) && hex[2].startsWith(hex[2].charAt(1)) && hex[3].startsWith(hex[3].charAt(1))) {
      return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0) + hex[3].charAt(0);
    }
    return hex.join("");
  }
  function cmykToRgb(c5, m3, y3, k2) {
    const cConv = c5 / 100;
    const mConv = m3 / 100;
    const yConv = y3 / 100;
    const kConv = k2 / 100;
    const r8 = 255 * (1 - cConv) * (1 - kConv);
    const g2 = 255 * (1 - mConv) * (1 - kConv);
    const b3 = 255 * (1 - yConv) * (1 - kConv);
    return { r: r8, g: g2, b: b3 };
  }
  function rgbToCmyk(r8, g2, b3) {
    let c5 = 1 - r8 / 255;
    let m3 = 1 - g2 / 255;
    let y3 = 1 - b3 / 255;
    let k2 = Math.min(c5, m3, y3);
    if (k2 === 1) {
      c5 = 0;
      m3 = 0;
      y3 = 0;
    } else {
      c5 = (c5 - k2) / (1 - k2) * 100;
      m3 = (m3 - k2) / (1 - k2) * 100;
      y3 = (y3 - k2) / (1 - k2) * 100;
    }
    k2 *= 100;
    return {
      c: Math.round(c5),
      m: Math.round(m3),
      y: Math.round(y3),
      k: Math.round(k2)
    };
  }
  function convertDecimalToHex(d3) {
    return Math.round(parseFloat(d3) * 255).toString(16);
  }
  function convertHexToDecimal(h3) {
    return parseIntFromHex(h3) / 255;
  }
  function parseIntFromHex(val) {
    return parseInt(val, 16);
  }
  function numberInputToObject(color) {
    return {
      r: color >> 16,
      g: (color & 65280) >> 8,
      b: color & 255
    };
  }

  // node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
  var names = {
    aliceblue: "#f0f8ff",
    antiquewhite: "#faebd7",
    aqua: "#00ffff",
    aquamarine: "#7fffd4",
    azure: "#f0ffff",
    beige: "#f5f5dc",
    bisque: "#ffe4c4",
    black: "#000000",
    blanchedalmond: "#ffebcd",
    blue: "#0000ff",
    blueviolet: "#8a2be2",
    brown: "#a52a2a",
    burlywood: "#deb887",
    cadetblue: "#5f9ea0",
    chartreuse: "#7fff00",
    chocolate: "#d2691e",
    coral: "#ff7f50",
    cornflowerblue: "#6495ed",
    cornsilk: "#fff8dc",
    crimson: "#dc143c",
    cyan: "#00ffff",
    darkblue: "#00008b",
    darkcyan: "#008b8b",
    darkgoldenrod: "#b8860b",
    darkgray: "#a9a9a9",
    darkgreen: "#006400",
    darkgrey: "#a9a9a9",
    darkkhaki: "#bdb76b",
    darkmagenta: "#8b008b",
    darkolivegreen: "#556b2f",
    darkorange: "#ff8c00",
    darkorchid: "#9932cc",
    darkred: "#8b0000",
    darksalmon: "#e9967a",
    darkseagreen: "#8fbc8f",
    darkslateblue: "#483d8b",
    darkslategray: "#2f4f4f",
    darkslategrey: "#2f4f4f",
    darkturquoise: "#00ced1",
    darkviolet: "#9400d3",
    deeppink: "#ff1493",
    deepskyblue: "#00bfff",
    dimgray: "#696969",
    dimgrey: "#696969",
    dodgerblue: "#1e90ff",
    firebrick: "#b22222",
    floralwhite: "#fffaf0",
    forestgreen: "#228b22",
    fuchsia: "#ff00ff",
    gainsboro: "#dcdcdc",
    ghostwhite: "#f8f8ff",
    goldenrod: "#daa520",
    gold: "#ffd700",
    gray: "#808080",
    green: "#008000",
    greenyellow: "#adff2f",
    grey: "#808080",
    honeydew: "#f0fff0",
    hotpink: "#ff69b4",
    indianred: "#cd5c5c",
    indigo: "#4b0082",
    ivory: "#fffff0",
    khaki: "#f0e68c",
    lavenderblush: "#fff0f5",
    lavender: "#e6e6fa",
    lawngreen: "#7cfc00",
    lemonchiffon: "#fffacd",
    lightblue: "#add8e6",
    lightcoral: "#f08080",
    lightcyan: "#e0ffff",
    lightgoldenrodyellow: "#fafad2",
    lightgray: "#d3d3d3",
    lightgreen: "#90ee90",
    lightgrey: "#d3d3d3",
    lightpink: "#ffb6c1",
    lightsalmon: "#ffa07a",
    lightseagreen: "#20b2aa",
    lightskyblue: "#87cefa",
    lightslategray: "#778899",
    lightslategrey: "#778899",
    lightsteelblue: "#b0c4de",
    lightyellow: "#ffffe0",
    lime: "#00ff00",
    limegreen: "#32cd32",
    linen: "#faf0e6",
    magenta: "#ff00ff",
    maroon: "#800000",
    mediumaquamarine: "#66cdaa",
    mediumblue: "#0000cd",
    mediumorchid: "#ba55d3",
    mediumpurple: "#9370db",
    mediumseagreen: "#3cb371",
    mediumslateblue: "#7b68ee",
    mediumspringgreen: "#00fa9a",
    mediumturquoise: "#48d1cc",
    mediumvioletred: "#c71585",
    midnightblue: "#191970",
    mintcream: "#f5fffa",
    mistyrose: "#ffe4e1",
    moccasin: "#ffe4b5",
    navajowhite: "#ffdead",
    navy: "#000080",
    oldlace: "#fdf5e6",
    olive: "#808000",
    olivedrab: "#6b8e23",
    orange: "#ffa500",
    orangered: "#ff4500",
    orchid: "#da70d6",
    palegoldenrod: "#eee8aa",
    palegreen: "#98fb98",
    paleturquoise: "#afeeee",
    palevioletred: "#db7093",
    papayawhip: "#ffefd5",
    peachpuff: "#ffdab9",
    peru: "#cd853f",
    pink: "#ffc0cb",
    plum: "#dda0dd",
    powderblue: "#b0e0e6",
    purple: "#800080",
    rebeccapurple: "#663399",
    red: "#ff0000",
    rosybrown: "#bc8f8f",
    royalblue: "#4169e1",
    saddlebrown: "#8b4513",
    salmon: "#fa8072",
    sandybrown: "#f4a460",
    seagreen: "#2e8b57",
    seashell: "#fff5ee",
    sienna: "#a0522d",
    silver: "#c0c0c0",
    skyblue: "#87ceeb",
    slateblue: "#6a5acd",
    slategray: "#708090",
    slategrey: "#708090",
    snow: "#fffafa",
    springgreen: "#00ff7f",
    steelblue: "#4682b4",
    tan: "#d2b48c",
    teal: "#008080",
    thistle: "#d8bfd8",
    tomato: "#ff6347",
    turquoise: "#40e0d0",
    violet: "#ee82ee",
    wheat: "#f5deb3",
    white: "#ffffff",
    whitesmoke: "#f5f5f5",
    yellow: "#ffff00",
    yellowgreen: "#9acd32"
  };

  // node_modules/@ctrl/tinycolor/dist/module/format-input.js
  function inputToRGB(color) {
    let rgb = { r: 0, g: 0, b: 0 };
    let a4 = 1;
    let s4 = null;
    let v2 = null;
    let l6 = null;
    let ok = false;
    let format = false;
    if (typeof color === "string") {
      color = stringInputToObject(color);
    }
    if (typeof color === "object") {
      if (isValidCSSUnit(color.r) && isValidCSSUnit(color.g) && isValidCSSUnit(color.b)) {
        rgb = rgbToRgb(color.r, color.g, color.b);
        ok = true;
        format = String(color.r).substr(-1) === "%" ? "prgb" : "rgb";
      } else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.v)) {
        s4 = convertToPercentage(color.s);
        v2 = convertToPercentage(color.v);
        rgb = hsvToRgb(color.h, s4, v2);
        ok = true;
        format = "hsv";
      } else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.l)) {
        s4 = convertToPercentage(color.s);
        l6 = convertToPercentage(color.l);
        rgb = hslToRgb(color.h, s4, l6);
        ok = true;
        format = "hsl";
      } else if (isValidCSSUnit(color.c) && isValidCSSUnit(color.m) && isValidCSSUnit(color.y) && isValidCSSUnit(color.k)) {
        rgb = cmykToRgb(color.c, color.m, color.y, color.k);
        ok = true;
        format = "cmyk";
      }
      if (Object.prototype.hasOwnProperty.call(color, "a")) {
        a4 = color.a;
      }
    }
    a4 = boundAlpha(a4);
    return {
      ok,
      format: color.format || format,
      r: Math.min(255, Math.max(rgb.r, 0)),
      g: Math.min(255, Math.max(rgb.g, 0)),
      b: Math.min(255, Math.max(rgb.b, 0)),
      a: a4
    };
  }
  var CSS_INTEGER = "[-\\+]?\\d+%?";
  var CSS_NUMBER = "[-\\+]?\\d*\\.\\d+%?";
  var CSS_UNIT = "(?:" + CSS_NUMBER + ")|(?:" + CSS_INTEGER + ")";
  var PERMISSIVE_MATCH3 = "[\\s|\\(]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")\\s*\\)?";
  var PERMISSIVE_MATCH4 = (
    // eslint-disable-next-line prettier/prettier
    "[\\s|\\(]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")\\s*\\)?"
  );
  var matchers = {
    CSS_UNIT: new RegExp(CSS_UNIT),
    rgb: new RegExp("rgb" + PERMISSIVE_MATCH3),
    rgba: new RegExp("rgba" + PERMISSIVE_MATCH4),
    hsl: new RegExp("hsl" + PERMISSIVE_MATCH3),
    hsla: new RegExp("hsla" + PERMISSIVE_MATCH4),
    hsv: new RegExp("hsv" + PERMISSIVE_MATCH3),
    hsva: new RegExp("hsva" + PERMISSIVE_MATCH4),
    cmyk: new RegExp("cmyk" + PERMISSIVE_MATCH4),
    hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
    hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
    hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
    hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
  };
  function stringInputToObject(color) {
    color = color.trim().toLowerCase();
    if (color.length === 0) {
      return false;
    }
    let named = false;
    if (names[color]) {
      color = names[color];
      named = true;
    } else if (color === "transparent") {
      return { r: 0, g: 0, b: 0, a: 0, format: "name" };
    }
    let match = matchers.rgb.exec(color);
    if (match) {
      return { r: match[1], g: match[2], b: match[3] };
    }
    match = matchers.rgba.exec(color);
    if (match) {
      return { r: match[1], g: match[2], b: match[3], a: match[4] };
    }
    match = matchers.hsl.exec(color);
    if (match) {
      return { h: match[1], s: match[2], l: match[3] };
    }
    match = matchers.hsla.exec(color);
    if (match) {
      return { h: match[1], s: match[2], l: match[3], a: match[4] };
    }
    match = matchers.hsv.exec(color);
    if (match) {
      return { h: match[1], s: match[2], v: match[3] };
    }
    match = matchers.hsva.exec(color);
    if (match) {
      return { h: match[1], s: match[2], v: match[3], a: match[4] };
    }
    match = matchers.cmyk.exec(color);
    if (match) {
      return {
        c: match[1],
        m: match[2],
        y: match[3],
        k: match[4]
      };
    }
    match = matchers.hex8.exec(color);
    if (match) {
      return {
        r: parseIntFromHex(match[1]),
        g: parseIntFromHex(match[2]),
        b: parseIntFromHex(match[3]),
        a: convertHexToDecimal(match[4]),
        format: named ? "name" : "hex8"
      };
    }
    match = matchers.hex6.exec(color);
    if (match) {
      return {
        r: parseIntFromHex(match[1]),
        g: parseIntFromHex(match[2]),
        b: parseIntFromHex(match[3]),
        format: named ? "name" : "hex"
      };
    }
    match = matchers.hex4.exec(color);
    if (match) {
      return {
        r: parseIntFromHex(match[1] + match[1]),
        g: parseIntFromHex(match[2] + match[2]),
        b: parseIntFromHex(match[3] + match[3]),
        a: convertHexToDecimal(match[4] + match[4]),
        format: named ? "name" : "hex8"
      };
    }
    match = matchers.hex3.exec(color);
    if (match) {
      return {
        r: parseIntFromHex(match[1] + match[1]),
        g: parseIntFromHex(match[2] + match[2]),
        b: parseIntFromHex(match[3] + match[3]),
        format: named ? "name" : "hex"
      };
    }
    return false;
  }
  function isValidCSSUnit(color) {
    if (typeof color === "number") {
      return !Number.isNaN(color);
    }
    return matchers.CSS_UNIT.test(color);
  }

  // node_modules/@ctrl/tinycolor/dist/module/index.js
  var TinyColor = class _TinyColor {
    constructor(color = "", opts = {}) {
      if (color instanceof _TinyColor) {
        return color;
      }
      if (typeof color === "number") {
        color = numberInputToObject(color);
      }
      this.originalInput = color;
      const rgb = inputToRGB(color);
      this.originalInput = color;
      this.r = rgb.r;
      this.g = rgb.g;
      this.b = rgb.b;
      this.a = rgb.a;
      this.roundA = Math.round(100 * this.a) / 100;
      this.format = opts.format ?? rgb.format;
      this.gradientType = opts.gradientType;
      if (this.r < 1) {
        this.r = Math.round(this.r);
      }
      if (this.g < 1) {
        this.g = Math.round(this.g);
      }
      if (this.b < 1) {
        this.b = Math.round(this.b);
      }
      this.isValid = rgb.ok;
    }
    isDark() {
      return this.getBrightness() < 128;
    }
    isLight() {
      return !this.isDark();
    }
    /**
     * Returns the perceived brightness of the color, from 0-255.
     */
    getBrightness() {
      const rgb = this.toRgb();
      return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1e3;
    }
    /**
     * Returns the perceived luminance of a color, from 0-1.
     */
    getLuminance() {
      const rgb = this.toRgb();
      let R2;
      let G;
      let B2;
      const RsRGB = rgb.r / 255;
      const GsRGB = rgb.g / 255;
      const BsRGB = rgb.b / 255;
      if (RsRGB <= 0.03928) {
        R2 = RsRGB / 12.92;
      } else {
        R2 = Math.pow((RsRGB + 0.055) / 1.055, 2.4);
      }
      if (GsRGB <= 0.03928) {
        G = GsRGB / 12.92;
      } else {
        G = Math.pow((GsRGB + 0.055) / 1.055, 2.4);
      }
      if (BsRGB <= 0.03928) {
        B2 = BsRGB / 12.92;
      } else {
        B2 = Math.pow((BsRGB + 0.055) / 1.055, 2.4);
      }
      return 0.2126 * R2 + 0.7152 * G + 0.0722 * B2;
    }
    /**
     * Returns the alpha value of a color, from 0-1.
     */
    getAlpha() {
      return this.a;
    }
    /**
     * Sets the alpha value on the current color.
     *
     * @param alpha - The new alpha value. The accepted range is 0-1.
     */
    setAlpha(alpha) {
      this.a = boundAlpha(alpha);
      this.roundA = Math.round(100 * this.a) / 100;
      return this;
    }
    /**
     * Returns whether the color is monochrome.
     */
    isMonochrome() {
      const { s: s4 } = this.toHsl();
      return s4 === 0;
    }
    /**
     * Returns the object as a HSVA object.
     */
    toHsv() {
      const hsv = rgbToHsv(this.r, this.g, this.b);
      return { h: hsv.h * 360, s: hsv.s, v: hsv.v, a: this.a };
    }
    /**
     * Returns the hsva values interpolated into a string with the following format:
     * "hsva(xxx, xxx, xxx, xx)".
     */
    toHsvString() {
      const hsv = rgbToHsv(this.r, this.g, this.b);
      const h3 = Math.round(hsv.h * 360);
      const s4 = Math.round(hsv.s * 100);
      const v2 = Math.round(hsv.v * 100);
      return this.a === 1 ? `hsv(${h3}, ${s4}%, ${v2}%)` : `hsva(${h3}, ${s4}%, ${v2}%, ${this.roundA})`;
    }
    /**
     * Returns the object as a HSLA object.
     */
    toHsl() {
      const hsl = rgbToHsl(this.r, this.g, this.b);
      return { h: hsl.h * 360, s: hsl.s, l: hsl.l, a: this.a };
    }
    /**
     * Returns the hsla values interpolated into a string with the following format:
     * "hsla(xxx, xxx, xxx, xx)".
     */
    toHslString() {
      const hsl = rgbToHsl(this.r, this.g, this.b);
      const h3 = Math.round(hsl.h * 360);
      const s4 = Math.round(hsl.s * 100);
      const l6 = Math.round(hsl.l * 100);
      return this.a === 1 ? `hsl(${h3}, ${s4}%, ${l6}%)` : `hsla(${h3}, ${s4}%, ${l6}%, ${this.roundA})`;
    }
    /**
     * Returns the hex value of the color.
     * @param allow3Char will shorten hex value to 3 char if possible
     */
    toHex(allow3Char = false) {
      return rgbToHex(this.r, this.g, this.b, allow3Char);
    }
    /**
     * Returns the hex value of the color -with a # prefixed.
     * @param allow3Char will shorten hex value to 3 char if possible
     */
    toHexString(allow3Char = false) {
      return "#" + this.toHex(allow3Char);
    }
    /**
     * Returns the hex 8 value of the color.
     * @param allow4Char will shorten hex value to 4 char if possible
     */
    toHex8(allow4Char = false) {
      return rgbaToHex(this.r, this.g, this.b, this.a, allow4Char);
    }
    /**
     * Returns the hex 8 value of the color -with a # prefixed.
     * @param allow4Char will shorten hex value to 4 char if possible
     */
    toHex8String(allow4Char = false) {
      return "#" + this.toHex8(allow4Char);
    }
    /**
     * Returns the shorter hex value of the color depends on its alpha -with a # prefixed.
     * @param allowShortChar will shorten hex value to 3 or 4 char if possible
     */
    toHexShortString(allowShortChar = false) {
      return this.a === 1 ? this.toHexString(allowShortChar) : this.toHex8String(allowShortChar);
    }
    /**
     * Returns the object as a RGBA object.
     */
    toRgb() {
      return {
        r: Math.round(this.r),
        g: Math.round(this.g),
        b: Math.round(this.b),
        a: this.a
      };
    }
    /**
     * Returns the RGBA values interpolated into a string with the following format:
     * "RGBA(xxx, xxx, xxx, xx)".
     */
    toRgbString() {
      const r8 = Math.round(this.r);
      const g2 = Math.round(this.g);
      const b3 = Math.round(this.b);
      return this.a === 1 ? `rgb(${r8}, ${g2}, ${b3})` : `rgba(${r8}, ${g2}, ${b3}, ${this.roundA})`;
    }
    /**
     * Returns the object as a RGBA object.
     */
    toPercentageRgb() {
      const fmt = (x2) => `${Math.round(bound01(x2, 255) * 100)}%`;
      return {
        r: fmt(this.r),
        g: fmt(this.g),
        b: fmt(this.b),
        a: this.a
      };
    }
    /**
     * Returns the RGBA relative values interpolated into a string
     */
    toPercentageRgbString() {
      const rnd = (x2) => Math.round(bound01(x2, 255) * 100);
      return this.a === 1 ? `rgb(${rnd(this.r)}%, ${rnd(this.g)}%, ${rnd(this.b)}%)` : `rgba(${rnd(this.r)}%, ${rnd(this.g)}%, ${rnd(this.b)}%, ${this.roundA})`;
    }
    toCmyk() {
      return {
        ...rgbToCmyk(this.r, this.g, this.b)
      };
    }
    toCmykString() {
      const { c: c5, m: m3, y: y3, k: k2 } = rgbToCmyk(this.r, this.g, this.b);
      return `cmyk(${c5}, ${m3}, ${y3}, ${k2})`;
    }
    /**
     * The 'real' name of the color -if there is one.
     */
    toName() {
      if (this.a === 0) {
        return "transparent";
      }
      if (this.a < 1) {
        return false;
      }
      const hex = "#" + rgbToHex(this.r, this.g, this.b, false);
      for (const [key, value] of Object.entries(names)) {
        if (hex === value) {
          return key;
        }
      }
      return false;
    }
    toString(format) {
      const formatSet = Boolean(format);
      format = format ?? this.format;
      let formattedString = false;
      const hasAlpha = this.a < 1 && this.a >= 0;
      const needsAlphaFormat = !formatSet && hasAlpha && (format.startsWith("hex") || format === "name");
      if (needsAlphaFormat) {
        if (format === "name" && this.a === 0) {
          return this.toName();
        }
        return this.toRgbString();
      }
      if (format === "rgb") {
        formattedString = this.toRgbString();
      }
      if (format === "prgb") {
        formattedString = this.toPercentageRgbString();
      }
      if (format === "hex" || format === "hex6") {
        formattedString = this.toHexString();
      }
      if (format === "hex3") {
        formattedString = this.toHexString(true);
      }
      if (format === "hex4") {
        formattedString = this.toHex8String(true);
      }
      if (format === "hex8") {
        formattedString = this.toHex8String();
      }
      if (format === "name") {
        formattedString = this.toName();
      }
      if (format === "hsl") {
        formattedString = this.toHslString();
      }
      if (format === "hsv") {
        formattedString = this.toHsvString();
      }
      if (format === "cmyk") {
        formattedString = this.toCmykString();
      }
      return formattedString || this.toHexString();
    }
    toNumber() {
      return (Math.round(this.r) << 16) + (Math.round(this.g) << 8) + Math.round(this.b);
    }
    clone() {
      return new _TinyColor(this.toString());
    }
    /**
     * Lighten the color a given amount. Providing 100 will always return white.
     * @param amount - valid between 1-100
     */
    lighten(amount = 10) {
      const hsl = this.toHsl();
      hsl.l += amount / 100;
      hsl.l = clamp01(hsl.l);
      return new _TinyColor(hsl);
    }
    /**
     * Brighten the color a given amount, from 0 to 100.
     * @param amount - valid between 1-100
     */
    brighten(amount = 10) {
      const rgb = this.toRgb();
      rgb.r = Math.max(0, Math.min(255, rgb.r - Math.round(255 * -(amount / 100))));
      rgb.g = Math.max(0, Math.min(255, rgb.g - Math.round(255 * -(amount / 100))));
      rgb.b = Math.max(0, Math.min(255, rgb.b - Math.round(255 * -(amount / 100))));
      return new _TinyColor(rgb);
    }
    /**
     * Darken the color a given amount, from 0 to 100.
     * Providing 100 will always return black.
     * @param amount - valid between 1-100
     */
    darken(amount = 10) {
      const hsl = this.toHsl();
      hsl.l -= amount / 100;
      hsl.l = clamp01(hsl.l);
      return new _TinyColor(hsl);
    }
    /**
     * Mix the color with pure white, from 0 to 100.
     * Providing 0 will do nothing, providing 100 will always return white.
     * @param amount - valid between 1-100
     */
    tint(amount = 10) {
      return this.mix("white", amount);
    }
    /**
     * Mix the color with pure black, from 0 to 100.
     * Providing 0 will do nothing, providing 100 will always return black.
     * @param amount - valid between 1-100
     */
    shade(amount = 10) {
      return this.mix("black", amount);
    }
    /**
     * Desaturate the color a given amount, from 0 to 100.
     * Providing 100 will is the same as calling greyscale
     * @param amount - valid between 1-100
     */
    desaturate(amount = 10) {
      const hsl = this.toHsl();
      hsl.s -= amount / 100;
      hsl.s = clamp01(hsl.s);
      return new _TinyColor(hsl);
    }
    /**
     * Saturate the color a given amount, from 0 to 100.
     * @param amount - valid between 1-100
     */
    saturate(amount = 10) {
      const hsl = this.toHsl();
      hsl.s += amount / 100;
      hsl.s = clamp01(hsl.s);
      return new _TinyColor(hsl);
    }
    /**
     * Completely desaturates a color into greyscale.
     * Same as calling `desaturate(100)`
     */
    greyscale() {
      return this.desaturate(100);
    }
    /**
     * Spin takes a positive or negative amount within [-360, 360] indicating the change of hue.
     * Values outside of this range will be wrapped into this range.
     */
    spin(amount) {
      const hsl = this.toHsl();
      const hue = (hsl.h + amount) % 360;
      hsl.h = hue < 0 ? 360 + hue : hue;
      return new _TinyColor(hsl);
    }
    /**
     * Mix the current color a given amount with another color, from 0 to 100.
     * 0 means no mixing (return current color).
     */
    mix(color, amount = 50) {
      const rgb1 = this.toRgb();
      const rgb2 = new _TinyColor(color).toRgb();
      const p4 = amount / 100;
      const rgba = {
        r: (rgb2.r - rgb1.r) * p4 + rgb1.r,
        g: (rgb2.g - rgb1.g) * p4 + rgb1.g,
        b: (rgb2.b - rgb1.b) * p4 + rgb1.b,
        a: (rgb2.a - rgb1.a) * p4 + rgb1.a
      };
      return new _TinyColor(rgba);
    }
    analogous(results = 6, slices = 30) {
      const hsl = this.toHsl();
      const part = 360 / slices;
      const ret = [this];
      for (hsl.h = (hsl.h - (part * results >> 1) + 720) % 360; --results; ) {
        hsl.h = (hsl.h + part) % 360;
        ret.push(new _TinyColor(hsl));
      }
      return ret;
    }
    /**
     * taken from https://github.com/infusion/jQuery-xcolor/blob/master/jquery.xcolor.js
     */
    complement() {
      const hsl = this.toHsl();
      hsl.h = (hsl.h + 180) % 360;
      return new _TinyColor(hsl);
    }
    monochromatic(results = 6) {
      const hsv = this.toHsv();
      const { h: h3 } = hsv;
      const { s: s4 } = hsv;
      let { v: v2 } = hsv;
      const res = [];
      const modification = 1 / results;
      while (results--) {
        res.push(new _TinyColor({ h: h3, s: s4, v: v2 }));
        v2 = (v2 + modification) % 1;
      }
      return res;
    }
    splitcomplement() {
      const hsl = this.toHsl();
      const { h: h3 } = hsl;
      return [
        this,
        new _TinyColor({ h: (h3 + 72) % 360, s: hsl.s, l: hsl.l }),
        new _TinyColor({ h: (h3 + 216) % 360, s: hsl.s, l: hsl.l })
      ];
    }
    /**
     * Compute how the color would appear on a background
     */
    onBackground(background) {
      const fg = this.toRgb();
      const bg = new _TinyColor(background).toRgb();
      const alpha = fg.a + bg.a * (1 - fg.a);
      return new _TinyColor({
        r: (fg.r * fg.a + bg.r * bg.a * (1 - fg.a)) / alpha,
        g: (fg.g * fg.a + bg.g * bg.a * (1 - fg.a)) / alpha,
        b: (fg.b * fg.a + bg.b * bg.a * (1 - fg.a)) / alpha,
        a: alpha
      });
    }
    /**
     * Alias for `polyad(3)`
     */
    triad() {
      return this.polyad(3);
    }
    /**
     * Alias for `polyad(4)`
     */
    tetrad() {
      return this.polyad(4);
    }
    /**
     * Get polyad colors, like (for 1, 2, 3, 4, 5, 6, 7, 8, etc...)
     * monad, dyad, triad, tetrad, pentad, hexad, heptad, octad, etc...
     */
    polyad(n7) {
      const hsl = this.toHsl();
      const { h: h3 } = hsl;
      const result = [this];
      const increment = 360 / n7;
      for (let i9 = 1; i9 < n7; i9++) {
        result.push(new _TinyColor({ h: (h3 + i9 * increment) % 360, s: hsl.s, l: hsl.l }));
      }
      return result;
    }
    /**
     * compare color vs current color
     */
    equals(color) {
      const comparedColor = new _TinyColor(color);
      if (this.format === "cmyk" || comparedColor.format === "cmyk") {
        return this.toCmykString() === comparedColor.toCmykString();
      }
      return this.toRgbString() === comparedColor.toRgbString();
    }
  };

  // node_modules/lit-html/directives/style-map.js
  var n6 = "important";
  var i7 = " !" + n6;
  var o9 = e6(class extends i5 {
    constructor(t7) {
      if (super(t7), t7.type !== t5.ATTRIBUTE || "style" !== t7.name || t7.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
    }
    render(t7) {
      return Object.keys(t7).reduce((e10, r8) => {
        const s4 = t7[r8];
        return null == s4 ? e10 : e10 + `${r8 = r8.includes("-") ? r8 : r8.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${s4};`;
      }, "");
    }
    update(e10, [r8]) {
      const { style: s4 } = e10.element;
      if (void 0 === this.ft) return this.ft = new Set(Object.keys(r8)), this.render(r8);
      for (const t7 of this.ft) null == r8[t7] && (this.ft.delete(t7), t7.includes("-") ? s4.removeProperty(t7) : s4[t7] = null);
      for (const t7 in r8) {
        const e11 = r8[t7];
        if (null != e11) {
          this.ft.add(t7);
          const r9 = "string" == typeof e11 && e11.endsWith(i7);
          t7.includes("-") || r9 ? s4.setProperty(t7, r9 ? e11.slice(0, -11) : e11, r9 ? n6 : "") : s4[t7] = e11;
        }
      }
      return E;
    }
  });

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.FAKQ4NNK.js
  var WaColorPicker = class extends WebAwesomeFormAssociatedElement {
    constructor() {
      super();
      this.hasSlotController = new HasSlotController(this, "hint", "label");
      this.isSafeValue = false;
      this.localize = new LocalizeController2(this);
      this.hasFocus = false;
      this.isDraggingGridHandle = false;
      this.inputValue = "";
      this.hue = 0;
      this.isEmpty = true;
      this.saturation = 100;
      this.brightness = 100;
      this.alpha = 100;
      this._value = null;
      this.defaultValue = this.getAttribute("value") || null;
      this.withLabel = false;
      this.withHint = false;
      this.hasEyeDropper = false;
      this.label = "";
      this.hint = "";
      this.format = "hex";
      this.size = "m";
      this.placement = "bottom-start";
      this.withoutFormatToggle = false;
      this.name = null;
      this.disabled = false;
      this.open = false;
      this.opacity = false;
      this.uppercase = false;
      this.swatches = "";
      this.required = false;
      this.handleFocusIn = () => {
        this.hasFocus = true;
      };
      this.handleFocusOut = () => {
        this.hasFocus = false;
      };
      this.reportValidityAfterShow = () => {
        this.removeEventListener("invalid", this.emitInvalid);
        this.reportValidity();
        this.addEventListener("invalid", this.emitInvalid);
      };
      this.handleKeyDown = (event) => {
        if (this.open && event.key === "Escape" && isTopDismissible(this)) {
          event.stopPropagation();
          this.hide();
          this.focus();
        }
      };
      this.handleDocumentKeyDown = (event) => {
        if (event.key === "Escape" && this.open && isTopDismissible(this)) {
          event.stopPropagation();
          this.focus();
          this.hide();
          return;
        }
        if (event.key === "Tab") {
          setTimeout(() => {
            const activeElement = this.getRootNode() instanceof ShadowRoot ? document.activeElement?.shadowRoot?.activeElement : document.activeElement;
            if (!this || activeElement?.closest(this.tagName.toLowerCase()) !== this) {
              this.hide();
            }
          });
        }
      };
      this.handleDocumentMouseDown = (event) => {
        const path = event.composedPath();
        const isInsideRelevantArea = path.some(
          (element) => element instanceof Element && (element.closest(".color-picker") || element === this.trigger)
        );
        if (this && !isInsideRelevantArea) {
          this.hide();
        }
      };
      if (!o5) {
        this.addEventListener("focusin", this.handleFocusIn);
        this.addEventListener("focusout", this.handleFocusOut);
      }
      this.opacity = this.hasAttribute("opacity");
      this.uppercase = this.hasAttribute("uppercase");
      const format = this.getAttribute("format");
      if (format === "rgb" || format === "hsl" || format === "hsv") {
        this.format = format;
      }
      this.handleValueChange("", this.value || "");
    }
    static get validators() {
      const validators = o5 ? [] : [RequiredValidator()];
      return [...super.validators, ...validators];
    }
    // @TODO: This is a hacky way to show the "Please fill out this field", do we want the old behavior where it opens the dropdown?
    //   or is the new behavior okay?
    get validationTarget() {
      if (this.popup?.active) {
        return this.input;
      }
      return this.trigger;
    }
    /** The current value of the input, submitted as a name/value pair with form data. */
    get value() {
      if (this.valueHasChanged) {
        return this._value;
      }
      return this._value ?? this.defaultValue;
    }
    set value(val) {
      if (this._value === val) {
        return;
      }
      this.valueHasChanged = true;
      this._value = val;
    }
    handleSizeChange() {
      warnDeprecatedSize(this.localName, this.size);
    }
    /**
     * @internal
     */
    updateFormValue(value) {
      if (value == null) {
        this.setValue("", null);
        return;
      }
      super.updateFormValue(value);
    }
    handleCopy() {
      this.input.select();
      document.execCommand("copy");
      this.previewButton.focus();
      this.previewButton.classList.add("preview-color-copied");
      this.previewButton.addEventListener("animationend", () => {
        this.previewButton.classList.remove("preview-color-copied");
      });
    }
    handleFormatToggle() {
      const formats = ["hex", "rgb", "hsl", "hsv"];
      const nextIndex = (formats.indexOf(this.format) + 1) % formats.length;
      this.format = formats[nextIndex];
      this.setColor(this.value || "");
      this.updateComplete.then(() => {
        this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
        this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
      });
    }
    handleAlphaDrag(event) {
      const container = this.shadowRoot.querySelector(".slider.alpha");
      const handle = container.querySelector(".slider-handle");
      const { width } = container.getBoundingClientRect();
      let initialValue = this.value;
      let currentValue = this.value;
      handle.focus();
      event.preventDefault();
      drag(container, {
        onMove: (x2) => {
          if (this.disabled) {
            return;
          }
          this.alpha = clamp(x2 / width * 100, 0, 100);
          this.syncValues();
          if (this.value !== currentValue) {
            currentValue = this.value;
            this.updateComplete.then(() => {
              this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
            });
          }
        },
        onStop: () => {
          if (!this.disabled && this.value !== initialValue) {
            initialValue = this.value;
            this.updateComplete.then(() => {
              this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
            });
          }
        },
        initialEvent: event
      });
    }
    handleHueDrag(event) {
      const container = this.shadowRoot.querySelector(".slider.hue");
      const handle = container.querySelector(".slider-handle");
      const { width } = container.getBoundingClientRect();
      let initialValue = this.value;
      let currentValue = this.value;
      handle.focus();
      event.preventDefault();
      drag(container, {
        onMove: (x2) => {
          if (this.disabled) {
            return;
          }
          this.hue = clamp(x2 / width * 360, 0, 360);
          this.syncValues();
          if (this.value !== currentValue) {
            currentValue = this.value;
            this.updateComplete.then(() => {
              this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
            });
          }
        },
        onStop: () => {
          if (!this.disabled && this.value !== initialValue) {
            initialValue = this.value;
            this.updateComplete.then(() => {
              this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
            });
          }
        },
        initialEvent: event
      });
    }
    handleGridDrag(event) {
      const grid = this.shadowRoot.querySelector(".grid");
      const handle = grid.querySelector(".grid-handle");
      const { width, height } = grid.getBoundingClientRect();
      let initialValue = this.value;
      let currentValue = this.value;
      handle.focus();
      event.preventDefault();
      this.isDraggingGridHandle = true;
      drag(grid, {
        onMove: (x2, y3) => {
          if (this.disabled) {
            return;
          }
          this.saturation = clamp(x2 / width * 100, 0, 100);
          this.brightness = clamp(100 - y3 / height * 100, 0, 100);
          this.syncValues();
          if (this.value !== currentValue) {
            currentValue = this.value;
            this.updateComplete.then(() => {
              this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
            });
          }
        },
        onStop: () => {
          this.isDraggingGridHandle = false;
          if (!this.disabled && this.value !== initialValue) {
            initialValue = this.value;
            this.updateComplete.then(() => {
              this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
            });
          }
        },
        initialEvent: event
      });
    }
    handleAlphaKeyDown(event) {
      const increment = event.shiftKey ? 10 : 1;
      const oldValue = this.value;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        this.alpha = clamp(this.alpha - increment, 0, 100);
        this.syncValues();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        this.alpha = clamp(this.alpha + increment, 0, 100);
        this.syncValues();
      }
      if (event.key === "Home") {
        event.preventDefault();
        this.alpha = 0;
        this.syncValues();
      }
      if (event.key === "End") {
        event.preventDefault();
        this.alpha = 100;
        this.syncValues();
      }
      if (this.value !== oldValue) {
        this.updateComplete.then(() => {
          this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
          this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
        });
      }
    }
    handleHueKeyDown(event) {
      const increment = event.shiftKey ? 10 : 1;
      const oldValue = this.value;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        this.hue = clamp(this.hue - increment, 0, 360);
        this.syncValues();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        this.hue = clamp(this.hue + increment, 0, 360);
        this.syncValues();
      }
      if (event.key === "Home") {
        event.preventDefault();
        this.hue = 0;
        this.syncValues();
      }
      if (event.key === "End") {
        event.preventDefault();
        this.hue = 360;
        this.syncValues();
      }
      if (this.value !== oldValue) {
        this.updateComplete.then(() => {
          this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
          this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
        });
      }
    }
    handleGridKeyDown(event) {
      const increment = event.shiftKey ? 10 : 1;
      const oldValue = this.value;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        this.saturation = clamp(this.saturation - increment, 0, 100);
        this.syncValues();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        this.saturation = clamp(this.saturation + increment, 0, 100);
        this.syncValues();
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        this.brightness = clamp(this.brightness + increment, 0, 100);
        this.syncValues();
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        this.brightness = clamp(this.brightness - increment, 0, 100);
        this.syncValues();
      }
      if (this.value !== oldValue) {
        this.updateComplete.then(() => {
          this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
          this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
        });
      }
    }
    handleInputChange(event) {
      const target = event.target;
      const oldValue = this.value;
      event.stopPropagation();
      if (this.input.value) {
        this.setColor(target.value);
        target.value = this.value || "";
      } else {
        this.value = "";
      }
      if (this.value !== oldValue) {
        this.updateComplete.then(() => {
          this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
          this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
        });
      }
    }
    handleInputInput(event) {
      this.updateValidity();
      event.stopPropagation();
    }
    handleInputKeyDown(event) {
      if (event.key === "Enter") {
        const oldValue = this.value;
        if (this.input.value) {
          this.setColor(this.input.value);
          this.input.value = this.value;
          if (this.value !== oldValue) {
            this.updateComplete.then(() => {
              this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
              this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
            });
          }
          setTimeout(() => this.input.select());
        } else {
          this.hue = 0;
        }
      }
    }
    handleTouchMove(event) {
      event.preventDefault();
    }
    parseColor(colorString) {
      if (!colorString || colorString.trim() === "") {
        return null;
      }
      const color = new TinyColor(colorString);
      if (!color.isValid) {
        return null;
      }
      const hslColor = color.toHsl();
      const rgb = color.toRgb();
      const hsvColor = color.toHsv();
      if (!rgb || rgb.r == null || rgb.g == null || rgb.b == null) {
        return null;
      }
      const hsl = {
        h: hslColor.h || 0,
        s: (hslColor.s || 0) * 100,
        l: (hslColor.l || 0) * 100,
        a: hslColor.a || 0
      };
      const hex = color.toHexString();
      const hexa = color.toHex8String();
      const hsv = {
        h: hsvColor.h || 0,
        s: (hsvColor.s || 0) * 100,
        v: (hsvColor.v || 0) * 100,
        a: hsvColor.a || 0
      };
      return {
        hsl: {
          h: hsl.h,
          s: hsl.s,
          l: hsl.l,
          string: this.setLetterCase(`hsl(${Math.round(hsl.h)}, ${Math.round(hsl.s)}%, ${Math.round(hsl.l)}%)`)
        },
        hsla: {
          h: hsl.h,
          s: hsl.s,
          l: hsl.l,
          a: hsl.a,
          string: this.setLetterCase(
            `hsla(${Math.round(hsl.h)}, ${Math.round(hsl.s)}%, ${Math.round(hsl.l)}%, ${hsl.a.toFixed(2).toString()})`
          )
        },
        hsv: {
          h: hsv.h,
          s: hsv.s,
          v: hsv.v,
          string: this.setLetterCase(`hsv(${Math.round(hsv.h)}, ${Math.round(hsv.s)}%, ${Math.round(hsv.v)}%)`)
        },
        hsva: {
          h: hsv.h,
          s: hsv.s,
          v: hsv.v,
          a: hsv.a,
          string: this.setLetterCase(
            `hsva(${Math.round(hsv.h)}, ${Math.round(hsv.s)}%, ${Math.round(hsv.v)}%, ${hsv.a.toFixed(2).toString()})`
          )
        },
        rgb: {
          r: rgb.r,
          g: rgb.g,
          b: rgb.b,
          string: this.setLetterCase(`rgb(${Math.round(rgb.r)}, ${Math.round(rgb.g)}, ${Math.round(rgb.b)})`)
        },
        rgba: {
          r: rgb.r,
          g: rgb.g,
          b: rgb.b,
          a: rgb.a || 0,
          string: this.setLetterCase(
            `rgba(${Math.round(rgb.r)}, ${Math.round(rgb.g)}, ${Math.round(rgb.b)}, ${(rgb.a || 0).toFixed(2).toString()})`
          )
        },
        hex: this.setLetterCase(hex),
        hexa: this.setLetterCase(hexa)
      };
    }
    setColor(colorString) {
      const newColor = this.parseColor(colorString);
      if (newColor === null) {
        return false;
      }
      this.hue = newColor.hsva.h;
      this.saturation = newColor.hsva.s;
      this.brightness = newColor.hsva.v;
      this.alpha = this.opacity ? newColor.hsva.a * 100 : 100;
      this.syncValues();
      return true;
    }
    setLetterCase(string) {
      if (typeof string !== "string") {
        return "";
      }
      return this.uppercase ? string.toUpperCase() : string.toLowerCase();
    }
    async syncValues() {
      const currentColor = this.parseColor(
        `hsva(${this.hue}, ${this.saturation}%, ${this.brightness}%, ${this.alpha / 100})`
      );
      if (currentColor === null) {
        return;
      }
      if (this.format === "hsl") {
        this.inputValue = this.opacity ? currentColor.hsla.string : currentColor.hsl.string;
      } else if (this.format === "rgb") {
        this.inputValue = this.opacity ? currentColor.rgba.string : currentColor.rgb.string;
      } else if (this.format === "hsv") {
        this.inputValue = this.opacity ? currentColor.hsva.string : currentColor.hsv.string;
      } else {
        this.inputValue = this.opacity ? currentColor.hexa : currentColor.hex;
      }
      this.isSafeValue = true;
      this.value = this.inputValue;
      await this.updateComplete;
      this.isSafeValue = false;
    }
    handleAfterHide() {
      this.previewButton.classList.remove("preview-color-copied");
      this.updateValidity();
    }
    handleAfterShow() {
      this.updateValidity();
    }
    handleEyeDropper() {
      if (!this.hasEyeDropper) {
        return;
      }
      const eyeDropper = new EyeDropper();
      eyeDropper.open().then((colorSelectionResult) => {
        if (this.disabled) {
          return;
        }
        const oldValue = this.value;
        this.setColor(colorSelectionResult.sRGBHex);
        if (this.value !== oldValue) {
          this.updateComplete.then(() => {
            this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
            this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
          });
        }
      }).catch(() => {
      });
    }
    selectSwatch(color) {
      const oldValue = this.value;
      if (!this.disabled) {
        this.setColor(color);
        if (this.value !== oldValue) {
          this.updateComplete.then(() => {
            this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
            this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
          });
        }
      }
    }
    /** Generates a hex string from HSV values. Hue must be 0-360. All other arguments must be 0-100. */
    getHexString(hue, saturation, brightness, alpha = 100) {
      const color = new TinyColor(`hsva(${hue}, ${saturation}%, ${brightness}%, ${alpha / 100})`);
      if (!color.isValid) {
        return "";
      }
      return color.toHex8String();
    }
    // Prevents nested components from leaking events
    stopNestedEventPropagation(event) {
      event.stopImmediatePropagation();
    }
    handleFormatChange() {
      this.syncValues();
    }
    handleOpacityChange() {
      this.alpha = 100;
    }
    willUpdate(changedProperties) {
      if (changedProperties.has("value") || changedProperties.has("defaultValue")) {
        this.handleValueChange(changedProperties.get("value") || "", this.value || "");
      }
      if (!this.hasUpdated && this.open && this.disabled) {
        this.open = false;
      }
      super.willUpdate(changedProperties);
    }
    handleValueChange(oldValue, newValue) {
      this.isEmpty = !newValue;
      if (!newValue) {
        this.hue = 0;
        this.saturation = 0;
        this.brightness = 100;
        this.alpha = 100;
      }
      if (!this.isSafeValue) {
        const newColor = this.parseColor(newValue);
        if (newColor !== null) {
          this.inputValue = this.value || "";
          this.hue = newColor.hsva.h;
          this.saturation = newColor.hsva.s;
          this.brightness = newColor.hsva.v;
          this.alpha = this.opacity ? newColor.hsva.a * 100 : 100;
          this.syncValues();
        } else {
          this.inputValue = oldValue ?? "";
        }
      }
      this.requestUpdate();
    }
    /** Sets focus on the color picker. */
    focus(options) {
      this.trigger.focus(options);
    }
    /** Removes focus from the color picker. */
    blur() {
      const elementToBlur = this.trigger;
      if (this.hasFocus) {
        elementToBlur.focus({ preventScroll: true });
        elementToBlur.blur();
      }
      if (this.popup?.active) {
        this.hide();
      }
    }
    /** Returns the current value as a string in the specified format. */
    getFormattedValue(format = "hex") {
      const currentColor = this.parseColor(
        `hsva(${this.hue}, ${this.saturation}%, ${this.brightness}%, ${this.alpha / 100})`
      );
      if (currentColor === null) {
        return "";
      }
      switch (format) {
        case "hex":
          return currentColor.hex;
        case "hexa":
          return currentColor.hexa;
        case "rgb":
          return currentColor.rgb.string;
        case "rgba":
          return currentColor.rgba.string;
        case "hsl":
          return currentColor.hsl.string;
        case "hsla":
          return currentColor.hsla.string;
        case "hsv":
          return currentColor.hsv.string;
        case "hsva":
          return currentColor.hsva.string;
        default:
          return "";
      }
    }
    /** Checks for validity and shows the browser's validation message if the control is invalid. */
    reportValidity() {
      if (!this.validity.valid && !this.open) {
        this.addEventListener("wa-after-show", this.reportValidityAfterShow, { once: true });
        this.show();
        if (!this.disabled) {
          this.dispatchEvent(new WaInvalidEvent());
        }
        return false;
      }
      return super.reportValidity();
    }
    formResetCallback() {
      this.value = this.defaultValue;
      super.formResetCallback();
    }
    firstUpdated(changedProperties) {
      super.firstUpdated(changedProperties);
      this.hasEyeDropper = "EyeDropper" in window;
      if (this.open) {
        this.handleOpenChange();
      }
    }
    handleTriggerClick() {
      if (this.open) {
        this.hide();
      } else {
        this.show();
        this.focus();
      }
    }
    async handleTriggerKeyDown(event) {
      if ([" ", "Enter"].includes(event.key)) {
        event.preventDefault();
        this.handleTriggerClick();
        return;
      }
    }
    handleTriggerKeyUp(event) {
      if (event.key === " ") {
        event.preventDefault();
      }
    }
    updateAccessibleTrigger() {
      const accessibleTrigger = this.trigger;
      if (accessibleTrigger) {
        accessibleTrigger.setAttribute("aria-haspopup", "true");
        accessibleTrigger.setAttribute("aria-expanded", this.open ? "true" : "false");
      }
    }
    /** Shows the color picker panel. */
    async show() {
      if (this.open || this.disabled) {
        return void 0;
      }
      this.open = true;
      return waitForEvent(this, "wa-after-show");
    }
    /** Hides the color picker panel */
    async hide() {
      if (!this.open) {
        return void 0;
      }
      this.open = false;
      return waitForEvent(this, "wa-after-hide");
    }
    addOpenListeners() {
      this.wrapper.addEventListener("keydown", this.handleKeyDown);
      document.addEventListener("keydown", this.handleDocumentKeyDown);
      document.addEventListener("mousedown", this.handleDocumentMouseDown);
      registerDismissible(this);
    }
    removeOpenListeners() {
      if (this.wrapper) {
        this.wrapper.removeEventListener("keydown", this.handleKeyDown);
      }
      document.removeEventListener("keydown", this.handleDocumentKeyDown);
      document.removeEventListener("mousedown", this.handleDocumentMouseDown);
      unregisterDismissible(this);
    }
    async handleOpenChange() {
      if (this.open && this.disabled) {
        this.open = false;
        return;
      }
      this.updateAccessibleTrigger();
      if (this.open) {
        this.dispatchEvent(new CustomEvent("wa-show"));
        this.addOpenListeners();
        await this.updateComplete;
        this.wrapper.hidden = false;
        this.popup.active = true;
        await animateWithClass(this.popup.popup, "show-with-scale");
        this.dispatchEvent(new CustomEvent("wa-after-show"));
      } else {
        this.dispatchEvent(new CustomEvent("wa-hide"));
        this.removeOpenListeners();
        await animateWithClass(this.popup.popup, "hide-with-scale");
        this.wrapper.hidden = true;
        this.popup.active = false;
        this.dispatchEvent(new CustomEvent("wa-after-hide"));
      }
    }
    handleDisabledChange() {
      if (this.disabled && this.open) {
        this.open = false;
      }
    }
    render() {
      const isEmpty = this.isEmpty;
      const hasLabelSlot = this.hasSlotController.test("label", "withLabel");
      const hasHintSlot = this.hasSlotController.test("hint", "withHint");
      const hasLabel = this.label ? true : !!hasLabelSlot;
      const hasHint = this.hint ? true : !!hasHintSlot;
      const gridHandleX = this.saturation;
      const gridHandleY = 100 - this.brightness;
      const normalizedSwatches = Array.isArray(this.swatches) ? this.swatches.map((s4) => typeof s4 === "string" ? { color: s4, label: s4 } : s4) : this.swatches.split(";").filter((color) => color.trim() !== "").map((color) => ({ color: color.trim(), label: color.trim() }));
      const colorPicker = b2`
      <div
        part="base color-picker"
        class=${e7({
        "color-picker": true
      })}
        aria-disabled=${this.disabled ? "true" : "false"}
        ?inert=${this.disabled}
        tabindex="-1"
      >
        <div
          part="grid"
          class="grid"
          style=${o9({ backgroundColor: this.getHexString(this.hue, 100, 100) })}
          @pointerdown=${this.handleGridDrag}
          @touchmove=${this.handleTouchMove}
        >
          <span
            part="grid-handle"
            class=${e7({
        "grid-handle": true,
        "grid-handle-dragging": this.isDraggingGridHandle
      })}
            style=${o9({
        top: `${gridHandleY}%`,
        left: `${gridHandleX}%`,
        backgroundColor: this.getHexString(this.hue, this.saturation, this.brightness, this.alpha)
      })}
            role="application"
            aria-label="HSV"
            tabindex=${o7(this.disabled ? void 0 : "0")}
            @keydown=${this.handleGridKeyDown}
          ></span>
        </div>

        <div class="controls">
          <div class="sliders">
            <div
              part="slider hue-slider"
              class="hue slider"
              @pointerdown=${this.handleHueDrag}
              @touchmove=${this.handleTouchMove}
            >
              <span
                part="slider-handle hue-slider-handle"
                class="slider-handle"
                style=${o9({
        left: `${this.hue === 0 ? 0 : 100 / (360 / this.hue)}%`,
        backgroundColor: this.getHexString(this.hue, 100, 100)
      })}
                role="slider"
                aria-label="hue"
                aria-orientation="horizontal"
                aria-valuemin="0"
                aria-valuemax="360"
                aria-valuenow=${`${Math.round(this.hue)}`}
                tabindex=${o7(this.disabled ? void 0 : "0")}
                @keydown=${this.handleHueKeyDown}
              ></span>
            </div>

            ${this.opacity ? b2`
                  <div
                    part="slider opacity-slider"
                    class="alpha slider transparent-bg"
                    @pointerdown="${this.handleAlphaDrag}"
                    @touchmove=${this.handleTouchMove}
                  >
                    <div
                      class="alpha-gradient"
                      style=${o9({
        backgroundImage: `linear-gradient(
                          to right,
                          ${this.getHexString(this.hue, this.saturation, this.brightness, 0)} 0%,
                          ${this.getHexString(this.hue, this.saturation, this.brightness, 100)} 100%
                        )`
      })}
                    ></div>
                    <span
                      part="slider-handle opacity-slider-handle"
                      class="slider-handle"
                      style=${o9({
        left: `${this.alpha}%`,
        backgroundColor: this.getHexString(this.hue, this.saturation, this.brightness, this.alpha)
      })}
                      role="slider"
                      aria-label="alpha"
                      aria-orientation="horizontal"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow=${Math.round(this.alpha)}
                      tabindex=${o7(this.disabled ? void 0 : "0")}
                      @keydown=${this.handleAlphaKeyDown}
                    ></span>
                  </div>
                ` : ""}
          </div>

          <button
            type="button"
            part="preview"
            class="preview transparent-bg"
            aria-label=${this.localize.term("copy")}
            style=${o9({
        "--preview-color": this.getHexString(this.hue, this.saturation, this.brightness, this.alpha)
      })}
            @click=${this.handleCopy}
          ></button>
        </div>

        <div class="user-input" aria-live="polite">
          <wa-input
            part="input"
            type="text"
            name=${this.name}
            size="s"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            .value=${isEmpty ? "" : this.inputValue}
            value=${isEmpty ? "" : this.inputValue}
            ?required=${this.required}
            ?disabled=${this.disabled}
            label=${this.localize.term("currentValue")}
            @keydown=${this.handleInputKeyDown}
            @change=${this.handleInputChange}
            @input=${this.handleInputInput}
            @blur=${this.stopNestedEventPropagation}
            @focus=${this.stopNestedEventPropagation}
          ></wa-input>

          <wa-button-group>
            ${!this.withoutFormatToggle ? b2`
                  <wa-button
                    part="format-button"
                    size="s"
                    appearance="outlined"
                    aria-label=${this.localize.term("toggleColorFormat")}
                    exportparts="
                      base:format-button__base,
                      button:format-button__button,
                      start:format-button__start,
                      label:format-button__label,
                      end:format-button__end,
                      caret:format-button__caret
                    "
                    @click=${this.handleFormatToggle}
                    @blur=${this.stopNestedEventPropagation}
                    @focus=${this.stopNestedEventPropagation}
                  >
                    ${this.setLetterCase(this.format)}
                  </wa-button>
                ` : ""}
            ${this.hasEyeDropper ? b2`
                  <wa-button
                    part="eyedropper-button"
                    size="s"
                    appearance="outlined"
                    exportparts="
                      base:eyedropper-button__base,
                      button:eyedropper-button__button,
                      start:eyedropper-button__start,
                      label:eyedropper-button__label,
                      end:eyedropper-button__end,
                      caret:eyedropper-button__caret
                    "
                    @click=${this.handleEyeDropper}
                    @blur=${this.stopNestedEventPropagation}
                    @focus=${this.stopNestedEventPropagation}
                  >
                    <wa-icon
                      library="system"
                      name="eyedropper"
                      variant="solid"
                      label=${this.localize.term("selectAColorFromTheScreen")}
                    ></wa-icon>
                  </wa-button>
                ` : ""}
          </wa-button-group>
        </div>

        ${normalizedSwatches.length > 0 ? b2`
              <div part="swatches" class="swatches">
                ${normalizedSwatches.map((swatch) => {
        const parsedColor = this.parseColor(swatch.color);
        if (!parsedColor) {
          return "";
        }
        return b2`
                    <div
                      part="swatch"
                      class="swatch transparent-bg"
                      tabindex=${o7(this.disabled ? void 0 : "0")}
                      role="button"
                      aria-label=${swatch.label}
                      @click=${() => this.selectSwatch(swatch.color)}
                      @keydown=${(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            this.selectSwatch(swatch.color);
          }
        }}
                    >
                      <div class="swatch-color" style=${o9({ backgroundColor: parsedColor.hexa })}></div>
                    </div>
                  `;
      })}
              </div>
            ` : ""}
      </div>
    `;
      return b2`
      <div
        class=${e7({
        container: true,
        "form-control": true,
        "form-control-has-label": hasLabel
      })}
        part="trigger-container form-control"
      >
        <div
          part="form-control-label"
          class=${e7({
        label: true,
        "has-label": hasLabel
      })}
          id="form-control-label"
        >
          <slot name="label">${this.label}</slot>
        </div>

        <button
          id="trigger"
          part="trigger form-control-input"
          class=${e7({
        trigger: true,
        "trigger-empty": isEmpty,
        "transparent-bg": true,
        "form-control-input": true
      })}
          style=${o9({
        color: this.getHexString(this.hue, this.saturation, this.brightness, this.alpha)
      })}
          type="button"
          aria-labelledby="form-control-label"
          aria-describedby="hint"
          .disabled=${this.disabled}
          @click=${this.handleTriggerClick}
          @keydown=${this.handleTriggerKeyDown}
          @keyup=${this.handleTriggerKeyUp}
        ></button>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${e7({
        "has-slotted": hasHint
      })}
          >${this.hint}</slot
        >
      </div>

      <wa-popup
        class="color-popup"
        anchor="trigger"
        placement=${this.placement}
        distance="0"
        skidding="0"
        flip
        flip-fallback-strategy="best-fit"
        shift
        shift-padding="10"
        aria-disabled=${this.disabled ? "true" : "false"}
        @wa-after-show=${this.handleAfterShow}
        @wa-after-hide=${this.handleAfterHide}
      >
        ${colorPicker}
      </wa-popup>
    `;
    }
  };
  WaColorPicker.css = [visually_hidden_styles_default, size_styles_default, form_control_styles_default, color_picker_styles_default];
  WaColorPicker.shadowRootOptions = { ...WebAwesomeFormAssociatedElement.shadowRootOptions, delegatesFocus: true };
  __decorateClass([
    e5('[part~="color-picker"]')
  ], WaColorPicker.prototype, "wrapper", 2);
  __decorateClass([
    e5('[part~="color-picker"]')
  ], WaColorPicker.prototype, "base", 2);
  __decorateClass([
    e5('[part~="input"]')
  ], WaColorPicker.prototype, "input", 2);
  __decorateClass([
    e5('[part~="form-control-label"]')
  ], WaColorPicker.prototype, "triggerLabel", 2);
  __decorateClass([
    e5('[part~="form-control-input"]')
  ], WaColorPicker.prototype, "triggerButton", 2);
  __decorateClass([
    e5(".color-popup")
  ], WaColorPicker.prototype, "popup", 2);
  __decorateClass([
    e5('[part~="preview"]')
  ], WaColorPicker.prototype, "previewButton", 2);
  __decorateClass([
    e5('[part~="trigger"]')
  ], WaColorPicker.prototype, "trigger", 2);
  __decorateClass([
    r5()
  ], WaColorPicker.prototype, "hasFocus", 2);
  __decorateClass([
    r5()
  ], WaColorPicker.prototype, "isDraggingGridHandle", 2);
  __decorateClass([
    r5()
  ], WaColorPicker.prototype, "inputValue", 2);
  __decorateClass([
    r5()
  ], WaColorPicker.prototype, "hue", 2);
  __decorateClass([
    r5()
  ], WaColorPicker.prototype, "isEmpty", 2);
  __decorateClass([
    r5()
  ], WaColorPicker.prototype, "saturation", 2);
  __decorateClass([
    r5()
  ], WaColorPicker.prototype, "brightness", 2);
  __decorateClass([
    r5()
  ], WaColorPicker.prototype, "alpha", 2);
  __decorateClass([
    r5()
  ], WaColorPicker.prototype, "value", 1);
  __decorateClass([
    n4({ attribute: "value", reflect: true })
  ], WaColorPicker.prototype, "defaultValue", 2);
  __decorateClass([
    n4({ attribute: "with-label", reflect: true, type: Boolean })
  ], WaColorPicker.prototype, "withLabel", 2);
  __decorateClass([
    n4({ attribute: "with-hint", reflect: true, type: Boolean })
  ], WaColorPicker.prototype, "withHint", 2);
  __decorateClass([
    r5()
  ], WaColorPicker.prototype, "hasEyeDropper", 2);
  __decorateClass([
    n4()
  ], WaColorPicker.prototype, "label", 2);
  __decorateClass([
    n4({ attribute: "hint" })
  ], WaColorPicker.prototype, "hint", 2);
  __decorateClass([
    n4()
  ], WaColorPicker.prototype, "format", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaColorPicker.prototype, "size", 2);
  __decorateClass([
    watch("size")
  ], WaColorPicker.prototype, "handleSizeChange", 1);
  __decorateClass([
    n4({ reflect: true })
  ], WaColorPicker.prototype, "placement", 2);
  __decorateClass([
    n4({ attribute: "without-format-toggle", type: Boolean })
  ], WaColorPicker.prototype, "withoutFormatToggle", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaColorPicker.prototype, "name", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaColorPicker.prototype, "disabled", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaColorPicker.prototype, "open", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaColorPicker.prototype, "opacity", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaColorPicker.prototype, "uppercase", 2);
  __decorateClass([
    n4()
  ], WaColorPicker.prototype, "swatches", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaColorPicker.prototype, "required", 2);
  __decorateClass([
    t4({ passive: false })
  ], WaColorPicker.prototype, "handleTouchMove", 1);
  __decorateClass([
    watch("format", { waitUntilFirstUpdate: true })
  ], WaColorPicker.prototype, "handleFormatChange", 1);
  __decorateClass([
    watch("opacity", { waitUntilFirstUpdate: true })
  ], WaColorPicker.prototype, "handleOpacityChange", 1);
  __decorateClass([
    watch("value")
  ], WaColorPicker.prototype, "handleValueChange", 1);
  __decorateClass([
    watch("open", { waitUntilFirstUpdate: true })
  ], WaColorPicker.prototype, "handleOpenChange", 1);
  __decorateClass([
    watch("disabled", { waitUntilFirstUpdate: true })
  ], WaColorPicker.prototype, "handleDisabledChange", 1);
  WaColorPicker = __decorateClass([
    t3("wa-color-picker")
  ], WaColorPicker);
  WaColorPicker.disableWarning?.("change-in-update");

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.JTOY5KP3.js
  var WaClearEvent = class extends Event {
    constructor() {
      super("wa-clear", { bubbles: true, cancelable: false, composed: true });
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.MHRYUHI3.js
  function submitOnEnter(event, el) {
    const hasModifier = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (event.key === "Enter" && !hasModifier) {
      setTimeout(() => {
        if (!event.defaultPrevented && !event.isComposing) {
          submitForm(el);
        }
      });
    }
  }
  var submittableTags = /* @__PURE__ */ new Map([
    ["input", true],
    ["wa-input", true],
    ["wa-tag-input", true],
    ["wa-number-input", true],
    ["wa-otp-input", true],
    ["wa-slider", true]
  ]);
  var submittableTypes = /* @__PURE__ */ new Map([
    ["button", false],
    ["checkbox", false],
    ["color", false],
    ["date", false],
    ["datetime-local", false],
    ["email", true],
    ["file", false],
    ["hidden", false],
    ["image", false],
    ["month", false],
    ["number", true],
    ["password", true],
    ["radio", false],
    ["range", false],
    ["reset", true],
    ["search", true],
    ["submit", false],
    ["tel", true],
    ["text", true],
    ["time", false],
    ["url", true],
    ["week", false]
  ]);
  var isSubmittableElement = (el) => {
    const tagName = el?.localName;
    if (!tagName) {
      return false;
    }
    const isSubmittableTag = Boolean(submittableTags.get(tagName));
    if (!isSubmittableTag) {
      return false;
    }
    if (tagName !== "input" && tagName !== "wa-input") {
      return true;
    }
    const type = el.type;
    return Boolean(submittableTypes.get(type));
  };
  function submitForm(el) {
    let form = null;
    if ("form" in el) {
      form = el.form;
    }
    if (!form && "getForm" in el) {
      form = el.getForm();
    }
    if (!form) {
      return;
    }
    const formElements = Array.from(form.elements);
    const button = formElements.find((el2) => el2.type === "submit");
    if (button) {
      if (button.matches(":disabled")) {
        return;
      }
      if (["input", "button"].includes(button.localName)) {
        form.requestSubmit(button);
      } else {
        button.click();
      }
      return;
    }
    if (formElements.filter(isSubmittableElement).length === 1) {
      form.requestSubmit(null);
    }
  }

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.2BWTNB33.js
  var input_styles_default = i`
  :host {
    border-width: 0;
  }

  :host(:focus) {
    outline: none;
  }

  .text-field {
    display: flex;
    align-items: stretch;
    justify-content: start;
    position: relative;
    transition: inherit;
    height: var(--wa-form-control-height);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    cursor: text;
    color: var(--wa-form-control-value-color);
    font-size: var(--wa-form-control-value-font-size);
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    vertical-align: middle;
    width: 100%;
    transition:
      background-color var(--wa-transition-normal),
      border-color var(--wa-transition-normal),
      outline-color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    background-color: var(--wa-form-control-background-color);
    box-shadow: var(--box-shadow);
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    /* Only ring the field when the text input has focus, not inner buttons */
    &:has(input:focus, textarea:focus) {
      outline-color: var(--wa-color-focus);
    }

    /* Style disabled inputs */
    &:has(:disabled) {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .text-field {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .text-field {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .text-field {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  :host([pill]) .text-field {
    border-radius: var(--wa-border-radius-pill) !important;
  }

  .text-field {
    /* Show autofill styles over the entire text field, not just the native <input> */
    &:has(:autofill),
    &:has(:-webkit-autofill) {
      background-color: var(--wa-color-brand-fill-quiet) !important;
    }

    input,
    textarea {
      /*
      Fixes an alignment issue with placeholders.
      https://github.com/shoelace-style/webawesome/issues/342
    */
      height: 100%;

      /* Pad the control, not the field, so clicks in the padding reach the control and place the caret natively */
      padding: 0 var(--wa-form-control-padding-inline);
      border: none;
      outline: none;
      box-shadow: none;
      margin: 0;
      cursor: inherit;
      -webkit-appearance: none;
      font: inherit;

      /* Turn off Safari's autofill styles */
      &:-webkit-autofill,
      &:-webkit-autofill:hover,
      &:-webkit-autofill:focus,
      &:-webkit-autofill:active {
        -webkit-background-clip: text;
        background-color: transparent;
        -webkit-text-fill-color: inherit;
      }
    }
  }

  input {
    flex: 1 1 auto;
    min-width: 0;
    height: 100%;
    transition: inherit;

    /* prettier-ignore */
    background-color: rgb(118 118 118 / 0); /* ensures proper placeholder styles in webkit's date input */
    height: calc(var(--wa-form-control-height) - var(--border-width) * 2);
    padding-block: 0;
    color: inherit;

    &:autofill {
      &,
      &:hover,
      &:focus,
      &:active {
        box-shadow: none;
        caret-color: var(--wa-form-control-value-color);
      }
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
      user-select: none;
      -webkit-user-select: none;
    }

    &::-webkit-search-decoration,
    &::-webkit-search-cancel-button,
    &::-webkit-search-results-button,
    &::-webkit-search-results-decoration {
      -webkit-appearance: none;
    }

    &:focus {
      outline: none;
    }
  }

  textarea {
    &:autofill {
      &,
      &:hover,
      &:focus,
      &:active {
        box-shadow: none;
        caret-color: var(--wa-form-control-value-color);
      }
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
      user-select: none;
      -webkit-user-select: none;
    }
  }

  .start,
  .end {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    cursor: default;

    &::slotted(wa-icon) {
      color: var(--wa-color-neutral-on-quiet);
    }
  }

  .start::slotted(*) {
    margin-inline-start: var(--wa-form-control-padding-inline);
  }

  .end::slotted(*) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  /*
   * Clearable + Password Toggle
   */

  .clear,
  .password-toggle {
    position: relative;
    display: inline-flex;
    align-self: center;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1;
    height: 1.5em;
    font-size: inherit;
    color: var(--wa-color-neutral-on-quiet);
    border: none;
    border-radius: var(--wa-border-radius-s);
    background: none;
    padding: 0;
    transition: var(--wa-transition-normal) color;
    cursor: pointer;
    /* The box is wider than the glyph, so overhang half of that growth on each side. Keeps the
       glyph flush with the field's trailing padding edge, like every other form control. */
    margin-inline-start: -0.125em;
    margin-inline-end: calc(var(--wa-form-control-padding-inline) - 0.125em);

    &::after {
      content: '';
      position: absolute;
      inset-inline: 0;
      height: var(--wa-form-control-height);
    }

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:active {
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: var(--wa-focus-ring-offset);
    }
  }

  /* Don't show the browser's password toggle in Edge */
  ::-ms-reveal {
    display: none;
  }

  /* Hide the built-in number spinner */
  :host([without-spin-buttons]) input[type='number'] {
    -moz-appearance: textfield;

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      display: none;
    }
  }
`;

  // node_modules/lit-html/directives/live.js
  var l5 = e6(class extends i5 {
    constructor(r8) {
      if (super(r8), r8.type !== t5.PROPERTY && r8.type !== t5.ATTRIBUTE && r8.type !== t5.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
      if (!r6(r8)) throw Error("`live` bindings can only contain a single expression");
    }
    render(r8) {
      return r8;
    }
    update(i9, [t7]) {
      if (t7 === E || t7 === A) return t7;
      const o11 = i9.element, l6 = i9.name;
      if (i9.type === t5.PROPERTY) {
        if (t7 === o11[l6]) return E;
      } else if (i9.type === t5.BOOLEAN_ATTRIBUTE) {
        if (!!t7 === o11.hasAttribute(l6)) return E;
      } else if (i9.type === t5.ATTRIBUTE && o11.getAttribute(l6) === t7 + "") return E;
      return p3(i9), t7;
    }
  });

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.NEAHAQTP.js
  var WaInput = class extends WebAwesomeFormAssociatedElement {
    constructor() {
      super(...arguments);
      this.assumeInteractionOn = ["blur", "input"];
      this.hasSlotController = new HasSlotController(this, "hint", "label");
      this.localize = new LocalizeController2(this);
      this.title = "";
      this.type = "text";
      this._value = null;
      this.defaultValue = this.getAttribute("value") || null;
      this.size = "m";
      this.appearance = "outlined";
      this.pill = false;
      this.label = "";
      this.hint = "";
      this.withClear = false;
      this.placeholder = "";
      this.readonly = false;
      this.passwordToggle = false;
      this.passwordVisible = false;
      this.withoutSpinButtons = false;
      this.required = false;
      this.spellcheck = true;
      this.withLabel = false;
      this.withHint = false;
    }
    static get validators() {
      return o5 ? [] : [...super.validators, MirrorValidator()];
    }
    /** The current value of the input, submitted as a name/value pair with form data. */
    get value() {
      if (this.valueHasChanged) {
        return this._value;
      }
      return this._value ?? this.defaultValue;
    }
    set value(val) {
      if (this._value === val) {
        return;
      }
      this.valueHasChanged = true;
      this._value = val;
    }
    /**
     * @internal
     */
    updateFormValue(value) {
      if (value == null) {
        this.setValue("", null);
        return;
      }
      super.updateFormValue(value);
    }
    handleSizeChange() {
      warnDeprecatedSize(this.localName, this.size);
    }
    handleChange(event) {
      this.value = this.input.value;
      this.relayNativeEvent(event, { bubbles: true, composed: true });
    }
    handleClearClick(event) {
      event.preventDefault();
      if (this.value !== "") {
        this.value = "";
        this.updateComplete.then(() => {
          this.dispatchEvent(new WaClearEvent());
          this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
          this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
        });
      }
      this.input.focus();
    }
    handleInput() {
      this.value = this.input.value;
    }
    handleKeyDown(event) {
      submitOnEnter(event, this);
    }
    handlePasswordToggle() {
      this.passwordVisible = !this.passwordVisible;
    }
    updated(changedProperties) {
      super.updated(changedProperties);
      if (changedProperties.has("value") || changedProperties.has("defaultValue") || changedProperties.has("type")) {
        const sanitizingTypes = ["number", "date", "time", "datetime-local"];
        if (this.input && sanitizingTypes.includes(this.type) && this.value && this.input.value !== this.value) {
          this._value = this.input.value;
        }
        this.customStates.set("blank", !this.value);
        this.updateValidity();
      }
      const onlyValidityChanged = changedProperties.size === 1 && changedProperties.has("validity");
      if (!onlyValidityChanged) {
        this.updateValidity();
      }
    }
    handleStepChange() {
      this.input.step = String(this.step);
      this.updateValidity();
    }
    /** Sets focus on the input. */
    focus(options) {
      this.input.focus(options);
    }
    /** Removes focus from the input. */
    blur() {
      this.input.blur();
    }
    /** Selects all the text in the input. */
    select() {
      this.input.select();
    }
    /** Sets the start and end positions of the text selection (0-based). */
    setSelectionRange(selectionStart, selectionEnd, selectionDirection = "none") {
      this.input.setSelectionRange(selectionStart, selectionEnd, selectionDirection);
    }
    /** Replaces a range of text with a new string. */
    setRangeText(replacement, start, end, selectMode = "preserve") {
      const selectionStart = start ?? this.input.selectionStart;
      const selectionEnd = end ?? this.input.selectionEnd;
      this.input.setRangeText(replacement, selectionStart, selectionEnd, selectMode);
      if (this.value !== this.input.value) {
        this.value = this.input.value;
      }
    }
    /** Displays the browser picker for an input element (only works if the browser supports it for the input type). */
    showPicker() {
      if ("showPicker" in HTMLInputElement.prototype) {
        this.input.showPicker();
      }
    }
    /** Increments the value of a numeric input type by the value of the step attribute. */
    stepUp() {
      this.input.stepUp();
      if (this.value !== this.input.value) {
        this.value = this.input.value;
      }
    }
    /** Decrements the value of a numeric input type by the value of the step attribute. */
    stepDown() {
      this.input.stepDown();
      if (this.value !== this.input.value) {
        this.value = this.input.value;
      }
    }
    formResetCallback() {
      this.value = null;
      if (this.input) {
        this.input.value = this.value;
      }
      super.formResetCallback();
    }
    render() {
      const hasLabelSlot = this.hasSlotController.test("label", "withLabel");
      const hasHintSlot = this.hasSlotController.test("hint", "withHint");
      const hasLabel = this.label ? true : !!hasLabelSlot;
      const hasHint = this.hint ? true : !!hasHintSlot;
      const hasClearIcon = this.withClear && !this.disabled && !this.readonly;
      const isClearIconVisible = (
        // prevents hydration mismatch errors.
        (!this.didSSR || this.hasUpdated) && hasClearIcon && (typeof this.value === "number" || this.value && this.value.length > 0)
      );
      return b2`
      <label
        part="form-control-label label"
        class=${e7({
        label: true,
        "has-label": hasLabel
      })}
        for="input"
        aria-hidden=${hasLabel ? "false" : "true"}
      >
        <slot name="label">${this.label}</slot>
      </label>

      <div part="base input-wrapper" class="text-field">
        <slot name="start" part="start" class="start"></slot>

        <input
          part="input"
          id="input"
          class="control"
          type=${this.type === "password" && this.passwordVisible ? "text" : this.type}
          title=${this.title}
          name=${o7(this.name)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${o7(this.placeholder)}
          minlength=${o7(this.minlength)}
          maxlength=${o7(this.maxlength)}
          min=${o7(this.min)}
          max=${o7(this.max)}
          step=${o7(this.step)}
          .value=${l5(this.value ?? "")}
          autocapitalize=${o7(this.autocapitalize)}
          autocomplete=${o7(this.autocomplete)}
          autocorrect=${this.autocorrect ? "on" : "off"}
          ?autofocus=${this.autofocus}
          spellcheck=${this.spellcheck}
          pattern=${o7(this.pattern)}
          enterkeyhint=${o7(this.enterkeyhint)}
          inputmode=${o7(this.inputmode)}
          aria-describedby="hint"
          @change=${this.handleChange}
          @input=${this.handleInput}
          @keydown=${this.handleKeyDown}
        />

        ${isClearIconVisible ? b2`
              <button
                part="clear-button"
                class="clear"
                type="button"
                aria-label=${this.localize.term("clearEntry")}
                @click=${this.handleClearClick}
                tabindex="-1"
              >
                <slot name="clear-icon">
                  <wa-icon name="circle-xmark" library="system" variant="regular"></wa-icon>
                </slot>
              </button>
            ` : ""}
        ${this.passwordToggle && !this.disabled ? b2`
              <button
                part="password-toggle-button"
                class="password-toggle"
                type="button"
                aria-label=${this.localize.term(this.passwordVisible ? "hidePassword" : "showPassword")}
                @click=${this.handlePasswordToggle}
              >
                ${!this.passwordVisible ? b2`
                      <slot name="show-password-icon">
                        <wa-icon name="eye" library="system" variant="regular"></wa-icon>
                      </slot>
                    ` : b2`
                      <slot name="hide-password-icon">
                        <wa-icon name="eye-slash" library="system" variant="regular"></wa-icon>
                      </slot>
                    `}
              </button>
            ` : ""}

        <slot name="end" part="end" class="end"></slot>
      </div>

      <slot
        id="hint"
        part="hint"
        name="hint"
        class=${e7({
        "has-slotted": hasHint
      })}
        aria-hidden=${hasHint ? "false" : "true"}
        >${this.hint}</slot
      >
    `;
    }
  };
  WaInput.css = [size_styles_default, form_control_styles_default, input_styles_default];
  WaInput.shadowRootOptions = { ...WebAwesomeFormAssociatedElement.shadowRootOptions, delegatesFocus: true };
  __decorateClass([
    e5("input")
  ], WaInput.prototype, "input", 2);
  __decorateClass([
    n4()
  ], WaInput.prototype, "title", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaInput.prototype, "type", 2);
  __decorateClass([
    r5()
  ], WaInput.prototype, "value", 1);
  __decorateClass([
    n4({ attribute: "value", reflect: true })
  ], WaInput.prototype, "defaultValue", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaInput.prototype, "size", 2);
  __decorateClass([
    watch("size")
  ], WaInput.prototype, "handleSizeChange", 1);
  __decorateClass([
    n4({ reflect: true })
  ], WaInput.prototype, "appearance", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaInput.prototype, "pill", 2);
  __decorateClass([
    n4()
  ], WaInput.prototype, "label", 2);
  __decorateClass([
    n4({ attribute: "hint" })
  ], WaInput.prototype, "hint", 2);
  __decorateClass([
    n4({ attribute: "with-clear", type: Boolean })
  ], WaInput.prototype, "withClear", 2);
  __decorateClass([
    n4()
  ], WaInput.prototype, "placeholder", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaInput.prototype, "readonly", 2);
  __decorateClass([
    n4({ attribute: "password-toggle", type: Boolean })
  ], WaInput.prototype, "passwordToggle", 2);
  __decorateClass([
    n4({ attribute: "password-visible", type: Boolean })
  ], WaInput.prototype, "passwordVisible", 2);
  __decorateClass([
    n4({ attribute: "without-spin-buttons", type: Boolean, reflect: true })
  ], WaInput.prototype, "withoutSpinButtons", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaInput.prototype, "required", 2);
  __decorateClass([
    n4()
  ], WaInput.prototype, "pattern", 2);
  __decorateClass([
    n4({ type: Number })
  ], WaInput.prototype, "minlength", 2);
  __decorateClass([
    n4({ type: Number })
  ], WaInput.prototype, "maxlength", 2);
  __decorateClass([
    n4()
  ], WaInput.prototype, "min", 2);
  __decorateClass([
    n4()
  ], WaInput.prototype, "max", 2);
  __decorateClass([
    n4()
  ], WaInput.prototype, "step", 2);
  __decorateClass([
    n4()
  ], WaInput.prototype, "autocapitalize", 2);
  __decorateClass([
    n4({
      type: Boolean,
      converter: {
        fromAttribute: (value) => !value || value === "off" ? false : true,
        toAttribute: (value) => value ? "on" : "off"
      }
    })
  ], WaInput.prototype, "autocorrect", 2);
  __decorateClass([
    n4()
  ], WaInput.prototype, "autocomplete", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaInput.prototype, "autofocus", 2);
  __decorateClass([
    n4()
  ], WaInput.prototype, "enterkeyhint", 2);
  __decorateClass([
    n4({
      type: Boolean,
      converter: {
        // Allow "true|false" attribute values but keep the property boolean
        fromAttribute: (value) => !value || value === "false" ? false : true,
        toAttribute: (value) => value ? "true" : "false"
      }
    })
  ], WaInput.prototype, "spellcheck", 2);
  __decorateClass([
    n4()
  ], WaInput.prototype, "inputmode", 2);
  __decorateClass([
    n4({ attribute: "with-label", type: Boolean })
  ], WaInput.prototype, "withLabel", 2);
  __decorateClass([
    n4({ attribute: "with-hint", type: Boolean })
  ], WaInput.prototype, "withHint", 2);
  __decorateClass([
    watch("step", { waitUntilFirstUpdate: true })
  ], WaInput.prototype, "handleStepChange", 1);
  WaInput = __decorateClass([
    t3("wa-input")
  ], WaInput);
  WaInput.disableWarning?.("change-in-update");

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.ZWQCGLB5.js
  var WaRepositionEvent = class extends Event {
    constructor() {
      super("wa-reposition", { bubbles: true, cancelable: false, composed: true });
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.HS5AYC6E.js
  var popup_styles_default = i`
  :host {
    --arrow-color: black;
    --arrow-size: var(--wa-tooltip-arrow-size);
    --popup-border-width: 0px;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45) to calculate the length of the arrow after rotation.
     *
     * The diamond will be translated inward by --arrow-base-offset, the border thickness, to centralise it on
     * the inner edge of the popup border. This also means we need to increase the size of the arrow by the
     * same amount to compensate.
     *
     * A diamond shaped clipping mask is used to avoid overlap of popup content. This extends slightly inward so
     * the popup border is covered with no sub-pixel rounding artifacts. The diamond corners are mitred at 22.5º
     * to properly merge any arrow border with the popup border. The constant 1.4142 is derived from 1 + tan(22.5).
     *
     */
    --arrow-base-offset: var(--popup-border-width);
    --arrow-size-diagonal: calc((var(--arrow-size) + var(--arrow-base-offset)) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));
    --arrow-size-div: calc(var(--arrow-size-diagonal) * 2);
    --arrow-clipping-corner: calc(var(--arrow-base-offset) * 1.4142);

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);

    /* Clear UA styles for [popover] */
    :where(&) {
      inset: unset;
      padding: unset;
      margin: unset;
      width: unset;
      height: unset;
      color: unset;
      background: unset;
      border: unset;
      overflow: unset;
    }
  }

  .popup-fixed {
    position: fixed;
  }

  .popup:not(.popup-active) {
    display: none;
  }

  .arrow {
    position: absolute;
    width: var(--arrow-size-div);
    height: var(--arrow-size-div);
    background: var(--arrow-color);
    z-index: 3;
    clip-path: polygon(
      var(--arrow-clipping-corner) 100%,
      var(--arrow-base-offset) calc(100% - var(--arrow-base-offset)),
      calc(var(--arrow-base-offset) - 2px) calc(100% - var(--arrow-base-offset)),
      calc(100% - var(--arrow-base-offset)) calc(var(--arrow-base-offset) - 2px),
      calc(100% - var(--arrow-base-offset)) var(--arrow-base-offset),
      100% var(--arrow-clipping-corner),
      100% 100%
    );
    rotate: 45deg;
  }

  :host([data-current-placement|='left']) .arrow {
    rotate: -45deg;
  }

  :host([data-current-placement|='right']) .arrow {
    rotate: 135deg;
  }

  :host([data-current-placement|='bottom']) .arrow {
    rotate: 225deg;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge-visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: 899;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }

  /* Built-in animations */
  .show {
    animation: show var(--show-duration) ease;
  }

  .hide {
    animation: show var(--hide-duration) ease reverse;
  }

  @keyframes show {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .show-with-scale {
    animation: show-with-scale var(--show-duration) ease;
  }

  .hide-with-scale {
    animation: show-with-scale var(--hide-duration) ease reverse;
  }

  @keyframes show-with-scale {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }
`;

  // node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
  var min = Math.min;
  var max = Math.max;
  var round = Math.round;
  var floor = Math.floor;
  var createCoords = (v2) => ({
    x: v2,
    y: v2
  });
  var oppositeSideMap = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
  };
  function clamp2(start, value, end) {
    return max(start, min(value, end));
  }
  function evaluate(value, param) {
    return typeof value === "function" ? value(param) : value;
  }
  function getSide(placement) {
    return placement.split("-")[0];
  }
  function getAlignment(placement) {
    return placement.split("-")[1];
  }
  function getOppositeAxis(axis) {
    return axis === "x" ? "y" : "x";
  }
  function getAxisLength(axis) {
    return axis === "y" ? "height" : "width";
  }
  function getSideAxis(placement) {
    const firstChar = placement[0];
    return firstChar === "t" || firstChar === "b" ? "y" : "x";
  }
  function getAlignmentAxis(placement) {
    return getOppositeAxis(getSideAxis(placement));
  }
  function getAlignmentSides(placement, rects, rtl) {
    if (rtl === void 0) {
      rtl = false;
    }
    const alignment = getAlignment(placement);
    const alignmentAxis = getAlignmentAxis(placement);
    const length = getAxisLength(alignmentAxis);
    let mainAlignmentSide = alignmentAxis === "x" ? alignment === (rtl ? "end" : "start") ? "right" : "left" : alignment === "start" ? "bottom" : "top";
    if (rects.reference[length] > rects.floating[length]) {
      mainAlignmentSide = getOppositePlacement(mainAlignmentSide);
    }
    return [mainAlignmentSide, getOppositePlacement(mainAlignmentSide)];
  }
  function getExpandedPlacements(placement) {
    const oppositePlacement = getOppositePlacement(placement);
    return [getOppositeAlignmentPlacement(placement), oppositePlacement, getOppositeAlignmentPlacement(oppositePlacement)];
  }
  function getOppositeAlignmentPlacement(placement) {
    return placement.includes("start") ? placement.replace("start", "end") : placement.replace("end", "start");
  }
  function getSideList(placement, isStart, rtl) {
    if (getSideAxis(placement) === "y") {
      return isStart !== !!rtl ? ["left", "right"] : ["right", "left"];
    }
    return isStart ? ["top", "bottom"] : ["bottom", "top"];
  }
  function getOppositeAxisPlacements(placement, flipAlignment, direction, rtl) {
    const alignment = getAlignment(placement);
    let list = getSideList(placement, direction === "start", rtl);
    if (alignment) {
      list = list.map((side) => side + "-" + alignment);
      if (flipAlignment) {
        list = list.concat(list.map(getOppositeAlignmentPlacement));
      }
    }
    return list;
  }
  function getOppositePlacement(placement) {
    const side = getSide(placement);
    return oppositeSideMap[side] + placement.slice(side.length);
  }
  function expandPaddingObject(padding) {
    var _padding$top, _padding$right, _padding$bottom, _padding$left;
    return {
      top: (_padding$top = padding.top) != null ? _padding$top : 0,
      right: (_padding$right = padding.right) != null ? _padding$right : 0,
      bottom: (_padding$bottom = padding.bottom) != null ? _padding$bottom : 0,
      left: (_padding$left = padding.left) != null ? _padding$left : 0
    };
  }
  function getPaddingObject(padding) {
    return typeof padding !== "number" ? expandPaddingObject(padding) : {
      top: padding,
      right: padding,
      bottom: padding,
      left: padding
    };
  }
  function rectToClientRect(rect) {
    const {
      x: x2,
      y: y3,
      width,
      height
    } = rect;
    return {
      width,
      height,
      top: y3,
      left: x2,
      right: x2 + width,
      bottom: y3 + height,
      x: x2,
      y: y3
    };
  }

  // node_modules/@floating-ui/core/dist/floating-ui.core.mjs
  function computeCoordsFromPlacement(_ref, placement, rtl) {
    let {
      reference,
      floating
    } = _ref;
    const sideAxis = getSideAxis(placement);
    const alignmentAxis = getAlignmentAxis(placement);
    const sideLength = getAxisLength(sideAxis);
    const alignLength = getAxisLength(alignmentAxis);
    const side = getSide(placement);
    const alignment = getAlignment(placement);
    const commonAlign = reference[alignLength] / 2 - floating[alignLength] / 2;
    return {
      [sideAxis]: side === "top" || side === "left" ? reference[sideAxis] - floating[sideLength] : reference[sideAxis] + reference[sideLength],
      [alignmentAxis]: reference[alignmentAxis] + reference[alignLength] / 2 - floating[alignLength] / 2 + (alignment ? commonAlign * (alignment === "end" ? 1 : -1) * (rtl && sideAxis === "y" ? -1 : 1) : 0)
    };
  }
  async function detectOverflow(state, options) {
    var _await$platform$isEle;
    if (options === void 0) {
      options = {};
    }
    const {
      x: x2,
      y: y3,
      platform: platform2,
      rects,
      elements,
      strategy
    } = state;
    const {
      boundary = "clippingAncestors",
      rootBoundary = "viewport",
      elementContext = "floating",
      altBoundary = false,
      padding = 0
    } = evaluate(options, state);
    const paddingObject = getPaddingObject(padding);
    const altContext = elementContext === "floating" ? "reference" : "floating";
    const element = elements[altBoundary ? altContext : elementContext];
    const clippingClientRect = rectToClientRect(await platform2.getClippingRect({
      element: ((_await$platform$isEle = await (platform2.isElement == null ? void 0 : platform2.isElement(element))) != null ? _await$platform$isEle : true) ? element : element.contextElement || await (platform2.getDocumentElement == null ? void 0 : platform2.getDocumentElement(elements.floating)),
      boundary,
      rootBoundary,
      strategy
    }));
    const rect = elementContext === "floating" ? {
      x: x2,
      y: y3,
      width: rects.floating.width,
      height: rects.floating.height
    } : rects.reference;
    const offsetParent = await (platform2.getOffsetParent == null ? void 0 : platform2.getOffsetParent(elements.floating));
    const elementClientRect = rectToClientRect(platform2.convertOffsetParentRelativeRectToViewportRelativeRect ? await platform2.convertOffsetParentRelativeRectToViewportRelativeRect({
      elements,
      rect,
      offsetParent,
      strategy
    }) : rect);
    const scaleX = rect.width ? elementClientRect.width / rect.width : 0;
    const scaleY = rect.height ? elementClientRect.height / rect.height : 0;
    const offsetScale = await (platform2.isElement == null ? void 0 : platform2.isElement(offsetParent)) && await (platform2.getScale == null ? void 0 : platform2.getScale(offsetParent)) || {
      x: scaleX || scaleY || 1,
      y: scaleY || scaleX || 1
    };
    return {
      top: (clippingClientRect.top - elementClientRect.top + paddingObject.top) / offsetScale.y,
      bottom: (elementClientRect.bottom - clippingClientRect.bottom + paddingObject.bottom) / offsetScale.y,
      left: (clippingClientRect.left - elementClientRect.left + paddingObject.left) / offsetScale.x,
      right: (elementClientRect.right - clippingClientRect.right + paddingObject.right) / offsetScale.x
    };
  }
  var MAX_RESET_COUNT = 50;
  var computePosition = async (reference, floating, config) => {
    const {
      placement = "bottom",
      strategy = "absolute",
      middleware = [],
      platform: platform2
    } = config;
    const platformWithDetectOverflow = platform2.detectOverflow ? platform2 : {
      ...platform2,
      detectOverflow
    };
    const rtl = await (platform2.isRTL == null ? void 0 : platform2.isRTL(floating));
    let rects = await platform2.getElementRects({
      reference,
      floating,
      strategy
    });
    let {
      x: x2,
      y: y3
    } = computeCoordsFromPlacement(rects, placement, rtl);
    let statefulPlacement = placement;
    let resetCount = 0;
    const middlewareData = {};
    for (let i9 = 0; i9 < middleware.length; i9++) {
      const currentMiddleware = middleware[i9];
      if (!currentMiddleware) {
        continue;
      }
      const {
        name,
        fn
      } = currentMiddleware;
      const {
        x: nextX,
        y: nextY,
        data,
        reset
      } = await fn({
        x: x2,
        y: y3,
        initialPlacement: placement,
        placement: statefulPlacement,
        strategy,
        middlewareData,
        rects,
        platform: platformWithDetectOverflow,
        elements: {
          reference,
          floating
        }
      });
      x2 = nextX != null ? nextX : x2;
      y3 = nextY != null ? nextY : y3;
      middlewareData[name] = {
        ...middlewareData[name],
        ...data
      };
      if (reset && resetCount < MAX_RESET_COUNT) {
        resetCount++;
        if (typeof reset === "object") {
          if (reset.placement) {
            statefulPlacement = reset.placement;
          }
          if (reset.rects) {
            rects = reset.rects === true ? await platform2.getElementRects({
              reference,
              floating,
              strategy
            }) : reset.rects;
          }
          ({
            x: x2,
            y: y3
          } = computeCoordsFromPlacement(rects, statefulPlacement, rtl));
        }
        i9 = -1;
      }
    }
    return {
      x: x2,
      y: y3,
      placement: statefulPlacement,
      strategy,
      middlewareData
    };
  };
  var arrow = (options) => ({
    name: "arrow",
    options,
    async fn(state) {
      const {
        placement,
        rects,
        platform: platform2,
        elements,
        middlewareData
      } = state;
      const {
        element,
        padding = 0
      } = evaluate(options, state) || {};
      if (element == null) {
        return {};
      }
      const paddingObject = getPaddingObject(padding);
      const axis = getAlignmentAxis(placement);
      const length = getAxisLength(axis);
      const arrowDimensions = await platform2.getDimensions(element);
      const isYAxis = axis === "y";
      const minProp = isYAxis ? "top" : "left";
      const maxProp = isYAxis ? "bottom" : "right";
      const clientProp = isYAxis ? "clientHeight" : "clientWidth";
      const endDiff = rects.reference[length] + rects.reference[axis] - state[axis] - rects.floating[length];
      const startDiff = state[axis] - rects.reference[axis];
      const arrowOffsetParent = await (platform2.getOffsetParent == null ? void 0 : platform2.getOffsetParent(element));
      let clientSize = arrowOffsetParent ? arrowOffsetParent[clientProp] : 0;
      if (!clientSize || !await (platform2.isElement == null ? void 0 : platform2.isElement(arrowOffsetParent))) {
        clientSize = elements.floating[clientProp] || rects.floating[length];
      }
      const centerToReference = endDiff / 2 - startDiff / 2;
      const largestPossiblePadding = clientSize / 2 - arrowDimensions[length] / 2 - 1;
      const minPadding = min(paddingObject[minProp], largestPossiblePadding);
      const maxPadding = min(paddingObject[maxProp], largestPossiblePadding);
      const max2 = clientSize - arrowDimensions[length] - maxPadding;
      const center = clientSize / 2 - arrowDimensions[length] / 2 + centerToReference;
      const offset3 = clamp2(minPadding, center, max2);
      const shouldAddOffset = !middlewareData.arrow && getAlignment(placement) != null && center !== offset3 && rects.reference[length] / 2 - (center < minPadding ? minPadding : maxPadding) - arrowDimensions[length] / 2 < 0;
      const alignmentOffset = shouldAddOffset ? center < minPadding ? center - minPadding : center - max2 : 0;
      return {
        [axis]: state[axis] + alignmentOffset,
        data: {
          [axis]: offset3,
          centerOffset: center - offset3 - alignmentOffset,
          ...shouldAddOffset && {
            alignmentOffset
          }
        },
        reset: shouldAddOffset
      };
    }
  });
  var flip = function(options) {
    if (options === void 0) {
      options = {};
    }
    return {
      name: "flip",
      options,
      async fn(state) {
        var _middlewareData$arrow, _middlewareData$flip;
        const {
          placement,
          middlewareData,
          rects,
          initialPlacement,
          platform: platform2,
          elements
        } = state;
        const {
          mainAxis: checkMainAxis = true,
          crossAxis: checkCrossAxis = true,
          fallbackPlacements: specifiedFallbackPlacements,
          fallbackStrategy = "bestFit",
          fallbackAxisSideDirection = "none",
          flipAlignment = true,
          ...detectOverflowOptions
        } = evaluate(options, state);
        if ((_middlewareData$arrow = middlewareData.arrow) != null && _middlewareData$arrow.alignmentOffset) {
          return {};
        }
        const side = getSide(placement);
        const initialSideAxis = getSideAxis(initialPlacement);
        const isBasePlacement = getSide(initialPlacement) === initialPlacement;
        const rtl = await (platform2.isRTL == null ? void 0 : platform2.isRTL(elements.floating));
        const fallbackPlacements = specifiedFallbackPlacements || (isBasePlacement || !flipAlignment ? [getOppositePlacement(initialPlacement)] : getExpandedPlacements(initialPlacement));
        const hasFallbackAxisSideDirection = fallbackAxisSideDirection !== "none";
        if (!specifiedFallbackPlacements && hasFallbackAxisSideDirection) {
          fallbackPlacements.push(...getOppositeAxisPlacements(initialPlacement, flipAlignment, fallbackAxisSideDirection, rtl));
        }
        const placements2 = [initialPlacement, ...fallbackPlacements];
        const overflow = await platform2.detectOverflow(state, detectOverflowOptions);
        const overflows = [];
        let overflowsData = ((_middlewareData$flip = middlewareData.flip) == null ? void 0 : _middlewareData$flip.overflows) || [];
        if (checkMainAxis) {
          overflows.push(overflow[side]);
        }
        if (checkCrossAxis) {
          const sides2 = getAlignmentSides(placement, rects, rtl);
          overflows.push(overflow[sides2[0]], overflow[sides2[1]]);
        }
        overflowsData = [...overflowsData, {
          placement,
          overflows
        }];
        if (!overflows.every((side2) => side2 <= 0)) {
          var _middlewareData$flip2, _overflowsData$filter;
          const nextIndex = (((_middlewareData$flip2 = middlewareData.flip) == null ? void 0 : _middlewareData$flip2.index) || 0) + 1;
          const nextPlacement = placements2[nextIndex];
          if (nextPlacement) {
            const ignoreCrossAxisOverflow = checkCrossAxis === "alignment" ? initialSideAxis !== getSideAxis(nextPlacement) : false;
            if (!ignoreCrossAxisOverflow || // We leave the current main axis only if every placement on that axis
            // overflows the main axis.
            overflowsData.every((d3) => getSideAxis(d3.placement) === initialSideAxis ? d3.overflows[0] > 0 : true)) {
              return {
                data: {
                  index: nextIndex,
                  overflows: overflowsData
                },
                reset: {
                  placement: nextPlacement
                }
              };
            }
          }
          let resetPlacement = (_overflowsData$filter = overflowsData.filter((d3) => d3.overflows[0] <= 0).sort((a4, b3) => a4.overflows[1] - b3.overflows[1])[0]) == null ? void 0 : _overflowsData$filter.placement;
          if (!resetPlacement) {
            if (fallbackStrategy === "bestFit") {
              var _overflowsData$filter2;
              resetPlacement = (_overflowsData$filter2 = overflowsData.filter((d3) => {
                const currentSideAxis = getSideAxis(d3.placement);
                return !hasFallbackAxisSideDirection || currentSideAxis === initialSideAxis || // Create a bias to the `y` side axis due to horizontal
                // reading directions favoring greater width.
                currentSideAxis === "y";
              }).map((d3) => [d3.placement, d3.overflows.reduce((acc, overflow2) => acc + (overflow2 > 0 ? overflow2 : 0), 0)]).sort((a4, b3) => a4[1] - b3[1])[0]) == null ? void 0 : _overflowsData$filter2[0];
            } else if (fallbackStrategy === "initialPlacement") {
              resetPlacement = initialPlacement;
            }
          }
          if (placement !== resetPlacement) {
            return {
              reset: {
                placement: resetPlacement
              }
            };
          }
        }
        return {};
      }
    };
  };
  var originSides = /* @__PURE__ */ new Set(["left", "top"]);
  async function convertValueToCoords(state, options) {
    const {
      placement,
      platform: platform2,
      elements
    } = state;
    const rtl = await (platform2.isRTL == null ? void 0 : platform2.isRTL(elements.floating));
    const side = getSide(placement);
    const alignment = getAlignment(placement);
    const isVertical = getSideAxis(placement) === "y";
    const mainAxisMulti = originSides.has(side) ? -1 : 1;
    const crossAxisMulti = rtl && isVertical ? -1 : 1;
    const rawValue = evaluate(options, state);
    let mainAxis;
    let crossAxis = 0;
    let alignmentAxis;
    if (typeof rawValue === "number") {
      mainAxis = rawValue;
    } else {
      mainAxis = rawValue.mainAxis || 0;
      crossAxis = rawValue.crossAxis || 0;
      alignmentAxis = rawValue.alignmentAxis;
    }
    if (alignment && typeof alignmentAxis === "number") {
      crossAxis = alignment === "end" ? alignmentAxis * -1 : alignmentAxis;
    }
    return isVertical ? {
      x: crossAxis * crossAxisMulti,
      y: mainAxis * mainAxisMulti
    } : {
      x: mainAxis * mainAxisMulti,
      y: crossAxis * crossAxisMulti
    };
  }
  var offset = function(options) {
    if (options === void 0) {
      options = 0;
    }
    return {
      name: "offset",
      options,
      async fn(state) {
        var _middlewareData$offse, _middlewareData$arrow;
        const {
          x: x2,
          y: y3,
          placement,
          middlewareData
        } = state;
        const diffCoords = await convertValueToCoords(state, options);
        if (placement === ((_middlewareData$offse = middlewareData.offset) == null ? void 0 : _middlewareData$offse.placement) && (_middlewareData$arrow = middlewareData.arrow) != null && _middlewareData$arrow.alignmentOffset) {
          return {};
        }
        return {
          x: x2 + diffCoords.x,
          y: y3 + diffCoords.y,
          data: {
            ...diffCoords,
            placement
          }
        };
      }
    };
  };
  var shift = function(options) {
    if (options === void 0) {
      options = {};
    }
    return {
      name: "shift",
      options,
      async fn(state) {
        const {
          x: x2,
          y: y3,
          placement,
          platform: platform2
        } = state;
        const {
          mainAxis: checkMainAxis = true,
          crossAxis: checkCrossAxis = false,
          limiter = {
            fn: (_ref) => {
              let {
                x: x3,
                y: y4
              } = _ref;
              return {
                x: x3,
                y: y4
              };
            }
          },
          ...detectOverflowOptions
        } = evaluate(options, state);
        const overflow = await platform2.detectOverflow(state, detectOverflowOptions);
        const crossAxis = getSideAxis(placement);
        const mainAxis = getOppositeAxis(crossAxis);
        let mainAxisCoord = state[mainAxis];
        let crossAxisCoord = state[crossAxis];
        const clampCoord = (axis, coord) => clamp2(coord + overflow[axis === "y" ? "top" : "left"], coord, coord - overflow[axis === "y" ? "bottom" : "right"]);
        if (checkMainAxis) {
          mainAxisCoord = clampCoord(mainAxis, mainAxisCoord);
        }
        if (checkCrossAxis) {
          crossAxisCoord = clampCoord(crossAxis, crossAxisCoord);
        }
        const limitedCoords = limiter.fn({
          ...state,
          [mainAxis]: mainAxisCoord,
          [crossAxis]: crossAxisCoord
        });
        return {
          ...limitedCoords,
          data: {
            x: limitedCoords.x - x2,
            y: limitedCoords.y - y3,
            enabled: {
              [mainAxis]: checkMainAxis,
              [crossAxis]: checkCrossAxis
            }
          }
        };
      }
    };
  };
  var size = function(options) {
    if (options === void 0) {
      options = {};
    }
    return {
      name: "size",
      options,
      async fn(state) {
        const {
          placement,
          rects,
          platform: platform2,
          elements
        } = state;
        const {
          apply = () => {
          },
          ...detectOverflowOptions
        } = evaluate(options, state);
        const overflow = await platform2.detectOverflow(state, detectOverflowOptions);
        const side = getSide(placement);
        const alignment = getAlignment(placement);
        const isYAxis = getSideAxis(placement) === "y";
        const {
          width,
          height
        } = rects.floating;
        let heightSide;
        let widthSide;
        if (isYAxis) {
          heightSide = side;
          widthSide = alignment === (await (platform2.isRTL == null ? void 0 : platform2.isRTL(elements.floating)) ? "start" : "end") ? "left" : "right";
        } else {
          widthSide = side;
          heightSide = alignment === "end" ? "top" : "bottom";
        }
        const maximumClippingHeight = height - overflow.top - overflow.bottom;
        const maximumClippingWidth = width - overflow.left - overflow.right;
        const overflowAvailableHeight = min(height - overflow[heightSide], maximumClippingHeight);
        const overflowAvailableWidth = min(width - overflow[widthSide], maximumClippingWidth);
        const shiftData = state.middlewareData.shift;
        const noShift = !shiftData;
        let availableHeight = overflowAvailableHeight;
        let availableWidth = overflowAvailableWidth;
        if (shiftData != null && shiftData.enabled.x) {
          availableWidth = maximumClippingWidth;
        }
        if (shiftData != null && shiftData.enabled.y) {
          availableHeight = maximumClippingHeight;
        }
        if (noShift && !alignment) {
          if (isYAxis) {
            availableWidth = width - 2 * max(overflow.left, overflow.right);
          } else {
            availableHeight = height - 2 * max(overflow.top, overflow.bottom);
          }
        }
        await apply({
          ...state,
          availableWidth,
          availableHeight
        });
        const nextDimensions = await platform2.getDimensions(elements.floating);
        if (width !== nextDimensions.width || height !== nextDimensions.height) {
          return {
            reset: {
              rects: true
            }
          };
        }
        return {};
      }
    };
  };

  // node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
  function hasWindow() {
    return typeof window !== "undefined";
  }
  function getNodeName(node) {
    if (isNode(node)) {
      return (node.nodeName || "").toLowerCase();
    }
    return "#document";
  }
  function getWindow(node) {
    var _node$ownerDocument;
    return (node == null || (_node$ownerDocument = node.ownerDocument) == null ? void 0 : _node$ownerDocument.defaultView) || window;
  }
  function getDocumentElement(node) {
    var _ref;
    return (_ref = (isNode(node) ? node.ownerDocument : node.document) || window.document) == null ? void 0 : _ref.documentElement;
  }
  function isNode(value) {
    if (!hasWindow()) {
      return false;
    }
    return value instanceof Node || value instanceof getWindow(value).Node;
  }
  function isElement(value) {
    if (!hasWindow()) {
      return false;
    }
    return value instanceof Element || value instanceof getWindow(value).Element;
  }
  function isHTMLElement(value) {
    if (!hasWindow()) {
      return false;
    }
    return value instanceof HTMLElement || value instanceof getWindow(value).HTMLElement;
  }
  function isShadowRoot(value) {
    if (!hasWindow() || typeof ShadowRoot === "undefined") {
      return false;
    }
    return value instanceof ShadowRoot || value instanceof getWindow(value).ShadowRoot;
  }
  function isOverflowElement(element) {
    const {
      overflow,
      overflowX,
      overflowY,
      display
    } = getComputedStyle2(element);
    return /auto|scroll|overlay|hidden|clip/.test(overflow + overflowY + overflowX) && display !== "inline" && display !== "contents";
  }
  function isTableElement(element) {
    return /^(table|td|th)$/.test(getNodeName(element));
  }
  var topLayerSelectors = [":popover-open", ":modal"];
  function isTopLayer(element) {
    if (typeof element.matches !== "function") {
      return false;
    }
    for (let i9 = 0; i9 < topLayerSelectors.length; ) {
      try {
        if (element.matches(topLayerSelectors[i9])) {
          return true;
        }
        i9++;
      } catch (_e) {
        topLayerSelectors.splice(i9, 1);
      }
    }
    return false;
  }
  var willChangeRe = /transform|translate|scale|rotate|perspective|filter/;
  var containRe = /paint|layout|strict|content/;
  var isNotNone = (value) => !!value && value !== "none";
  var isWebKitValue;
  function isContainingBlock(elementOrCss) {
    const css = isElement(elementOrCss) ? getComputedStyle2(elementOrCss) : elementOrCss;
    return isNotNone(css.transform) || isNotNone(css.translate) || isNotNone(css.scale) || isNotNone(css.rotate) || isNotNone(css.perspective) || !isWebKit() && (isNotNone(css.backdropFilter) || isNotNone(css.filter)) || willChangeRe.test(css.willChange || "") || containRe.test(css.contain || "");
  }
  function getContainingBlock(element) {
    let currentNode = getParentNode(element);
    while (isHTMLElement(currentNode) && !isLastTraversableNode(currentNode)) {
      if (isContainingBlock(currentNode)) {
        return currentNode;
      } else if (isTopLayer(currentNode)) {
        return null;
      }
      currentNode = getParentNode(currentNode);
    }
    return null;
  }
  function isWebKit() {
    if (isWebKitValue == null) {
      isWebKitValue = typeof CSS !== "undefined" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
    }
    return isWebKitValue;
  }
  function isLastTraversableNode(node) {
    return /^(html|body|#document)$/.test(getNodeName(node));
  }
  function getComputedStyle2(element) {
    return getWindow(element).getComputedStyle(element);
  }
  function getNodeScroll(element) {
    if (isElement(element)) {
      return {
        scrollLeft: element.scrollLeft,
        scrollTop: element.scrollTop
      };
    }
    return {
      scrollLeft: element.scrollX,
      scrollTop: element.scrollY
    };
  }
  function getParentNode(node) {
    if (getNodeName(node) === "html") {
      return node;
    }
    const result = (
      // Step into the shadow DOM of the parent of a slotted node.
      node.assignedSlot || // DOM Element detected.
      node.parentNode || // ShadowRoot detected.
      isShadowRoot(node) && node.host || // Fallback.
      getDocumentElement(node)
    );
    return isShadowRoot(result) ? result.host : result;
  }
  function getNearestOverflowAncestor(node) {
    const parentNode = getParentNode(node);
    if (isLastTraversableNode(parentNode)) {
      return (node.ownerDocument || node).body || getDocumentElement(node);
    }
    if (isHTMLElement(parentNode) && isOverflowElement(parentNode)) {
      return parentNode;
    }
    return getNearestOverflowAncestor(parentNode);
  }
  function getOverflowAncestors(node, list, traverseIframes) {
    var _node$ownerDocument2;
    if (list === void 0) {
      list = [];
    }
    if (traverseIframes === void 0) {
      traverseIframes = true;
    }
    const scrollableAncestor = getNearestOverflowAncestor(node);
    const isBody = scrollableAncestor === ((_node$ownerDocument2 = node.ownerDocument) == null ? void 0 : _node$ownerDocument2.body) || scrollableAncestor === getDocumentElement(node);
    const win = getWindow(scrollableAncestor);
    if (isBody) {
      const frameElement = getFrameElement(win);
      return list.concat(
        win,
        win.visualViewport || [],
        // A template content document has neither a body nor a document element.
        scrollableAncestor && isOverflowElement(scrollableAncestor) ? scrollableAncestor : [],
        frameElement && traverseIframes ? getOverflowAncestors(frameElement) : []
      );
    } else {
      return list.concat(scrollableAncestor, getOverflowAncestors(scrollableAncestor, [], traverseIframes));
    }
  }
  function getFrameElement(win) {
    return win.parent && Object.getPrototypeOf(win.parent) ? win.frameElement : null;
  }

  // node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
  function getCssDimensions(element) {
    const css = getComputedStyle2(element);
    let width = parseFloat(css.width) || 0;
    let height = parseFloat(css.height) || 0;
    const hasOffset = isHTMLElement(element);
    const offsetWidth = hasOffset ? element.offsetWidth : width;
    const offsetHeight = hasOffset ? element.offsetHeight : height;
    const shouldFallback = round(width) !== offsetWidth || round(height) !== offsetHeight;
    if (shouldFallback) {
      width = offsetWidth;
      height = offsetHeight;
    }
    return {
      width,
      height,
      $: shouldFallback
    };
  }
  function unwrapElement(element) {
    return !isElement(element) ? element.contextElement : element;
  }
  function getScale(element) {
    const domElement = unwrapElement(element);
    if (!isHTMLElement(domElement)) {
      return createCoords(1);
    }
    const rect = domElement.getBoundingClientRect();
    const {
      width,
      height,
      $: $3
    } = getCssDimensions(domElement);
    const x2 = ($3 ? round(rect.width) : rect.width) / width;
    const y3 = ($3 ? round(rect.height) : rect.height) / height;
    return {
      x: x2 && Number.isFinite(x2) ? x2 : 1,
      y: y3 && Number.isFinite(y3) ? y3 : 1
    };
  }
  var noOffsets = /* @__PURE__ */ createCoords(0);
  function getVisualOffsets(element) {
    const win = getWindow(element);
    if (!isWebKit() || !win.visualViewport) {
      return noOffsets;
    }
    return {
      x: win.visualViewport.offsetLeft,
      y: win.visualViewport.offsetTop
    };
  }
  function shouldAddVisualOffsets(element, isFixed, floatingOffsetParent) {
    if (isFixed === void 0) {
      isFixed = false;
    }
    return !!floatingOffsetParent && isFixed && floatingOffsetParent === getWindow(element);
  }
  function getBoundingClientRect(element, includeScale, isFixedStrategy, offsetParent) {
    if (includeScale === void 0) {
      includeScale = false;
    }
    if (isFixedStrategy === void 0) {
      isFixedStrategy = false;
    }
    const clientRect = element.getBoundingClientRect();
    const domElement = unwrapElement(element);
    const scale = includeScale && (!offsetParent || isElement(offsetParent)) ? getScale(offsetParent || element) : createCoords(1);
    const visualOffsets = shouldAddVisualOffsets(domElement, isFixedStrategy, offsetParent) ? getVisualOffsets(domElement) : createCoords(0);
    let x2 = (clientRect.left + visualOffsets.x) / scale.x;
    let y3 = (clientRect.top + visualOffsets.y) / scale.y;
    let width = clientRect.width / scale.x;
    let height = clientRect.height / scale.y;
    if (domElement && offsetParent) {
      const win = getWindow(domElement);
      const offsetWin = isElement(offsetParent) ? getWindow(offsetParent) : offsetParent;
      let currentWin = win;
      let currentIFrame = getFrameElement(currentWin);
      while (currentIFrame && offsetWin !== currentWin) {
        const iframeScale = getScale(currentIFrame);
        const iframeRect = currentIFrame.getBoundingClientRect();
        const css = getComputedStyle2(currentIFrame);
        const left = iframeRect.left + (currentIFrame.clientLeft + parseFloat(css.paddingLeft)) * iframeScale.x;
        const top = iframeRect.top + (currentIFrame.clientTop + parseFloat(css.paddingTop)) * iframeScale.y;
        x2 *= iframeScale.x;
        y3 *= iframeScale.y;
        width *= iframeScale.x;
        height *= iframeScale.y;
        x2 += left;
        y3 += top;
        currentWin = getWindow(currentIFrame);
        currentIFrame = getFrameElement(currentWin);
      }
    }
    return rectToClientRect({
      width,
      height,
      x: x2,
      y: y3
    });
  }
  function getCurrentCSSZoom(element) {
    return element.currentCSSZoom || 1;
  }
  function getWindowScrollBarX(html, rect) {
    if (rect === void 0) {
      rect = html.getBoundingClientRect();
    }
    return rect.left + html.scrollLeft;
  }
  function getHTMLOffset(documentElement, scroll) {
    const htmlRect = documentElement.getBoundingClientRect();
    const x2 = htmlRect.left + scroll.scrollLeft - getWindowScrollBarX(documentElement, htmlRect);
    const y3 = htmlRect.top + scroll.scrollTop;
    return {
      x: x2,
      y: y3
    };
  }
  function convertOffsetParentRelativeRectToViewportRelativeRect(_ref) {
    let {
      elements,
      rect,
      offsetParent,
      strategy
    } = _ref;
    const isFixed = strategy === "fixed";
    const documentElement = getDocumentElement(offsetParent);
    if (offsetParent === documentElement) {
      return rect;
    }
    let scroll = {
      scrollLeft: 0,
      scrollTop: 0
    };
    let scale = createCoords(1);
    let offsetX = 0;
    let offsetY = 0;
    const isOffsetParentAnHTMLElement = isHTMLElement(offsetParent);
    if (isOffsetParentAnHTMLElement || !isFixed) {
      if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) {
        scroll = getNodeScroll(offsetParent);
      }
      if (isOffsetParentAnHTMLElement) {
        const offsetRect = getBoundingClientRect(offsetParent);
        scale = getScale(offsetParent);
        offsetX = offsetRect.x + offsetParent.clientLeft * scale.x;
        offsetY = offsetRect.y + offsetParent.clientTop * scale.y;
      }
    }
    const htmlOffset = !isOffsetParentAnHTMLElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
    if (!isElement(offsetParent) && elements) {
      scale = createCoords(getCurrentCSSZoom(elements.floating));
    }
    return {
      width: rect.width * scale.x,
      height: rect.height * scale.y,
      x: rect.x * scale.x - scroll.scrollLeft * (isOffsetParentAnHTMLElement ? scale.x : 1) + offsetX + htmlOffset.x,
      y: rect.y * scale.y - scroll.scrollTop * (isOffsetParentAnHTMLElement ? scale.y : 1) + offsetY + htmlOffset.y
    };
  }
  function getClientRects(element) {
    return element.getClientRects ? Array.from(element.getClientRects()) : [];
  }
  function getDocumentRect(html) {
    const scroll = getNodeScroll(html);
    const body = html.ownerDocument.body || html;
    const width = max(html.scrollWidth, html.clientWidth, body.scrollWidth, body.clientWidth);
    const height = max(html.scrollHeight, html.clientHeight, body.scrollHeight, body.clientHeight);
    let x2 = -scroll.scrollLeft + getWindowScrollBarX(html);
    const y3 = -scroll.scrollTop;
    if (getComputedStyle2(body).direction === "rtl") {
      x2 += max(html.clientWidth, body.clientWidth) - width;
    }
    return {
      width,
      height,
      x: x2,
      y: y3
    };
  }
  var SCROLLBAR_MAX = 25;
  function getViewportRect(element, strategy, rootBoundary) {
    if (rootBoundary === void 0) {
      rootBoundary = "viewport";
    }
    const isLayoutViewport = rootBoundary === "layoutViewport";
    const win = getWindow(element);
    const html = getDocumentElement(element);
    const visualViewport = win.visualViewport;
    let width = html.clientWidth;
    let height = html.clientHeight;
    let x2 = 0;
    let y3 = 0;
    if (visualViewport) {
      const layoutRelativeClientCoords = !isWebKit() || strategy === "fixed";
      if (isLayoutViewport) {
        if (!layoutRelativeClientCoords) {
          x2 = -visualViewport.offsetLeft;
          y3 = -visualViewport.offsetTop;
        }
      } else {
        width = visualViewport.width;
        height = visualViewport.height;
        if (layoutRelativeClientCoords) {
          x2 = visualViewport.offsetLeft;
          y3 = visualViewport.offsetTop;
        }
      }
    }
    const htmlRect = html.getBoundingClientRect();
    const windowScrollbarX = getWindowScrollBarX(html, htmlRect);
    const reservedWidth = win.document.compatMode === "BackCompat" ? width - html.clientWidth : html.clientWidth - html.offsetWidth * getCurrentCSSZoom(html);
    if (windowScrollbarX <= 0 && reservedWidth > 0 && reservedWidth / getCurrentCSSZoom(html.ownerDocument.body || html) <= SCROLLBAR_MAX) {
      const scrollbarGutter = getComputedStyle2(html).scrollbarGutter;
      if (scrollbarGutter && scrollbarGutter !== "auto") {
        width -= reservedWidth;
      }
    }
    return {
      width,
      height,
      x: x2,
      y: y3
    };
  }
  function getInnerBoundingClientRect(element, strategy) {
    const clientRect = getBoundingClientRect(element, true, strategy === "fixed");
    const top = clientRect.top + element.clientTop;
    const left = clientRect.left + element.clientLeft;
    const scale = getScale(element);
    const width = element.clientWidth * scale.x;
    const height = element.clientHeight * scale.y;
    const x2 = left * scale.x;
    const y3 = top * scale.y;
    return {
      width,
      height,
      x: x2,
      y: y3
    };
  }
  function getClientRectFromClippingAncestor(element, clippingAncestor, strategy) {
    let rect;
    if (clippingAncestor === "viewport" || clippingAncestor === "layoutViewport") {
      rect = getViewportRect(element, strategy, clippingAncestor);
    } else if (clippingAncestor === "document") {
      rect = getDocumentRect(getDocumentElement(element));
    } else if (isElement(clippingAncestor)) {
      rect = getInnerBoundingClientRect(clippingAncestor, strategy);
    } else {
      const visualOffsets = getVisualOffsets(element);
      rect = {
        x: clippingAncestor.x - visualOffsets.x,
        y: clippingAncestor.y - visualOffsets.y,
        width: clippingAncestor.width,
        height: clippingAncestor.height
      };
    }
    return rectToClientRect(rect);
  }
  function getClippingElementAncestors(element, cache) {
    const cachedResult = cache.get(element);
    if (cachedResult) {
      return cachedResult;
    }
    let result = getOverflowAncestors(element, [], false).filter((el) => isElement(el) && !isLastTraversableNode(el));
    let lastKeptComputedStyle = null;
    const elementIsFixed = getComputedStyle2(element).position === "fixed";
    let currentNode = elementIsFixed ? getParentNode(element) : element;
    while (isElement(currentNode) && !isLastTraversableNode(currentNode)) {
      const computedStyle = getComputedStyle2(currentNode);
      const currentNodeIsContaining = isContainingBlock(currentNode);
      const lastPosition = lastKeptComputedStyle ? lastKeptComputedStyle.position : elementIsFixed ? "fixed" : "";
      const shouldDropCurrentNode = !currentNodeIsContaining && (lastPosition === "fixed" || lastPosition === "absolute" && computedStyle.position === "static");
      if (shouldDropCurrentNode) {
        result = result.filter((ancestor) => ancestor !== currentNode);
      } else {
        lastKeptComputedStyle = computedStyle;
      }
      if (isTopLayer(currentNode)) {
        const externalAncestors = getOverflowAncestors(currentNode, [], false);
        result = result.filter((ancestor) => !externalAncestors.includes(ancestor));
        break;
      }
      currentNode = getParentNode(currentNode);
    }
    cache.set(element, result);
    return result;
  }
  function getClippingRect(_ref) {
    let {
      element,
      boundary,
      rootBoundary,
      strategy
    } = _ref;
    const elementClippingAncestors = boundary === "clippingAncestors" ? isTopLayer(element) ? [] : getClippingElementAncestors(element, this._c) : [].concat(boundary);
    const clippingAncestors = [...elementClippingAncestors, rootBoundary];
    const firstRect = getClientRectFromClippingAncestor(element, clippingAncestors[0], strategy);
    let top = firstRect.top;
    let right = firstRect.right;
    let bottom = firstRect.bottom;
    let left = firstRect.left;
    for (let i9 = 1; i9 < clippingAncestors.length; i9++) {
      const rect = getClientRectFromClippingAncestor(element, clippingAncestors[i9], strategy);
      top = max(rect.top, top);
      right = min(rect.right, right);
      bottom = min(rect.bottom, bottom);
      left = max(rect.left, left);
    }
    return {
      width: right - left,
      height: bottom - top,
      x: left,
      y: top
    };
  }
  function getDimensions(element) {
    const {
      width,
      height
    } = getCssDimensions(element);
    return {
      width,
      height
    };
  }
  function getRectRelativeToOffsetParent(element, offsetParent, strategy, floating) {
    const isOffsetParentAnHTMLElement = isHTMLElement(offsetParent);
    const documentElement = getDocumentElement(offsetParent);
    const isFixed = strategy === "fixed";
    const rect = getBoundingClientRect(element, true, isFixed, offsetParent);
    let scroll = {
      scrollLeft: 0,
      scrollTop: 0
    };
    let offsetX = 0;
    let offsetY = 0;
    if (isOffsetParentAnHTMLElement || !isFixed) {
      if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) {
        scroll = getNodeScroll(offsetParent);
      }
      if (isOffsetParentAnHTMLElement) {
        const offsetRect = getBoundingClientRect(offsetParent, true, isFixed, offsetParent);
        offsetX = offsetRect.x + offsetParent.clientLeft;
        offsetY = offsetRect.y + offsetParent.clientTop;
      }
    }
    if (!isOffsetParentAnHTMLElement) {
      offsetX = getWindowScrollBarX(documentElement);
    }
    const htmlOffset = !isOffsetParentAnHTMLElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
    const zoom = isElement(offsetParent) ? 1 : getCurrentCSSZoom(floating);
    return {
      x: (rect.left + scroll.scrollLeft - offsetX - htmlOffset.x) / zoom,
      y: (rect.top + scroll.scrollTop - offsetY - htmlOffset.y) / zoom,
      width: rect.width / zoom,
      height: rect.height / zoom
    };
  }
  function isStaticPositioned(element) {
    return getComputedStyle2(element).position === "static";
  }
  function getTrueOffsetParent(element, polyfill) {
    if (!isHTMLElement(element) || getComputedStyle2(element).position === "fixed") {
      return null;
    }
    if (polyfill) {
      return polyfill(element);
    }
    let rawOffsetParent = element.offsetParent;
    if (getDocumentElement(element) === rawOffsetParent) {
      rawOffsetParent = rawOffsetParent.ownerDocument.body;
    }
    return rawOffsetParent;
  }
  function getOffsetParent(element, polyfill) {
    const win = getWindow(element);
    if (isTopLayer(element)) {
      return win;
    }
    if (!isHTMLElement(element)) {
      let svgOffsetParent = getParentNode(element);
      while (svgOffsetParent && !isLastTraversableNode(svgOffsetParent)) {
        if (isElement(svgOffsetParent) && !isStaticPositioned(svgOffsetParent)) {
          return svgOffsetParent;
        }
        svgOffsetParent = getParentNode(svgOffsetParent);
      }
      return win;
    }
    let offsetParent = getTrueOffsetParent(element, polyfill);
    while (offsetParent && isTableElement(offsetParent) && isStaticPositioned(offsetParent)) {
      offsetParent = getTrueOffsetParent(offsetParent, polyfill);
    }
    if (offsetParent && isLastTraversableNode(offsetParent) && isStaticPositioned(offsetParent) && !isContainingBlock(offsetParent)) {
      return win;
    }
    return offsetParent || getContainingBlock(element) || win;
  }
  var getElementRects = async function(data) {
    const getOffsetParentFn = this.getOffsetParent || getOffsetParent;
    const getDimensionsFn = this.getDimensions;
    const floatingDimensions = await getDimensionsFn(data.floating);
    return {
      reference: getRectRelativeToOffsetParent(data.reference, await getOffsetParentFn(data.floating), data.strategy, data.floating),
      floating: {
        x: 0,
        y: 0,
        width: floatingDimensions.width,
        height: floatingDimensions.height
      }
    };
  };
  function isRTL(element) {
    return getComputedStyle2(element).direction === "rtl";
  }
  var platform = {
    convertOffsetParentRelativeRectToViewportRelativeRect,
    getDocumentElement,
    getClippingRect,
    getOffsetParent,
    getElementRects,
    getClientRects,
    getDimensions,
    getScale,
    isElement,
    isRTL
  };
  function rectsAreEqual(a4, b3) {
    return a4.x === b3.x && a4.y === b3.y && a4.width === b3.width && a4.height === b3.height;
  }
  function observeMove(element, onMove, ancestorResize) {
    let io = null;
    let timeoutId;
    const root = getDocumentElement(element);
    function cleanup() {
      var _io;
      clearTimeout(timeoutId);
      (_io = io) == null || _io.disconnect();
      io = null;
    }
    function refresh(skip, threshold) {
      if (skip === void 0) {
        skip = false;
      }
      if (threshold === void 0) {
        threshold = 1;
      }
      cleanup();
      const elementRectForRootMargin = element.getBoundingClientRect();
      const {
        left,
        top,
        width,
        height
      } = elementRectForRootMargin;
      if (!skip) {
        onMove();
      }
      if (!width || !height) {
        return;
      }
      const insetTop = floor(top);
      const insetRight = floor(root.clientWidth - (left + width));
      const insetBottom = floor(root.clientHeight - (top + height));
      const insetLeft = floor(left);
      const rootMargin = -insetTop + "px " + -insetRight + "px " + -insetBottom + "px " + -insetLeft + "px";
      const options = {
        rootMargin,
        threshold: clamp2(0, threshold, 1) || 1
      };
      let isFirstUpdate = true;
      function handleObserve(entries) {
        const ratio = entries[0].intersectionRatio;
        if (!rectsAreEqual(elementRectForRootMargin, element.getBoundingClientRect())) {
          return refresh();
        }
        if (ratio !== threshold) {
          if (!isFirstUpdate) {
            return refresh();
          }
          if (!ratio) {
            timeoutId = setTimeout(() => {
              refresh(false, 1e-7);
            }, 1e3);
          } else {
            refresh(false, ratio);
          }
        }
        isFirstUpdate = false;
      }
      try {
        io = new IntersectionObserver(handleObserve, {
          ...options,
          // Handle <iframe>s
          root: root.ownerDocument
        });
      } catch (_e) {
        io = new IntersectionObserver(handleObserve, options);
      }
      io.observe(element);
    }
    const win = getWindow(element);
    const handleResize = () => refresh(ancestorResize);
    win.addEventListener("resize", handleResize);
    refresh(true);
    return () => {
      win.removeEventListener("resize", handleResize);
      cleanup();
    };
  }
  function autoUpdate(reference, floating, update2, options) {
    if (options === void 0) {
      options = {};
    }
    const {
      ancestorScroll = true,
      ancestorResize = true,
      elementResize = typeof ResizeObserver === "function",
      layoutShift = typeof IntersectionObserver === "function",
      animationFrame = false
    } = options;
    const referenceEl = unwrapElement(reference);
    const ancestors = ancestorScroll || ancestorResize ? [...referenceEl ? getOverflowAncestors(referenceEl) : [], ...floating ? getOverflowAncestors(floating) : []] : [];
    ancestors.forEach((ancestor) => {
      ancestorScroll && ancestor.addEventListener("scroll", update2);
      ancestorResize && ancestor.addEventListener("resize", update2);
    });
    const cleanupIo = referenceEl && layoutShift ? observeMove(referenceEl, update2, ancestorResize) : null;
    let reobserveFrame = -1;
    let resizeObserver = null;
    let floatingWidth = -1;
    let floatingHeight = -1;
    let reobserveAfterReferenceResize = false;
    if (elementResize) {
      resizeObserver = new ResizeObserver((entries) => {
        let changed = false;
        let referenceResized = false;
        entries.forEach((_ref) => {
          let {
            target,
            contentRect
          } = _ref;
          if (target !== floating) {
            changed = true;
            referenceResized = true;
            return;
          }
          if (reobserveAfterReferenceResize) {
            reobserveAfterReferenceResize = false;
            changed = true;
          }
          const {
            width,
            height
          } = contentRect;
          if (width !== floatingWidth || height !== floatingHeight) {
            changed = true;
          }
          floatingWidth = width;
          floatingHeight = height;
        });
        if (!changed) {
          return;
        }
        if (resizeObserver && floating) {
          resizeObserver.unobserve(floating);
          cancelAnimationFrame(reobserveFrame);
          reobserveFrame = requestAnimationFrame(() => {
            var _resizeObserver;
            (_resizeObserver = resizeObserver) == null || _resizeObserver.observe(floating);
          });
          reobserveAfterReferenceResize = referenceResized;
        }
        update2();
      });
      if (referenceEl && !animationFrame) {
        resizeObserver.observe(referenceEl);
      }
      if (floating) {
        resizeObserver.observe(floating);
      }
    }
    let frameId;
    let prevRefRect = null;
    let animationFrameStopped = false;
    if (animationFrame) {
      frameLoop();
    }
    function frameLoop() {
      const nextRefRect = getBoundingClientRect(reference);
      if (prevRefRect && !rectsAreEqual(prevRefRect, nextRefRect)) {
        update2();
      }
      prevRefRect = nextRefRect;
      if (!animationFrameStopped) {
        frameId = requestAnimationFrame(frameLoop);
      }
    }
    update2();
    return () => {
      var _resizeObserver2;
      ancestors.forEach((ancestor) => {
        ancestorScroll && ancestor.removeEventListener("scroll", update2);
        ancestorResize && ancestor.removeEventListener("resize", update2);
      });
      cleanupIo == null || cleanupIo();
      (_resizeObserver2 = resizeObserver) == null || _resizeObserver2.disconnect();
      resizeObserver = null;
      if (animationFrame) {
        animationFrameStopped = true;
        cancelAnimationFrame(frameId);
      }
    };
  }
  var offset2 = offset;
  var shift2 = shift;
  var flip2 = flip;
  var size2 = size;
  var arrow2 = arrow;
  var computePosition2 = (reference, floating, options) => {
    const cache = /* @__PURE__ */ new Map();
    const mergedOptions = options != null ? options : {};
    const platformWithCache = {
      ...platform,
      ...mergedOptions.platform,
      _c: cache
    };
    return computePosition(reference, floating, {
      ...mergedOptions,
      platform: platformWithCache
    });
  };

  // node_modules/composed-offset-position/dist/composed-offset-position.browser.min.mjs
  function e8(t7) {
    return i8(t7);
  }
  function r7(t7) {
    return t7.assignedSlot ? t7.assignedSlot : t7.parentNode instanceof ShadowRoot ? t7.parentNode.host : t7.parentNode;
  }
  function i8(e10) {
    for (let t7 = e10; t7; t7 = r7(t7)) if (t7 instanceof Element && "none" === getComputedStyle(t7).display) return null;
    for (let n7 = r7(e10); n7; n7 = r7(n7)) {
      if (!(n7 instanceof Element)) continue;
      const e11 = getComputedStyle(n7);
      if ("contents" !== e11.display) {
        if ("static" !== e11.position || isContainingBlock(e11)) return n7;
        if ("BODY" === n7.tagName) return n7;
      }
    }
    return null;
  }

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.VPYLFBIX.js
  function isVirtualElement(e10) {
    return e10 !== null && typeof e10 === "object" && "getBoundingClientRect" in e10 && ("contextElement" in e10 ? e10 instanceof Element : true);
  }
  var SUPPORTS_POPOVER = Boolean(globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"));
  var WaPopup = class extends WebAwesomeElement {
    constructor() {
      super(...arguments);
      this.localize = new LocalizeController2(this);
      this.SUPPORTS_POPOVER = false;
      this.active = false;
      this.placement = "top";
      this.boundary = "viewport";
      this.distance = 0;
      this.skidding = 0;
      this.arrow = false;
      this.arrowPlacement = "anchor";
      this.arrowPadding = 10;
      this.flip = false;
      this.flipFallbackPlacements = "";
      this.flipFallbackStrategy = "best-fit";
      this.flipPadding = 0;
      this.shift = false;
      this.shiftPadding = 0;
      this.autoSizePadding = 0;
      this.hoverBridge = false;
      this.updateHoverBridge = () => {
        if (this.hoverBridge && this.anchorEl && this.popup) {
          const anchorRect = this.anchorEl.getBoundingClientRect();
          const popupRect = this.popup.getBoundingClientRect();
          const isVertical = this.placement.includes("top") || this.placement.includes("bottom");
          let topLeftX = 0;
          let topLeftY = 0;
          let topRightX = 0;
          let topRightY = 0;
          let bottomLeftX = 0;
          let bottomLeftY = 0;
          let bottomRightX = 0;
          let bottomRightY = 0;
          if (isVertical) {
            if (anchorRect.top < popupRect.top) {
              topLeftX = anchorRect.left;
              topLeftY = anchorRect.bottom;
              topRightX = anchorRect.right;
              topRightY = anchorRect.bottom;
              bottomLeftX = popupRect.left;
              bottomLeftY = popupRect.top;
              bottomRightX = popupRect.right;
              bottomRightY = popupRect.top;
            } else {
              topLeftX = popupRect.left;
              topLeftY = popupRect.bottom;
              topRightX = popupRect.right;
              topRightY = popupRect.bottom;
              bottomLeftX = anchorRect.left;
              bottomLeftY = anchorRect.top;
              bottomRightX = anchorRect.right;
              bottomRightY = anchorRect.top;
            }
          } else {
            if (anchorRect.left < popupRect.left) {
              topLeftX = anchorRect.right;
              topLeftY = anchorRect.top;
              topRightX = popupRect.left;
              topRightY = popupRect.top;
              bottomLeftX = anchorRect.right;
              bottomLeftY = anchorRect.bottom;
              bottomRightX = popupRect.left;
              bottomRightY = popupRect.bottom;
            } else {
              topLeftX = popupRect.right;
              topLeftY = popupRect.top;
              topRightX = anchorRect.left;
              topRightY = anchorRect.top;
              bottomLeftX = popupRect.right;
              bottomLeftY = popupRect.bottom;
              bottomRightX = anchorRect.left;
              bottomRightY = anchorRect.bottom;
            }
          }
          this.style.setProperty("--hover-bridge-top-left-x", `${topLeftX}px`);
          this.style.setProperty("--hover-bridge-top-left-y", `${topLeftY}px`);
          this.style.setProperty("--hover-bridge-top-right-x", `${topRightX}px`);
          this.style.setProperty("--hover-bridge-top-right-y", `${topRightY}px`);
          this.style.setProperty("--hover-bridge-bottom-left-x", `${bottomLeftX}px`);
          this.style.setProperty("--hover-bridge-bottom-left-y", `${bottomLeftY}px`);
          this.style.setProperty("--hover-bridge-bottom-right-x", `${bottomRightX}px`);
          this.style.setProperty("--hover-bridge-bottom-right-y", `${bottomRightY}px`);
        }
      };
    }
    async connectedCallback() {
      super.connectedCallback();
      await this.updateComplete;
      this.SUPPORTS_POPOVER = SUPPORTS_POPOVER;
      this.start();
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      this.stop();
    }
    async updated(changedProperties) {
      super.updated(changedProperties);
      if (changedProperties.has("active")) {
        if (this.active) {
          this.start();
        } else {
          this.stop();
        }
      }
      if (changedProperties.has("anchor")) {
        this.handleAnchorChange();
      }
      if (this.active) {
        await this.updateComplete;
        this.reposition();
      }
    }
    async handleAnchorChange() {
      await this.stop();
      if (this.anchor && typeof this.anchor === "string") {
        const root = this.getRootNode();
        this.anchorEl = root.getElementById(this.anchor);
      } else if (this.anchor instanceof Element || isVirtualElement(this.anchor)) {
        this.anchorEl = this.anchor;
      } else {
        this.anchorEl = this.querySelector('[slot="anchor"]');
      }
      if (this.anchorEl instanceof HTMLSlotElement) {
        this.anchorEl = this.anchorEl.assignedElements({ flatten: true })[0];
      }
      if (this.anchorEl) {
        this.start();
      }
    }
    start() {
      if (!this.anchorEl || !this.active || !this.isConnected) {
        return;
      }
      this.cleanup?.();
      this.cleanup = void 0;
      this.popup?.showPopover?.();
      const cleanup = autoUpdate(this.anchorEl, this.popup, () => {
        this.reposition();
      });
      if (!this.active || !this.isConnected) {
        cleanup();
        return;
      }
      this.cleanup = cleanup;
    }
    async stop() {
      return new Promise((resolve) => {
        this.popup?.hidePopover?.();
        if (this.cleanup) {
          this.cleanup();
          this.cleanup = void 0;
          this.removeAttribute("data-current-placement");
          this.style.removeProperty("--auto-size-available-width");
          this.style.removeProperty("--auto-size-available-height");
          requestAnimationFrame(() => resolve());
        } else {
          resolve();
        }
      });
    }
    /** Forces the popup to recalculate and reposition itself. */
    reposition() {
      if (!this.active || !this.anchorEl || !this.popup) {
        return;
      }
      const middleware = [
        // The offset middleware goes first
        offset2({ mainAxis: this.distance, crossAxis: this.skidding })
      ];
      if (this.sync) {
        middleware.push(
          size2({
            apply: ({ rects }) => {
              const syncWidth = this.sync === "width" || this.sync === "both";
              const syncHeight = this.sync === "height" || this.sync === "both";
              this.popup.style.width = syncWidth ? `${rects.reference.width}px` : "";
              this.popup.style.height = syncHeight ? `${rects.reference.height}px` : "";
            }
          })
        );
      } else {
        this.popup.style.width = "";
        this.popup.style.height = "";
      }
      let defaultBoundary;
      if (this.SUPPORTS_POPOVER && !isVirtualElement(this.anchor) && this.boundary === "scroll") {
        defaultBoundary = getOverflowAncestors(this.anchorEl).filter((el) => el instanceof Element);
      }
      if (this.flip) {
        middleware.push(
          flip2({
            boundary: this.flipBoundary || defaultBoundary,
            // @ts-expect-error - We're converting a string attribute to an array here
            fallbackPlacements: this.flipFallbackPlacements,
            fallbackStrategy: this.flipFallbackStrategy === "best-fit" ? "bestFit" : "initialPlacement",
            padding: this.flipPadding
          })
        );
      }
      if (this.shift) {
        middleware.push(
          shift2({
            boundary: this.shiftBoundary || defaultBoundary,
            padding: this.shiftPadding
          })
        );
      }
      if (this.autoSize) {
        middleware.push(
          size2({
            boundary: this.autoSizeBoundary || defaultBoundary,
            padding: this.autoSizePadding,
            apply: ({ availableWidth, availableHeight }) => {
              if (this.autoSize === "vertical" || this.autoSize === "both") {
                this.style.setProperty("--auto-size-available-height", `${availableHeight}px`);
              } else {
                this.style.removeProperty("--auto-size-available-height");
              }
              if (this.autoSize === "horizontal" || this.autoSize === "both") {
                this.style.setProperty("--auto-size-available-width", `${availableWidth}px`);
              } else {
                this.style.removeProperty("--auto-size-available-width");
              }
            }
          })
        );
      } else {
        this.style.removeProperty("--auto-size-available-width");
        this.style.removeProperty("--auto-size-available-height");
      }
      if (this.arrow) {
        middleware.push(
          arrow2({
            element: this.arrowEl,
            padding: this.arrowPadding
          })
        );
      }
      const getOffsetParent2 = this.SUPPORTS_POPOVER ? (element) => platform.getOffsetParent(element, e8) : platform.getOffsetParent;
      computePosition2(this.anchorEl, this.popup, {
        placement: this.placement,
        middleware,
        strategy: this.SUPPORTS_POPOVER ? "absolute" : "fixed",
        platform: {
          ...platform,
          getOffsetParent: getOffsetParent2
        }
      }).then(({ x: x2, y: y3, middlewareData, placement }) => {
        const isRtl = this.localize.dir() === "rtl";
        const staticSide = { top: "bottom", right: "left", bottom: "top", left: "right" }[placement.split("-")[0]];
        this.setAttribute("data-current-placement", placement);
        Object.assign(this.popup.style, {
          left: `${x2}px`,
          top: `${y3}px`
        });
        if (this.arrow) {
          const arrowX = middlewareData.arrow.x;
          const arrowY = middlewareData.arrow.y;
          let top = "";
          let right = "";
          let bottom = "";
          let left = "";
          if (this.arrowPlacement === "start") {
            const value = typeof arrowX === "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "";
            top = typeof arrowY === "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "";
            right = isRtl ? value : "";
            left = isRtl ? "" : value;
          } else if (this.arrowPlacement === "end") {
            const value = typeof arrowX === "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "";
            right = isRtl ? "" : value;
            left = isRtl ? value : "";
            bottom = typeof arrowY === "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "";
          } else if (this.arrowPlacement === "center") {
            left = typeof arrowX === "number" ? `calc(50% - var(--arrow-size-diagonal))` : "";
            top = typeof arrowY === "number" ? `calc(50% - var(--arrow-size-diagonal))` : "";
          } else {
            left = typeof arrowX === "number" ? `${arrowX}px` : "";
            top = typeof arrowY === "number" ? `${arrowY}px` : "";
          }
          Object.assign(this.arrowEl.style, {
            top,
            right,
            bottom,
            left,
            [staticSide]: "calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"
          });
        }
      });
      requestAnimationFrame(() => this.updateHoverBridge());
      this.dispatchEvent(new WaRepositionEvent());
    }
    render() {
      return b2`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${e7({
        "popup-hover-bridge": true,
        "popup-hover-bridge-visible": this.hoverBridge && this.active
      })}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${e7({
        popup: true,
        "popup-active": this.active,
        "popup-fixed": !this.SUPPORTS_POPOVER,
        "popup-has-arrow": this.arrow
      })}
      >
        <slot></slot>
        ${this.arrow ? b2`<div part="arrow" class="arrow" role="presentation"></div>` : ""}
      </div>
    `;
    }
  };
  WaPopup.css = popup_styles_default;
  __decorateClass([
    e5(".popup")
  ], WaPopup.prototype, "popup", 2);
  __decorateClass([
    e5(".arrow")
  ], WaPopup.prototype, "arrowEl", 2);
  __decorateClass([
    n4({ attribute: false, type: Boolean })
  ], WaPopup.prototype, "SUPPORTS_POPOVER", 2);
  __decorateClass([
    n4()
  ], WaPopup.prototype, "anchor", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaPopup.prototype, "active", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaPopup.prototype, "placement", 2);
  __decorateClass([
    n4()
  ], WaPopup.prototype, "boundary", 2);
  __decorateClass([
    n4({ type: Number })
  ], WaPopup.prototype, "distance", 2);
  __decorateClass([
    n4({ type: Number })
  ], WaPopup.prototype, "skidding", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaPopup.prototype, "arrow", 2);
  __decorateClass([
    n4({ attribute: "arrow-placement" })
  ], WaPopup.prototype, "arrowPlacement", 2);
  __decorateClass([
    n4({ attribute: "arrow-padding", type: Number })
  ], WaPopup.prototype, "arrowPadding", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaPopup.prototype, "flip", 2);
  __decorateClass([
    n4({
      attribute: "flip-fallback-placements",
      converter: {
        fromAttribute: (value) => {
          return value.split(" ").map((p4) => p4.trim()).filter((p4) => p4 !== "");
        },
        toAttribute: (value) => {
          return value.join(" ");
        }
      }
    })
  ], WaPopup.prototype, "flipFallbackPlacements", 2);
  __decorateClass([
    n4({ attribute: "flip-fallback-strategy" })
  ], WaPopup.prototype, "flipFallbackStrategy", 2);
  __decorateClass([
    n4({ type: Object })
  ], WaPopup.prototype, "flipBoundary", 2);
  __decorateClass([
    n4({ attribute: "flip-padding", type: Number })
  ], WaPopup.prototype, "flipPadding", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaPopup.prototype, "shift", 2);
  __decorateClass([
    n4({ type: Object })
  ], WaPopup.prototype, "shiftBoundary", 2);
  __decorateClass([
    n4({ attribute: "shift-padding", type: Number })
  ], WaPopup.prototype, "shiftPadding", 2);
  __decorateClass([
    n4({ attribute: "auto-size" })
  ], WaPopup.prototype, "autoSize", 2);
  __decorateClass([
    n4()
  ], WaPopup.prototype, "sync", 2);
  __decorateClass([
    n4({ type: Object })
  ], WaPopup.prototype, "autoSizeBoundary", 2);
  __decorateClass([
    n4({ attribute: "auto-size-padding", type: Number })
  ], WaPopup.prototype, "autoSizePadding", 2);
  __decorateClass([
    n4({ attribute: "hover-bridge", type: Boolean })
  ], WaPopup.prototype, "hoverBridge", 2);
  WaPopup = __decorateClass([
    t3("wa-popup")
  ], WaPopup);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.LPUW7RMN.js
  var button_group_styles_default = i`
  :host {
    display: inline-flex;
  }

  .button-group {
    display: flex;
    position: relative;
    isolation: isolate;
    flex-wrap: wrap;

    @media (hover: hover) {
      & ::slotted(:hover) {
        z-index: 1;
      }
    }

    /* Focus and checked are always on top */
    & ::slotted(:focus),
    & ::slotted([aria-checked='true']),
    & ::slotted([checked]) {
      z-index: 2 !important;
    }

    :host([orientation='horizontal']) & {
      flex-direction: row;
    }

    :host([orientation='vertical']) & {
      flex-direction: column;
    }
  }

  /* Set custom properties to be inherited by slotted buttons */
  :host([orientation='horizontal']) {
    --_button-horizontal-indent: var(--wa-form-control-border-width);
    --_button-horizontal-indent-outlined: calc(var(--wa-form-control-border-width) * -1);

    ::slotted(:first-child) {
      --_button-horizontal-indent: 0;
      --_button-horizontal-indent-outlined: 0;
    }
  }

  :host([orientation='vertical']) {
    --_button-vertical-indent: var(--wa-form-control-border-width);
    --_button-vertical-indent-outlined: calc(var(--wa-form-control-border-width) * -1);

    ::slotted(:first-child) {
      --_button-vertical-indent: 0;
      --_button-vertical-indent-outlined: 0;
    }
  }

  /* All buttons that are not in front or at the end get their border radius removed */
  ::slotted(:not(:first-child):not(:last-child)) {
    --_button-start-start-radius: 0;
    --_button-start-end-radius: 0;
    --_button-end-start-radius: 0;
    --_button-end-end-radius: 0;
  }

  /* Remove leading and trailing buttons border radius individually */
  :host([orientation='horizontal']) {
    ::slotted(:first-child:not(:last-child)) {
      --_button-start-end-radius: 0;
      --_button-end-end-radius: 0;
    }

    ::slotted(:last-child:not(:first-child)) {
      --_button-start-start-radius: 0;
      --_button-end-start-radius: 0;
    }
  }

  :host([orientation='vertical']) {
    ::slotted(:first-child:not(:last-child)) {
      --_button-end-start-radius: 0;
      --_button-end-end-radius: 0;
    }

    ::slotted(:last-child:not(:first-child)) {
      --_button-start-start-radius: 0;
      --_button-start-end-radius: 0;
    }
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.7MDK5UKJ.js
  var WaButtonGroup = class extends WebAwesomeElement {
    constructor() {
      super(...arguments);
      this.disableRole = false;
      this.hasOutlined = false;
      this.label = "";
      this.orientation = "horizontal";
    }
    handleLabelChange() {
      if (this.internals) {
        this.internals.role = this.disableRole ? "presentation" : "group";
        this.internals.ariaLabel = this.disableRole ? null : this.label || null;
      }
    }
    handleFocus(event) {
      const button = findButton(event.target);
      button?.classList.add("button-focus");
    }
    handleBlur(event) {
      const button = findButton(event.target);
      button?.classList.remove("button-focus");
    }
    handleMouseOver(event) {
      const button = findButton(event.target);
      button?.classList.add("button-hover");
    }
    handleMouseOut(event) {
      const button = findButton(event.target);
      button?.classList.remove("button-hover");
    }
    render() {
      return b2`
      <div
        part="base button-group"
        class="button-group"
        @focusout=${this.handleBlur}
        @focusin=${this.handleFocus}
        @mouseover=${this.handleMouseOver}
        @mouseout=${this.handleMouseOut}
      >
        <slot></slot>
      </div>
    `;
    }
  };
  WaButtonGroup.css = [button_group_styles_default];
  __decorateClass([
    e5("slot")
  ], WaButtonGroup.prototype, "defaultSlot", 2);
  __decorateClass([
    r5()
  ], WaButtonGroup.prototype, "disableRole", 2);
  __decorateClass([
    r5()
  ], WaButtonGroup.prototype, "hasOutlined", 2);
  __decorateClass([
    n4()
  ], WaButtonGroup.prototype, "label", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaButtonGroup.prototype, "orientation", 2);
  __decorateClass([
    watch(["label", "disableRole"])
  ], WaButtonGroup.prototype, "handleLabelChange", 1);
  WaButtonGroup = __decorateClass([
    t3("wa-button-group")
  ], WaButtonGroup);
  function findButton(el) {
    const selector = "wa-button, wa-radio-button";
    return el.closest(selector) ?? el.querySelector(selector);
  }

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.WKHSZB7X.js
  var slider_styles_default = i`
  :host {
    --track-size: 0.5em;
    --thumb-width: 1.4em;
    --thumb-height: 1.4em;
    --marker-width: 0.1875em;
    --marker-height: 0.1875em;
  }

  :host([orientation='vertical']) {
    width: auto;
  }

  #label:has(~ .vertical) {
    display: block;
    order: 2;
    max-width: none;
    text-align: center;
  }

  #description:has(~ .vertical) {
    order: 3;
    text-align: center;
  }

  /* Add extra space between slider and label, when present */
  #label.has-label ~ #slider {
    &.horizontal {
      margin-block-start: 0.5em;
    }
    &.vertical {
      margin-block-end: 0.5em;
    }
  }

  #slider {
    touch-action: none;

    &:focus {
      outline: none;
    }

    &:focus-visible:not(.disabled) #thumb,
    &:focus-visible:not(.disabled) #thumb-min,
    &:focus-visible:not(.disabled) #thumb-max {
      outline: var(--wa-focus-ring);
      /* intentionally no offset due to border */
    }
  }

  #track {
    position: relative;
    border-radius: 9999px;
    background: var(--wa-color-neutral-fill-normal);
    isolation: isolate;
  }

  /* Orientation */
  .horizontal #track {
    height: var(--track-size);
  }

  .vertical #track {
    order: 1;
    width: var(--track-size);
    height: 200px;
  }

  /* Disabled */
  .disabled #track {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* Indicator */
  #indicator {
    position: absolute;
    border-radius: inherit;
    background-color: var(--wa-form-control-activated-color);

    &:dir(ltr) {
      right: calc(100% - max(var(--start), var(--end)));
      left: min(var(--start), var(--end));
    }

    &:dir(rtl) {
      right: min(var(--start), var(--end));
      left: calc(100% - max(var(--start), var(--end)));
    }
  }

  .horizontal #indicator {
    top: 0;
    height: 100%;
  }

  .vertical #indicator {
    top: calc(100% - var(--end));
    bottom: var(--start);
    left: 0;
    width: 100%;
  }

  /* Thumbs */
  #thumb,
  #thumb-min,
  #thumb-max {
    z-index: 3;
    position: absolute;
    width: var(--thumb-width);
    height: var(--thumb-height);
    border: solid 0.125em var(--wa-color-surface-default);
    border-radius: 50%;
    background-color: var(--wa-form-control-activated-color);
    cursor: pointer;
  }

  .disabled #thumb,
  .disabled #thumb-min,
  .disabled #thumb-max {
    cursor: inherit;
  }

  .horizontal #thumb,
  .horizontal #thumb-min,
  .horizontal #thumb-max {
    top: calc(50% - var(--thumb-height) / 2);

    &:dir(ltr) {
      right: auto;
      left: calc(var(--position) - var(--thumb-width) / 2);
    }

    &:dir(rtl) {
      right: calc(var(--position) - var(--thumb-width) / 2);
      left: auto;
    }
  }

  .vertical #thumb,
  .vertical #thumb-min,
  .vertical #thumb-max {
    bottom: calc(var(--position) - var(--thumb-height) / 2);
    left: calc(50% - var(--thumb-width) / 2);
  }

  /* Range-specific thumb styles */
  :host([range]) {
    #thumb-min:focus-visible,
    #thumb-max:focus-visible {
      z-index: 4; /* Ensure focused thumb appears on top */
      outline: var(--wa-focus-ring);
      /* intentionally no offset due to border */
    }
  }

  /* Markers */
  #markers {
    pointer-events: none;
  }

  .marker {
    z-index: 2;
    position: absolute;
    width: var(--marker-width);
    height: var(--marker-height);
    border-radius: 50%;
    background-color: var(--wa-color-surface-default);
  }

  .marker:first-of-type,
  .marker:last-of-type {
    display: none;
  }

  .horizontal .marker {
    top: calc(50% - var(--marker-height) / 2);
    left: calc(var(--position) - var(--marker-width) / 2);
  }

  .vertical .marker {
    top: calc(var(--position) - var(--marker-height) / 2);
    left: calc(50% - var(--marker-width) / 2);
  }

  /* Marker labels */
  #references {
    position: relative;

    slot {
      display: flex;
      justify-content: space-between;
      height: 100%;
    }

    ::slotted(*) {
      color: var(--wa-color-text-quiet);
      font-size: 0.875em;
      line-height: 1;
    }
  }

  .horizontal {
    #references {
      margin-block-start: 0.5em;
    }
  }

  .vertical {
    display: flex;
    margin-inline: auto;

    #track {
      order: 1;
    }

    #references {
      order: 2;
      width: min-content;
      margin-inline-start: 0.75em;

      slot {
        flex-direction: column;
      }
    }
  }

  .vertical #references slot {
    flex-direction: column;
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.4LIBWWJL.js
  function* activeElements(activeElement = document.activeElement) {
    if (activeElement === null || activeElement === void 0) return;
    yield activeElement;
    if ("shadowRoot" in activeElement && activeElement.shadowRoot && activeElement.shadowRoot.mode !== "closed") {
      yield* activeElements(activeElement.shadowRoot.activeElement);
    }
  }

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.JYURNV6K.js
  function isStepMismatch(value, min2, step) {
    const steps = (value - min2) / step;
    return Math.abs(steps - Math.round(steps)) > 1e-9;
  }
  var SliderValidator = () => {
    return {
      observedAttributes: ["min", "max", "step"],
      checkValidity(element) {
        const validity = {
          message: "",
          isValid: true,
          invalidKeys: []
        };
        const createNativeRange = (value, min2, max2, step) => {
          if (typeof document === "undefined") {
            return "";
          }
          const input = document.createElement("input");
          input.type = "range";
          input.min = String(min2);
          input.max = String(max2);
          input.step = String(step);
          input.value = String(value);
          input.checkValidity();
          return input.validationMessage;
        };
        if (element.isRange) {
          const minValue = element.minValue;
          const maxValue = element.maxValue;
          if (minValue < element.min) {
            validity.isValid = false;
            validity.invalidKeys.push("rangeUnderflow");
            validity.message = createNativeRange(minValue, element.min, element.max, element.step) || `Value must be greater than or equal to ${element.min}.`;
            return validity;
          }
          if (maxValue > element.max) {
            validity.isValid = false;
            validity.invalidKeys.push("rangeOverflow");
            validity.message = createNativeRange(maxValue, element.min, element.max, element.step) || `Value must be less than or equal to ${element.max}.`;
            return validity;
          }
          if (element.step && element.step !== 1) {
            const minStepMismatch = isStepMismatch(minValue, element.min, element.step);
            const maxStepMismatch = isStepMismatch(maxValue, element.min, element.step);
            if (minStepMismatch || maxStepMismatch) {
              validity.isValid = false;
              validity.invalidKeys.push("stepMismatch");
              const testValue = minStepMismatch ? minValue : maxValue;
              validity.message = createNativeRange(testValue, element.min, element.max, element.step) || `Value must be a multiple of ${element.step}.`;
              return validity;
            }
          }
        } else {
          const value = element.value;
          if (value < element.min) {
            validity.isValid = false;
            validity.invalidKeys.push("rangeUnderflow");
            validity.message = createNativeRange(value, element.min, element.max, element.step) || `Value must be greater than or equal to ${element.min}.`;
            return validity;
          }
          if (value > element.max) {
            validity.isValid = false;
            validity.invalidKeys.push("rangeOverflow");
            validity.message = createNativeRange(value, element.min, element.max, element.step) || `Value must be less than or equal to ${element.max}.`;
            return validity;
          }
          if (element.step && element.step !== 1 && isStepMismatch(value, element.min, element.step)) {
            validity.isValid = false;
            validity.invalidKeys.push("stepMismatch");
            validity.message = createNativeRange(value, element.min, element.max, element.step) || `Value must be a multiple of ${element.step}.`;
            return validity;
          }
        }
        return validity;
      }
    };
  };
  var WaSlider = class extends WebAwesomeFormAssociatedElement {
    constructor() {
      super(...arguments);
      this.draggableThumbMin = null;
      this.draggableThumbMax = null;
      this.hasSlotController = new HasSlotController(this, "hint", "label");
      this.localize = new LocalizeController2(this);
      this.activeThumb = null;
      this.lastTrackPosition = null;
      this.label = "";
      this.hint = "";
      this.minValue = 0;
      this.maxValue = 50;
      this.defaultValue = this.getAttribute("value") == null ? this.minValue : Number(this.getAttribute("value"));
      this._value = null;
      this.range = false;
      this.disabled = false;
      this.readonly = false;
      this.orientation = "horizontal";
      this.size = "m";
      this.min = 0;
      this.max = 100;
      this.step = 1;
      this.tooltipDistance = 8;
      this.tooltipPlacement = "top";
      this.withMarkers = false;
      this.withTooltip = false;
      this.withLabel = false;
      this.withHint = false;
    }
    static get validators() {
      return o5 ? [] : [...super.validators, SliderValidator()];
    }
    // Track last position for direction detection
    get focusableAnchor() {
      return this.isRange ? this.thumbMin || this.slider : this.slider;
    }
    /** @internal Override validation target to point to the focusable element */
    get validationTarget() {
      return this.focusableAnchor;
    }
    /** The current value of the slider, submitted as a name/value pair with form data. */
    get value() {
      if (this.valueHasChanged) {
        const val2 = this._value ?? this.minValue ?? 0;
        return clamp(val2, this.min, this.maxOnStep);
      }
      const val = this._value ?? this.defaultValue;
      return clamp(val, this.min, this.maxOnStep);
    }
    set value(val) {
      val = Number(val) ?? this.minValue;
      if (this._value === val) {
        return;
      }
      this.valueHasChanged = true;
      this._value = val;
    }
    /** Get if this is a range slider */
    get isRange() {
      return this.range;
    }
    handleSizeChange() {
      warnDeprecatedSize(this.localName, this.size);
    }
    firstUpdated(changedProperties) {
      super.firstUpdated(changedProperties);
      if (this.isRange) {
        this.draggableThumbMin = new DraggableElement(this.thumbMin, {
          start: () => {
            this.activeThumb = "min";
            this.trackBoundingClientRect = this.track.getBoundingClientRect();
            this.valueWhenDraggingStarted = this.minValue;
            this.customStates.set("dragging", true);
            this.showRangeTooltips();
          },
          move: (x2, y3) => {
            this.setThumbValueFromCoordinates(x2, y3, "min");
          },
          stop: () => {
            if (this.minValue !== this.valueWhenDraggingStarted) {
              this.updateComplete.then(() => {
                this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
              });
              this.hasInteracted = true;
            }
            this.hideRangeTooltips();
            this.customStates.set("dragging", false);
            this.valueWhenDraggingStarted = void 0;
            this.activeThumb = null;
          }
        });
        this.draggableThumbMax = new DraggableElement(this.thumbMax, {
          start: () => {
            this.activeThumb = "max";
            this.trackBoundingClientRect = this.track.getBoundingClientRect();
            this.valueWhenDraggingStarted = this.maxValue;
            this.customStates.set("dragging", true);
            this.showRangeTooltips();
          },
          move: (x2, y3) => {
            this.setThumbValueFromCoordinates(x2, y3, "max");
          },
          stop: () => {
            if (this.maxValue !== this.valueWhenDraggingStarted) {
              this.updateComplete.then(() => {
                this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
              });
              this.hasInteracted = true;
            }
            this.hideRangeTooltips();
            this.customStates.set("dragging", false);
            this.valueWhenDraggingStarted = void 0;
            this.activeThumb = null;
          }
        });
        this.draggableTrack = new DraggableElement(this.track, {
          start: (x2, y3) => {
            this.trackBoundingClientRect = this.track.getBoundingClientRect();
            if (this.activeThumb) {
              this.valueWhenDraggingStarted = this.activeThumb === "min" ? this.minValue : this.maxValue;
            } else {
              const value = this.getValueFromCoordinates(x2, y3);
              const minDistance = Math.abs(value - this.minValue);
              const maxDistance = Math.abs(value - this.maxValue);
              if (minDistance === maxDistance) {
                if (value > this.maxValue) {
                  this.activeThumb = "max";
                } else if (value < this.minValue) {
                  this.activeThumb = "min";
                } else {
                  const isRtl = this.localize.dir() === "rtl";
                  const isVertical = this.orientation === "vertical";
                  const position = isVertical ? y3 : x2;
                  const previousPosition = this.lastTrackPosition || position;
                  this.lastTrackPosition = position;
                  const movingForward = position > previousPosition !== isRtl && !isVertical || position < previousPosition && isVertical;
                  this.activeThumb = movingForward ? "max" : "min";
                }
              } else {
                this.activeThumb = minDistance <= maxDistance ? "min" : "max";
              }
              this.valueWhenDraggingStarted = this.activeThumb === "min" ? this.minValue : this.maxValue;
            }
            this.customStates.set("dragging", true);
            this.setThumbValueFromCoordinates(x2, y3, this.activeThumb);
            this.showRangeTooltips();
          },
          move: (x2, y3) => {
            if (this.activeThumb) {
              this.setThumbValueFromCoordinates(x2, y3, this.activeThumb);
            }
          },
          stop: () => {
            if (this.activeThumb) {
              const currentValue = this.activeThumb === "min" ? this.minValue : this.maxValue;
              if (currentValue !== this.valueWhenDraggingStarted) {
                this.updateComplete.then(() => {
                  this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
                });
                this.hasInteracted = true;
              }
            }
            this.hideRangeTooltips();
            this.customStates.set("dragging", false);
            this.valueWhenDraggingStarted = void 0;
            this.activeThumb = null;
          }
        });
      } else {
        this.draggableTrack = new DraggableElement(this.slider, {
          start: (x2, y3) => {
            this.trackBoundingClientRect = this.track.getBoundingClientRect();
            this.valueWhenDraggingStarted = this.value;
            this.customStates.set("dragging", true);
            this.setValueFromCoordinates(x2, y3);
            this.showTooltip();
          },
          move: (x2, y3) => {
            this.setValueFromCoordinates(x2, y3);
          },
          stop: () => {
            if (this.value !== this.valueWhenDraggingStarted) {
              this.updateComplete.then(() => {
                this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
              });
              this.hasInteracted = true;
            }
            this.hideTooltip();
            this.customStates.set("dragging", false);
            this.valueWhenDraggingStarted = void 0;
          }
        });
      }
    }
    willUpdate(changedProperties) {
      if (this.isRange) {
        if (changedProperties.has("minValue") || changedProperties.has("maxValue") || changedProperties.has("min") || changedProperties.has("max") || changedProperties.has("step")) {
          const max2 = this.maxOnStep;
          this.minValue = clamp(this.minValue, this.min, Math.min(this.maxValue, max2));
          this.maxValue = clamp(this.maxValue, this.minValue, max2);
        }
      } else if (changedProperties.has("min") || changedProperties.has("max") || changedProperties.has("step") || changedProperties.has("valueHasChanged")) {
        this.updateFormValue(this.value);
      }
      super.willUpdate(changedProperties);
    }
    updated(changedProperties) {
      if (this.isRange) {
        if (changedProperties.has("minValue") || changedProperties.has("maxValue")) {
          this.updateFormValue();
        }
      }
      if (changedProperties.has("disabled") || changedProperties.has("readonly")) {
        const enabled = !(this.disabled || this.readonly);
        if (this.isRange) {
          if (this.draggableThumbMin) this.draggableThumbMin.toggle(enabled);
          if (this.draggableThumbMax) this.draggableThumbMax.toggle(enabled);
        }
        if (this.draggableTrack) {
          this.draggableTrack.toggle(enabled);
        }
      }
      super.updated(changedProperties);
    }
    /** @internal Called when a containing fieldset is disabled. */
    formDisabledCallback(isDisabled) {
      this.disabled = isDisabled;
    }
    /** @internal Called when the form is reset. */
    formResetCallback() {
      if (this.isRange) {
        this.minValue = parseFloat(this.getAttribute("min-value") ?? String(this.min));
        this.maxValue = parseFloat(this.getAttribute("max-value") ?? String(this.max));
      } else {
        this._value = null;
        this.defaultValue = this.defaultValue ?? parseFloat(this.getAttribute("value") ?? String(this.min));
      }
      this.valueHasChanged = false;
      this.hasInteracted = false;
      super.formResetCallback();
    }
    /** Clamps a number to min/max while ensuring it's a valid step interval. */
    clampAndRoundToStep(value) {
      const step = Number(this.step);
      const min2 = Number(this.min);
      value = Math.round((value - min2) / step) * step + min2;
      return this.roundToStepPrecision(clamp(value, min2, this.maxOnStep));
    }
    /** Trims floating-point error to the decimals of min and step, since values are min + n * step. */
    roundToStepPrecision(value) {
      const decimals = (n7) => (String(n7).split(".")[1] || "").replace(/0+$/g, "").length;
      return parseFloat(value.toFixed(Math.max(decimals(Number(this.step)), decimals(Number(this.min)))));
    }
    /** The highest value on the step grid that doesn't exceed `max`, like a native range input. */
    get maxOnStep() {
      const step = Number(this.step);
      const min2 = Number(this.min);
      const max2 = Number(this.max);
      if (!(step > 0) || !(max2 > min2)) return max2;
      const steps = Math.floor((max2 - min2) / step + 1e-9);
      return Math.min(max2, this.roundToStepPrecision(min2 + steps * step));
    }
    /** Given a value, returns its percentage within a range of min/max. */
    getPercentageFromValue(value) {
      return (value - this.min) / (this.max - this.min) * 100;
    }
    /** Converts coordinates to slider value */
    getValueFromCoordinates(x2, y3) {
      const isRtl = this.localize.dir() === "rtl";
      const isVertical = this.orientation === "vertical";
      const { top, right, bottom, left, height, width } = this.trackBoundingClientRect;
      const pointerPosition = isVertical ? y3 : x2;
      const sliderCoords = isVertical ? { start: top, end: bottom, size: height } : { start: left, end: right, size: width };
      const relativePosition = isVertical ? sliderCoords.end - pointerPosition : isRtl ? sliderCoords.end - pointerPosition : pointerPosition - sliderCoords.start;
      const percentage = relativePosition / sliderCoords.size;
      return this.clampAndRoundToStep(this.min + (this.max - this.min) * percentage);
    }
    handleBlur() {
      if (this.isRange) {
        requestAnimationFrame(() => {
          const focusedElement = this.shadowRoot?.activeElement;
          const thumbHasFocus = focusedElement === this.thumbMin || focusedElement === this.thumbMax;
          if (!thumbHasFocus) {
            this.hideRangeTooltips();
          }
        });
      } else {
        this.hideTooltip();
      }
      this.customStates.set("focused", false);
      this.dispatchEvent(new FocusEvent("blur", { bubbles: true, composed: true }));
    }
    handleFocus(event) {
      const target = event.target;
      if (this.isRange) {
        if (target === this.thumbMin) {
          this.activeThumb = "min";
        } else if (target === this.thumbMax) {
          this.activeThumb = "max";
        }
        this.showRangeTooltips();
      } else {
        this.showTooltip();
      }
      this.customStates.set("focused", true);
      this.dispatchEvent(new FocusEvent("focus", { bubbles: true, composed: true }));
    }
    handleKeyDown(event) {
      const isRtl = this.localize.dir() === "rtl";
      const target = event.target;
      if (this.disabled || this.readonly) return;
      if (this.isRange) {
        if (target === this.thumbMin) {
          this.activeThumb = "min";
        } else if (target === this.thumbMax) {
          this.activeThumb = "max";
        }
        if (!this.activeThumb) return;
      }
      const current = this.isRange ? this.activeThumb === "min" ? this.minValue : this.maxValue : this.value;
      let newValue = current;
      switch (event.key) {
        // Increase
        case "ArrowUp":
        case (isRtl ? "ArrowLeft" : "ArrowRight"):
          event.preventDefault();
          newValue = this.clampAndRoundToStep(current + this.step);
          break;
        // Decrease
        case "ArrowDown":
        case (isRtl ? "ArrowRight" : "ArrowLeft"):
          event.preventDefault();
          newValue = this.clampAndRoundToStep(current - this.step);
          break;
        // Minimum value
        case "Home":
          event.preventDefault();
          newValue = this.isRange && this.activeThumb === "min" ? this.min : this.isRange ? this.minValue : this.min;
          break;
        // Maximum value
        case "End":
          event.preventDefault();
          newValue = this.isRange && this.activeThumb === "min" ? this.maxValue : this.maxOnStep;
          break;
        // Move up 10%
        case "PageUp":
          event.preventDefault();
          const stepUp = Math.max(
            current + (this.max - this.min) / 10,
            current + this.step
            // make sure we at least move up to the next step
          );
          newValue = this.clampAndRoundToStep(stepUp);
          break;
        // Move down 10%
        case "PageDown":
          event.preventDefault();
          const stepDown = Math.min(
            current - (this.max - this.min) / 10,
            current - this.step
            // make sure we at least move down to the previous step
          );
          newValue = this.clampAndRoundToStep(stepDown);
          break;
        // Handle form submission on Enter
        case "Enter":
          submitOnEnter(event, this);
          return;
      }
      if (newValue === current) return;
      if (this.isRange) {
        if (this.activeThumb === "min") {
          if (newValue > this.maxValue) {
            this.maxValue = newValue;
            this.minValue = newValue;
          } else {
            this.minValue = Math.max(this.min, newValue);
          }
        } else {
          if (newValue < this.minValue) {
            this.minValue = newValue;
            this.maxValue = newValue;
          } else {
            this.maxValue = Math.min(this.max, newValue);
          }
        }
        this.updateFormValue();
      } else {
        this.value = clamp(newValue, this.min, this.max);
      }
      this.updateComplete.then(() => {
        this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
        this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
      });
      this.hasInteracted = true;
    }
    handleLabelPointerDown(event) {
      event.preventDefault();
      if (!this.disabled) {
        if (this.isRange) {
          this.thumbMin?.focus();
        } else {
          this.slider.focus();
        }
      }
    }
    setValueFromCoordinates(x2, y3) {
      const oldValue = this.value;
      this.value = this.getValueFromCoordinates(x2, y3);
      if (this.value !== oldValue) {
        this.updateComplete.then(() => {
          this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
        });
      }
    }
    setThumbValueFromCoordinates(x2, y3, thumb) {
      const value = this.getValueFromCoordinates(x2, y3);
      const oldValue = thumb === "min" ? this.minValue : this.maxValue;
      if (thumb === "min") {
        if (value > this.maxValue) {
          this.maxValue = value;
          this.minValue = value;
        } else {
          this.minValue = Math.max(this.min, value);
        }
      } else {
        if (value < this.minValue) {
          this.minValue = value;
          this.maxValue = value;
        } else {
          this.maxValue = Math.min(this.max, value);
        }
      }
      if (oldValue !== (thumb === "min" ? this.minValue : this.maxValue)) {
        this.updateFormValue();
        this.updateComplete.then(() => {
          this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
        });
      }
    }
    showTooltip() {
      if (this.withTooltip && this.tooltip) {
        this.tooltip.open = true;
      }
    }
    hideTooltip() {
      if (this.withTooltip && this.tooltip) {
        this.tooltip.open = false;
      }
    }
    showRangeTooltips() {
      if (!this.withTooltip) return;
      const tooltipMin = this.shadowRoot?.getElementById("tooltip-thumb-min");
      const tooltipMax = this.shadowRoot?.getElementById("tooltip-thumb-max");
      if (this.activeThumb === "min") {
        if (tooltipMin) tooltipMin.open = true;
        if (tooltipMax) tooltipMax.open = false;
      } else if (this.activeThumb === "max") {
        if (tooltipMax) tooltipMax.open = true;
        if (tooltipMin) tooltipMin.open = false;
      }
    }
    hideRangeTooltips() {
      if (!this.withTooltip) return;
      const tooltipMin = this.shadowRoot?.getElementById("tooltip-thumb-min");
      const tooltipMax = this.shadowRoot?.getElementById("tooltip-thumb-max");
      if (tooltipMin) tooltipMin.open = false;
      if (tooltipMax) tooltipMax.open = false;
    }
    /** Updates the form value submission for range sliders */
    /**
     * @internal
     */
    updateFormValue(value) {
      if (this.isRange) {
        const formData = new FormData();
        formData.append(this.name || "", String(this.minValue));
        formData.append(this.name || "", String(this.maxValue));
        this.setValue(formData, formData);
        return;
      }
      super.updateFormValue(value);
    }
    /** Sets focus to the slider. */
    focus() {
      if (this.isRange) {
        this.thumbMin?.focus();
      } else {
        this.slider.focus();
      }
    }
    /** Removes focus from the slider. */
    blur() {
      if (this.isRange) {
        for (const activeElement of activeElements()) {
          if (activeElement === this.thumbMin) {
            this.thumbMin.blur();
            break;
          } else if (activeElement === this.thumbMax) {
            this.thumbMax.blur();
            break;
          }
        }
      } else {
        this.slider.blur();
      }
    }
    /**
     * Decreases the slider's value by `step`. This is a programmatic change, so `input` and `change` events will not be
     * emitted when this is called.
     */
    stepDown() {
      if (this.isRange) {
        const newValue = this.clampAndRoundToStep(this.minValue - this.step);
        this.minValue = clamp(newValue, this.min, this.maxValue);
        this.updateFormValue();
      } else {
        const newValue = this.clampAndRoundToStep(this.value - this.step);
        this.value = newValue;
      }
    }
    /**
     * Increases the slider's value by `step`. This is a programmatic change, so `input` and `change` events will not be
     * emitted when this is called.
     */
    stepUp() {
      if (this.isRange) {
        const newValue = this.clampAndRoundToStep(this.maxValue + this.step);
        this.maxValue = clamp(newValue, this.minValue, this.max);
        this.updateFormValue();
      } else {
        const newValue = this.clampAndRoundToStep(this.value + this.step);
        this.value = newValue;
      }
    }
    render() {
      const hasLabelSlot = this.hasSlotController.test("label", "withLabel");
      const hasHintSlot = this.hasSlotController.test("hint", "withHint");
      const hasLabel = this.label ? true : !!hasLabelSlot;
      const hasHint = this.hint ? true : !!hasHintSlot;
      const hasReference = this.hasSlotController.test("reference");
      const sliderClasses = e7({
        xs: this.size === "xs",
        s: this.size === "s" || this.size === "small",
        m: this.size === "m" || this.size === "medium",
        l: this.size === "l" || this.size === "large",
        xl: this.size === "xl",
        small: this.size === "small" || this.size === "s",
        medium: this.size === "medium" || this.size === "m",
        large: this.size === "large" || this.size === "l",
        horizontal: this.orientation === "horizontal",
        vertical: this.orientation === "vertical",
        disabled: this.disabled
      });
      const markers = [];
      if (this.withMarkers) {
        for (let i9 = this.min; i9 <= this.max; i9 += this.step) {
          markers.push(this.getPercentageFromValue(i9));
        }
      }
      const label = b2`
      <label
        id="label"
        part="label"
        for=${this.isRange ? "thumb-min" : "text-box"}
        class=${e7({ vh: !hasLabel, "has-label": hasLabel })}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `;
      const hint = b2`
      <div
        id="hint"
        part="hint"
        class=${e7({
        "has-slotted": hasHint
      })}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `;
      const markersTemplate = this.withMarkers ? b2`
          <div id="markers" part="markers">
            ${markers.map(
        (marker) => b2`<span part="marker" class="marker" style=${o9({ "--position": `${marker}%` })}></span>`
      )}
          </div>
        ` : "";
      const referencesTemplate = hasReference ? b2`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        ` : "";
      const createTooltip = (thumbId, value) => this.withTooltip ? b2`
            <wa-tooltip
              id=${`tooltip${thumbId !== "thumb" ? "-" + thumbId : ""}`}
              part="tooltip"
              exportparts="
                base:tooltip__base,
                tooltip:tooltip__tooltip,
                body:tooltip__body,
                tooltip__arrow:tooltip__arrow
              "
              trigger="manual"
              distance=${this.tooltipDistance}
              placement=${this.tooltipPlacement}
              for=${thumbId}
              activation="manual"
              dir=${this.localize.dir()}
            >
              <span aria-hidden="true">
                ${typeof this.valueFormatter === "function" ? this.valueFormatter(value) : this.localize.number(value)}
              </span>
            </wa-tooltip>
          ` : "";
      if (this.isRange) {
        const minThumbPosition = clamp(this.getPercentageFromValue(this.minValue), 0, 100);
        const maxThumbPosition = clamp(this.getPercentageFromValue(this.maxValue), 0, 100);
        return b2`
        ${label}

        <div id="slider" part="slider" class=${sliderClasses}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${o9({
          "--start": `${Math.min(minThumbPosition, maxThumbPosition)}%`,
          "--end": `${Math.max(minThumbPosition, maxThumbPosition)}%`
        })}
            ></div>

            ${markersTemplate}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${o9({ "--position": `${minThumbPosition}%` })}
              role="slider"
              aria-valuemin=${this.min}
              aria-valuenow=${this.minValue}
              aria-valuetext=${typeof this.valueFormatter === "function" ? this.valueFormatter(this.minValue) : this.localize.number(this.minValue)}
              aria-valuemax=${this.max}
              aria-label="${this.label ? `${this.label} (minimum value)` : "Minimum value"}"
              aria-orientation=${this.orientation}
              aria-disabled=${this.disabled ? "true" : "false"}
              aria-readonly=${this.readonly ? "true" : "false"}
              tabindex=${this.disabled ? -1 : 0}
              @blur=${this.handleBlur}
              @focus=${this.handleFocus}
              @keydown=${this.handleKeyDown}
            ></span>

            <span
              id="thumb-max"
              part="thumb thumb-max"
              style=${o9({ "--position": `${maxThumbPosition}%` })}
              role="slider"
              aria-valuemin=${this.min}
              aria-valuenow=${this.maxValue}
              aria-valuetext=${typeof this.valueFormatter === "function" ? this.valueFormatter(this.maxValue) : this.localize.number(this.maxValue)}
              aria-valuemax=${this.max}
              aria-label="${this.label ? `${this.label} (maximum value)` : "Maximum value"}"
              aria-orientation=${this.orientation}
              aria-disabled=${this.disabled ? "true" : "false"}
              aria-readonly=${this.readonly ? "true" : "false"}
              tabindex=${this.disabled ? -1 : 0}
              @blur=${this.handleBlur}
              @focus=${this.handleFocus}
              @keydown=${this.handleKeyDown}
            ></span>
          </div>

          ${referencesTemplate} ${hint}
        </div>

        ${createTooltip("thumb-min", this.minValue)} ${createTooltip("thumb-max", this.maxValue)}
      `;
      } else {
        const thumbPosition = clamp(this.getPercentageFromValue(this.value), 0, 100);
        const indicatorOffsetPosition = clamp(
          this.getPercentageFromValue(typeof this.indicatorOffset === "number" ? this.indicatorOffset : this.min),
          0,
          100
        );
        return b2`
        ${label}

        <div
          id="slider"
          part="slider"
          class=${sliderClasses}
          role="slider"
          aria-disabled=${this.disabled ? "true" : "false"}
          aria-readonly=${this.disabled ? "true" : "false"}
          aria-orientation=${this.orientation}
          aria-valuemin=${this.min}
          aria-valuenow=${this.value}
          aria-valuetext=${typeof this.valueFormatter === "function" ? this.valueFormatter(this.value) : this.localize.number(this.value)}
          aria-valuemax=${this.max}
          aria-labelledby="label"
          aria-describedby="hint"
          tabindex=${this.disabled ? -1 : 0}
          @blur=${this.handleBlur}
          @focus=${this.handleFocus}
          @keydown=${this.handleKeyDown}
        >
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${o9({ "--start": `${indicatorOffsetPosition}%`, "--end": `${thumbPosition}%` })}
            ></div>

            ${markersTemplate}
            <span id="thumb" part="thumb" style=${o9({ "--position": `${thumbPosition}%` })}></span>
          </div>

          ${referencesTemplate} ${hint}
        </div>

        ${createTooltip("thumb", this.value)}
      `;
      }
    }
  };
  WaSlider.formAssociated = true;
  WaSlider.observeSlots = true;
  WaSlider.css = [size_styles_default, form_control_styles_default, slider_styles_default];
  __decorateClass([
    e5("#slider")
  ], WaSlider.prototype, "slider", 2);
  __decorateClass([
    e5("#thumb")
  ], WaSlider.prototype, "thumb", 2);
  __decorateClass([
    e5("#thumb-min")
  ], WaSlider.prototype, "thumbMin", 2);
  __decorateClass([
    e5("#thumb-max")
  ], WaSlider.prototype, "thumbMax", 2);
  __decorateClass([
    e5("#track")
  ], WaSlider.prototype, "track", 2);
  __decorateClass([
    e5("#tooltip")
  ], WaSlider.prototype, "tooltip", 2);
  __decorateClass([
    n4()
  ], WaSlider.prototype, "label", 2);
  __decorateClass([
    n4({ attribute: "hint" })
  ], WaSlider.prototype, "hint", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaSlider.prototype, "name", 2);
  __decorateClass([
    n4({ type: Number, attribute: "min-value" })
  ], WaSlider.prototype, "minValue", 2);
  __decorateClass([
    n4({ type: Number, attribute: "max-value" })
  ], WaSlider.prototype, "maxValue", 2);
  __decorateClass([
    n4({ attribute: "value", reflect: true, type: Number })
  ], WaSlider.prototype, "defaultValue", 2);
  __decorateClass([
    r5()
  ], WaSlider.prototype, "value", 1);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaSlider.prototype, "range", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaSlider.prototype, "disabled", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaSlider.prototype, "readonly", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaSlider.prototype, "orientation", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaSlider.prototype, "size", 2);
  __decorateClass([
    watch("size")
  ], WaSlider.prototype, "handleSizeChange", 1);
  __decorateClass([
    n4({ attribute: "indicator-offset", type: Number })
  ], WaSlider.prototype, "indicatorOffset", 2);
  __decorateClass([
    n4({ type: Number })
  ], WaSlider.prototype, "min", 2);
  __decorateClass([
    n4({ type: Number })
  ], WaSlider.prototype, "max", 2);
  __decorateClass([
    n4({ type: Number })
  ], WaSlider.prototype, "step", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaSlider.prototype, "autofocus", 2);
  __decorateClass([
    n4({ attribute: "tooltip-distance", type: Number })
  ], WaSlider.prototype, "tooltipDistance", 2);
  __decorateClass([
    n4({ attribute: "tooltip-placement", reflect: true })
  ], WaSlider.prototype, "tooltipPlacement", 2);
  __decorateClass([
    n4({ attribute: "with-markers", type: Boolean })
  ], WaSlider.prototype, "withMarkers", 2);
  __decorateClass([
    n4({ attribute: "with-tooltip", type: Boolean })
  ], WaSlider.prototype, "withTooltip", 2);
  __decorateClass([
    n4({ attribute: "with-label", type: Boolean })
  ], WaSlider.prototype, "withLabel", 2);
  __decorateClass([
    n4({ attribute: "with-hint", type: Boolean })
  ], WaSlider.prototype, "withHint", 2);
  __decorateClass([
    n4({ attribute: false })
  ], WaSlider.prototype, "valueFormatter", 2);
  WaSlider = __decorateClass([
    t3("wa-slider")
  ], WaSlider);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.DJLBC7Q4.js
  var tooltip_styles_default = i`
  :host {
    --max-width: 30ch;

    /** These styles are added so we don't interfere in the DOM. */
    display: inline-block;
    position: absolute;

    /** Defaults for inherited CSS properties */
    color: var(--wa-tooltip-content-color);
    font-size: var(--wa-tooltip-font-size);
    line-height: var(--wa-tooltip-line-height);
    text-align: start;
    white-space: normal;
  }

  .tooltip {
    --arrow-size: var(--wa-tooltip-arrow-size);
    --arrow-color: var(--wa-tooltip-background-color);
  }

  .tooltip::part(popup) {
    z-index: 1000;
  }

  .tooltip[placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .tooltip[placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  .tooltip[placement^='left']::part(popup) {
    transform-origin: right;
  }

  .tooltip[placement^='right']::part(popup) {
    transform-origin: left;
  }

  .body {
    display: block;
    width: max-content;
    max-width: var(--max-width);
    border-radius: var(--wa-tooltip-border-radius);
    background-color: var(--wa-tooltip-background-color);
    border: var(--wa-tooltip-border-width) var(--wa-tooltip-border-style) var(--wa-tooltip-border-color);
    padding: 0.25em 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  .tooltip {
    --popup-border-width: var(--wa-tooltip-border-width);

    /* Inset box-shadow, not a border: Safari seams a clip-path edge that runs along a border. */
    &::part(arrow) {
      box-shadow: inset calc(-1 * var(--wa-tooltip-border-width)) calc(-1 * var(--wa-tooltip-border-width)) 0 0
        var(--wa-tooltip-border-color);
    }
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.4ZAKP7NY.js
  var WaShowEvent = class extends Event {
    constructor() {
      super("wa-show", { bubbles: true, cancelable: true, composed: true });
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.MS7V3TZI.js
  var WaHideEvent = class extends Event {
    constructor(detail, { cancelable = true } = {}) {
      super("wa-hide", { bubbles: true, cancelable, composed: true });
      this.detail = detail;
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.3NKIHICW.js
  var WaAfterHideEvent = class extends Event {
    constructor() {
      super("wa-after-hide", { bubbles: true, cancelable: false, composed: true });
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.PX3HMKF7.js
  var WaAfterShowEvent = class extends Event {
    constructor() {
      super("wa-after-show", { bubbles: true, cancelable: false, composed: true });
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.YCAMRFQL.js
  function containsComposedNode(ancestor, node) {
    while (node) {
      if (node === ancestor) {
        return true;
      }
      if (node instanceof Element && node.assignedSlot) {
        node = node.assignedSlot;
      } else if (node.parentNode) {
        node = node.parentNode;
      } else if (node instanceof ShadowRoot) {
        node = node.host;
      } else {
        node = null;
      }
    }
    return false;
  }
  var WaTooltip = class extends WebAwesomeElement {
    constructor() {
      super(...arguments);
      this.dismissedByPress = false;
      this.placement = "top";
      this.disabled = false;
      this.distance = 8;
      this.open = false;
      this.skidding = 0;
      this.showDelay = 150;
      this.hideDelay = 0;
      this.trigger = "hover focus";
      this.withoutArrow = false;
      this.for = null;
      this.anchor = null;
      this.eventController = new AbortController();
      this.openTransition = { open: false };
      this.handleBlur = () => {
        this.dismissedByPress = false;
        if (this.hasTrigger("focus")) {
          this.hide();
        }
      };
      this.handleClick = (event) => {
        if (this.hasTrigger("click")) {
          if (this.open) {
            this.hide();
          } else {
            this.show();
          }
          return;
        }
        if (this.hasTrigger("manual")) {
          return;
        }
        if (event.detail === 0) {
          this.lightDismiss();
        }
      };
      this.handleFocus = () => {
        if (this.dismissedByPress) {
          return;
        }
        if (this.hasTrigger("focus")) {
          this.show();
        }
      };
      this.handlePointerDown = (event) => {
        if (event.pointerType === "touch" || this.hasTrigger("click") || this.hasTrigger("manual")) {
          return;
        }
        this.lightDismiss();
      };
      this.handleDocumentKeyDown = (event) => {
        if (this.hasTrigger("manual")) {
          return;
        }
        if (event.key === "Escape" && this.open && isTopDismissible(this)) {
          event.preventDefault();
          event.stopPropagation();
          this.hide();
        }
      };
      this.handleDocumentClick = (event) => {
        if (this.hasTrigger("manual")) {
          return;
        }
        if (this.anchor && event.composedPath().includes(this.anchor)) {
          return;
        }
        this.hide();
      };
      this.handleMouseOver = () => {
        if (this.dismissedByPress) {
          return;
        }
        if (this.hasTrigger("hover")) {
          clearTimeout(this.hoverTimeout);
          this.hoverTimeout = window.setTimeout(() => this.show(), this.showDelay);
        }
      };
      this.handleMouseOut = (event) => {
        const relatedTarget = event.relatedTarget;
        const movedIntoAnchor = Boolean(relatedTarget && this.anchor && containsComposedNode(this.anchor, relatedTarget));
        const movedIntoTooltip = Boolean(relatedTarget && containsComposedNode(this, relatedTarget));
        if (movedIntoAnchor || movedIntoTooltip) {
          return;
        }
        this.dismissedByPress = false;
        if (this.hasTrigger("hover")) {
          clearTimeout(this.hoverTimeout);
          this.hoverTimeout = window.setTimeout(() => {
            this.hide();
          }, this.hideDelay);
        }
      };
    }
    connectedCallback() {
      super.connectedCallback();
      const isClient2 = typeof document !== "undefined";
      if (isClient2) {
        if (this.eventController.signal.aborted) {
          this.eventController = new AbortController();
        }
        this.addEventListener("mouseout", this.handleMouseOut);
        this.dismissedByPress = false;
        void this.requestOpen(this.open);
        if (!this.id) {
          this.id = uniqueId("wa-tooltip-");
        }
        if (this.for && this.anchor) {
          this.anchor = null;
          this.handleForChange();
        } else if (this.for) {
          this.handleForChange();
        }
      }
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      document.removeEventListener("keydown", this.handleDocumentKeyDown);
      document.removeEventListener("click", this.handleDocumentClick);
      unregisterDismissible(this);
      this.eventController.abort(null);
      clearTimeout(this.hoverTimeout);
      this.openTransition = { open: false, promise: this.openTransition.promise };
      this.popup?.popup?.classList.remove("show-with-scale", "hide-with-scale");
      if (this.body) this.body.hidden = true;
      if (this.popup) this.popup.active = false;
      if (this.anchor) {
        this.removeFromAriaLabelledBy(this.anchor, this.id);
      }
    }
    /** Hides the tooltip, or cancels a pending show, and keeps it hidden until re-armed. */
    lightDismiss() {
      clearTimeout(this.hoverTimeout);
      this.dismissedByPress = true;
      this.hide();
    }
    hasTrigger(triggerType) {
      const triggers = this.trigger.split(" ");
      return triggers.includes(triggerType);
    }
    /** Adds the tooltip ID to the aria-labelledby attribute */
    addToAriaLabelledBy(element, id3) {
      const currentLabel = element.getAttribute("aria-labelledby") || "";
      const labels = currentLabel.split(/\s+/).filter(Boolean);
      if (!labels.includes(id3)) {
        labels.push(id3);
        element.setAttribute("aria-labelledby", labels.join(" "));
      }
    }
    /** Removes the tooltip ID from the aria-labelledby attribute */
    removeFromAriaLabelledBy(element, id3) {
      const currentLabel = element.getAttribute("aria-labelledby") || "";
      const labels = currentLabel.split(/\s+/).filter(Boolean);
      const filteredLabels = labels.filter((label) => label !== id3);
      if (filteredLabels.length > 0) {
        element.setAttribute("aria-labelledby", filteredLabels.join(" "));
      } else {
        element.removeAttribute("aria-labelledby");
      }
    }
    async handleOpenChange() {
      const previous = this.openTransition;
      const open = this.open;
      if (!this.isConnected || previous.open === open) {
        return previous.promise;
      }
      if (open && this.disabled) {
        this.open = false;
        return previous.promise;
      }
      const event = open ? new WaShowEvent() : new WaHideEvent(void 0, { cancelable: !this.disabled });
      this.dispatchEvent(event);
      if (this.openTransition !== previous || this.open !== open) {
        return this.openTransition.promise;
      }
      if (event.defaultPrevented) {
        this.open = previous.open;
        return previous.promise;
      }
      const transition = { open };
      this.openTransition = transition;
      const isCurrent = () => this.isConnected && this.openTransition === transition && this.open === open;
      if (open) {
        if (!this.hasTrigger("manual")) {
          document.addEventListener("keydown", this.handleDocumentKeyDown, { signal: this.eventController.signal });
          document.addEventListener("click", this.handleDocumentClick, { signal: this.eventController.signal });
          registerDismissible(this);
        }
        this.body.hidden = false;
        this.popup.active = true;
      } else {
        document.removeEventListener("keydown", this.handleDocumentKeyDown);
        document.removeEventListener("click", this.handleDocumentClick);
        unregisterDismissible(this);
      }
      this.popup.popup.classList.remove("show-with-scale", "hide-with-scale");
      transition.promise = (async () => {
        await previous.promise;
        if (!isCurrent()) return;
        await animateWithClass(this.popup.popup, open ? "show-with-scale" : "hide-with-scale");
        if (!isCurrent()) return;
        if (open) {
          this.popup.reposition();
        } else {
          this.popup.active = false;
          this.body.hidden = true;
        }
        if (isCurrent()) {
          this.dispatchEvent(open ? new WaAfterShowEvent() : new WaAfterHideEvent());
        }
      })();
      return transition.promise;
    }
    handleForChange() {
      const rootNode = this.getRootNode?.();
      if (!rootNode) {
        return;
      }
      const newAnchor = this.for ? rootNode.getElementById?.(this.for) : null;
      const oldAnchor = this.anchor;
      if (newAnchor === oldAnchor) {
        return;
      }
      this.dismissedByPress = false;
      const { signal } = this.eventController;
      if (newAnchor) {
        this.addToAriaLabelledBy(newAnchor, this.id);
        newAnchor.addEventListener("blur", this.handleBlur, { capture: true, signal });
        newAnchor.addEventListener("focus", this.handleFocus, { capture: true, signal });
        newAnchor.addEventListener("click", this.handleClick, { signal });
        newAnchor.addEventListener("pointerdown", this.handlePointerDown, { signal });
        newAnchor.addEventListener("mouseover", this.handleMouseOver, { signal });
        newAnchor.addEventListener("mouseout", this.handleMouseOut, { signal });
      }
      if (oldAnchor) {
        this.removeFromAriaLabelledBy(oldAnchor, this.id);
        oldAnchor.removeEventListener("blur", this.handleBlur, { capture: true });
        oldAnchor.removeEventListener("focus", this.handleFocus, { capture: true });
        oldAnchor.removeEventListener("click", this.handleClick);
        oldAnchor.removeEventListener("pointerdown", this.handlePointerDown);
        oldAnchor.removeEventListener("mouseover", this.handleMouseOver);
        oldAnchor.removeEventListener("mouseout", this.handleMouseOut);
      }
      this.anchor = newAnchor;
    }
    async handleOptionsChange() {
      if (this.hasUpdated) {
        await this.updateComplete;
        this.popup.reposition();
      }
    }
    handleDisabledChange() {
      if (this.disabled && this.open) {
        this.hide();
      }
    }
    async requestOpen(open) {
      this.open = open;
      if (!this.isConnected) return;
      await this.updateComplete;
      return this.handleOpenChange();
    }
    /** Shows the tooltip. */
    async show() {
      if (this.disabled) {
        return void 0;
      }
      return this.requestOpen(true);
    }
    /** Hides the tooltip */
    hide() {
      return this.requestOpen(false);
    }
    render() {
      return b2`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${e7({
        tooltip: true,
        "tooltip-open": this.open
      })}
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        flip
        shift
        ?arrow=${!this.withoutArrow}
        hover-bridge
        .anchor=${this.anchor}
      >
        <div part="body" class="body" hidden>
          <slot></slot>
        </div>
      </wa-popup>
    `;
    }
  };
  WaTooltip.css = tooltip_styles_default;
  WaTooltip.dependencies = { "wa-popup": WaPopup };
  __decorateClass([
    e5("slot:not([name])")
  ], WaTooltip.prototype, "defaultSlot", 2);
  __decorateClass([
    e5(".body")
  ], WaTooltip.prototype, "body", 2);
  __decorateClass([
    e5("wa-popup")
  ], WaTooltip.prototype, "popup", 2);
  __decorateClass([
    n4()
  ], WaTooltip.prototype, "placement", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaTooltip.prototype, "disabled", 2);
  __decorateClass([
    n4({ type: Number })
  ], WaTooltip.prototype, "distance", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaTooltip.prototype, "open", 2);
  __decorateClass([
    n4({ type: Number })
  ], WaTooltip.prototype, "skidding", 2);
  __decorateClass([
    n4({ attribute: "show-delay", type: Number })
  ], WaTooltip.prototype, "showDelay", 2);
  __decorateClass([
    n4({ attribute: "hide-delay", type: Number })
  ], WaTooltip.prototype, "hideDelay", 2);
  __decorateClass([
    n4()
  ], WaTooltip.prototype, "trigger", 2);
  __decorateClass([
    n4({ attribute: "without-arrow", type: Boolean, reflect: true })
  ], WaTooltip.prototype, "withoutArrow", 2);
  __decorateClass([
    n4()
  ], WaTooltip.prototype, "for", 2);
  __decorateClass([
    r5()
  ], WaTooltip.prototype, "anchor", 2);
  __decorateClass([
    watch("open", { waitUntilFirstUpdate: true })
  ], WaTooltip.prototype, "handleOpenChange", 1);
  __decorateClass([
    watch("for")
  ], WaTooltip.prototype, "handleForChange", 1);
  __decorateClass([
    watch(["distance", "placement", "skidding"])
  ], WaTooltip.prototype, "handleOptionsChange", 1);
  __decorateClass([
    watch("disabled")
  ], WaTooltip.prototype, "handleDisabledChange", 1);
  WaTooltip = __decorateClass([
    t3("wa-tooltip")
  ], WaTooltip);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.DWWFIQKG.js
  var switch_styles_default = i`
  :host {
    --height: var(--wa-form-control-toggle-size);
    --width: calc(var(--height) * 1.75);
    --thumb-size: 0.75em;

    display: inline-flex;
    line-height: var(--wa-form-control-value-line-height);
  }

  label {
    position: relative;
    display: flex;
    align-items: center;
    font: inherit;
    color: var(--wa-form-control-value-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .switch {
    flex: 0 0 auto;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--width);
    height: var(--height);
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--height);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    transition-property: translate, background, border-color, box-shadow;
    transition-duration: var(--wa-transition-normal);
    transition-timing-function: var(--wa-transition-easing);
  }

  :host([did-ssr]:not(:defined)) .switch {
    transition-property: unset;
    transition-duration: unset;
    transition-timing-function: unset;
  }

  .switch .thumb {
    aspect-ratio: 1 / 1;
    width: var(--thumb-size);
    height: var(--thumb-size);
    background-color: var(--wa-form-control-border-color);
    border-radius: 50%;
    translate: calc((var(--width) - var(--height)) / -2);
    transition: inherit;
  }
  .switch .thumb:dir(rtl) {
    translate: calc((var(--width) - var(--height)) / 2);
  }

  .input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  /* Focus */
  label:not(.disabled) .input:focus-visible ~ [part~='control'] {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Checked */
  .checked .switch {
    background-color: var(--wa-form-control-activated-color);
    border-color: var(--wa-form-control-activated-color);
  }

  .checked .switch .thumb {
    background-color: var(--wa-color-surface-default);
    translate: calc((var(--width) - var(--height)) / 2);
  }
  .checked .switch .thumb:dir(rtl) {
    translate: calc((var(--width) - var(--height)) / -2);
  }

  /* Disabled */
  label:has(> :disabled) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  [part~='label'] {
    display: inline-block;
    line-height: var(--height);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) [part~='label']::after {
    content: var(--wa-form-control-required-content);
    color: var(--wa-form-control-required-content-color);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }

  @media (forced-colors: active) {
    :checked:enabled + .switch:hover .thumb,
    :checked + .switch .thumb {
      background-color: ButtonText;
    }
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.F4HB5ZKG.js
  var WaSwitch = class extends WebAwesomeFormAssociatedElement {
    constructor() {
      super(...arguments);
      this.hasSlotController = new HasSlotController(this, "hint");
      this.localize = new LocalizeController2(this);
      this.title = "";
      this.name = null;
      this._value = this.getAttribute("value") ?? null;
      this.size = "m";
      this.disabled = false;
      this._checked = null;
      this.defaultChecked = this.hasAttribute("checked");
      this.required = false;
      this.hint = "";
      this.withHint = false;
    }
    static get validators() {
      return o5 ? [] : [...super.validators, MirrorValidator()];
    }
    /** The value of the switch, submitted as a name/value pair with form data. */
    get value() {
      return this._value ?? "on";
    }
    set value(val) {
      this._value = val;
    }
    handleSizeChange() {
      warnDeprecatedSize(this.localName, this.size);
    }
    get checked() {
      if (this.valueHasChanged) {
        return Boolean(this._checked);
      }
      return this._checked ?? this.defaultChecked;
    }
    set checked(val) {
      this._checked = Boolean(val);
      this.valueHasChanged = true;
    }
    handleClick() {
      this.hasInteracted = true;
      this.checked = !this.checked;
      this.updateComplete.then(() => {
        this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
      });
    }
    handleKeyDown(event) {
      const isRtl = this.localize.dir() === "rtl";
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        if (this.checked === isRtl) return;
        this.checked = isRtl;
        this.updateComplete.then(() => {
          this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
          this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
        });
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        if (this.checked === !isRtl) return;
        this.checked = !isRtl;
        this.updateComplete.then(() => {
          this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
          this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
        });
      }
    }
    willUpdate(changedProperties) {
      super.willUpdate(changedProperties);
      if (changedProperties.has("value") || changedProperties.has("checked") || changedProperties.has("defaultChecked") || changedProperties.has("disabled")) {
        this.handleValueOrCheckedChange();
      }
    }
    handleValueOrCheckedChange() {
      if (this.didSSR && !this.hasUpdated) {
        this.updateComplete.then(() => {
          this.handleValueOrCheckedChange();
        });
        return;
      }
      this.setValue(this.checked ? this.value : null, this._value);
      this.updateValidity();
    }
    handleStateChange() {
      if (this.hasUpdated) {
        this.input.checked = this.checked;
      }
      this.customStates.set("checked", this.checked);
      this.updateValidity();
    }
    handleDisabledChange() {
      this.updateValidity();
    }
    /** Simulates a click on the switch. */
    click() {
      this.input.click();
    }
    /** Sets focus on the switch. */
    focus(options) {
      this.input.focus(options);
    }
    /** Removes focus from the switch. */
    blur() {
      this.input.blur();
    }
    setValue(value, stateValue) {
      if (!this.checked) {
        this.internals.setFormValue(null, null);
        return;
      }
      this.internals.setFormValue(value ?? "on", stateValue);
    }
    formResetCallback() {
      this._checked = null;
      super.formResetCallback();
      this.handleValueOrCheckedChange();
    }
    render() {
      const hasHintSlot = this.hasSlotController.test("hint", "withHint");
      const hasHint = this.hint ? true : !!hasHintSlot;
      const checkedAttribute = this.didSSR && !this.hasUpdated ? this.checked : this.defaultChecked;
      const checkedProperty = this.didSSR && !this.hasUpdated ? null : l5(this.checked);
      return b2`
      <label
        part="base switch"
        class=${e7({
        checked: this.checked,
        disabled: this.disabled
      })}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${o7(this.name)}
          value=${o7(this.value)}
          .checked=${o7(checkedProperty)}
          ?checked=${checkedAttribute}
          ?disabled=${this.disabled}
          ?required=${this.required}
          role="switch"
          aria-checked=${this.checked ? "true" : "false"}
          aria-describedby="hint"
          @click=${this.handleClick}
          @keydown=${this.handleKeyDown}
        />

        <span part="control" class="switch">
          <span part="thumb" class="thumb"></span>
        </span>

        <slot part="label" class="label"></slot>
      </label>

      <slot
        id="hint"
        name="hint"
        part="hint"
        class=${e7({
        "has-slotted": hasHint
      })}
        aria-hidden=${hasHint ? "false" : "true"}
        >${this.hint}</slot
      >
    `;
    }
  };
  WaSwitch.shadowRootOptions = { ...WebAwesomeFormAssociatedElement.shadowRootOptions, delegatesFocus: true };
  WaSwitch.css = [form_control_styles_default, size_styles_default, switch_styles_default];
  __decorateClass([
    e5('input[type="checkbox"]')
  ], WaSwitch.prototype, "input", 2);
  __decorateClass([
    n4()
  ], WaSwitch.prototype, "title", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaSwitch.prototype, "name", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaSwitch.prototype, "value", 1);
  __decorateClass([
    n4({ reflect: true })
  ], WaSwitch.prototype, "size", 2);
  __decorateClass([
    watch("size")
  ], WaSwitch.prototype, "handleSizeChange", 1);
  __decorateClass([
    n4({ type: Boolean })
  ], WaSwitch.prototype, "disabled", 2);
  __decorateClass([
    n4({ type: Boolean, attribute: false })
  ], WaSwitch.prototype, "checked", 1);
  __decorateClass([
    n4({ type: Boolean, attribute: "checked", reflect: true })
  ], WaSwitch.prototype, "defaultChecked", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaSwitch.prototype, "required", 2);
  __decorateClass([
    n4({ attribute: "hint" })
  ], WaSwitch.prototype, "hint", 2);
  __decorateClass([
    n4({ attribute: "with-hint", type: Boolean })
  ], WaSwitch.prototype, "withHint", 2);
  __decorateClass([
    watch(["checked", "defaultChecked"])
  ], WaSwitch.prototype, "handleStateChange", 1);
  __decorateClass([
    watch("disabled", { waitUntilFirstUpdate: true })
  ], WaSwitch.prototype, "handleDisabledChange", 1);
  WaSwitch = __decorateClass([
    t3("wa-switch")
  ], WaSwitch);
  WaSwitch.disableWarning?.("change-in-update");

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.YBFCQDTA.js
  var WaTabHideEvent = class extends Event {
    constructor(detail) {
      super("wa-tab-hide", { bubbles: true, cancelable: false, composed: true });
      this.detail = detail;
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.SKLR37OM.js
  var WaTabShowEvent = class extends Event {
    constructor(detail) {
      super("wa-tab-show", { bubbles: true, cancelable: false, composed: true });
      this.detail = detail;
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.NMA53WZH.js
  var tab_group_styles_default = i`
  :host {
    --indicator-color: var(--wa-color-brand-fill-loud);
    --track-color: var(--wa-color-neutral-fill-normal);
    --track-width: 0.125rem;

    /* Private */
    --safe-track-width: max(0.5px, round(var(--track-width), 0.5px));

    display: block;
  }

  .tab-group {
    display: flex;
    border-radius: 0;
  }

  .tabs {
    display: flex;
    position: relative;
  }

  .indicator {
    position: absolute;
  }

  .tab-group-has-scroll-controls .nav-container {
    position: relative;
    padding: 0 1.5em;
  }

  .body {
    display: block;
  }

  .scroll-button {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1.5em;
  }

  .scroll-button-start {
    inset-inline-start: 0;
  }

  .scroll-button-end {
    inset-inline-end: 0;
  }

  /*
    * Top
    */

  .tab-group-top {
    flex-direction: column;
  }

  .tab-group-top .nav-container {
    order: 1;
  }

  .tab-group-top .nav {
    display: flex;
    overflow-x: auto;

    /* Hide scrollbar in Firefox */
    scrollbar-width: none;
  }

  /* Hide scrollbar in Chrome/Safari */
  .tab-group-top .nav::-webkit-scrollbar {
    width: 0;
    height: 0;
  }

  .tab-group-top .tabs {
    flex: 1 1 auto;
    position: relative;
    flex-direction: row;
    border-bottom: solid var(--safe-track-width) var(--track-color);
  }

  .tab-group-top .indicator {
    bottom: calc(-1 * var(--safe-track-width));
    border-bottom: solid var(--safe-track-width) var(--indicator-color);
  }

  .tab-group-top .body {
    order: 2;
  }

  .tab-group-top ::slotted(wa-tab[active]) {
    border-block-end: solid var(--safe-track-width) var(--indicator-color);
    margin-block-end: calc(-1 * var(--safe-track-width));
  }

  .tab-group-top .body slot::slotted(wa-tab-panel) {
    --padding: var(--wa-space-xl) 0;
  }

  /*
    * Bottom
    */

  .tab-group-bottom {
    flex-direction: column;
  }

  .tab-group-bottom .nav-container {
    order: 2;
  }

  .tab-group-bottom .nav {
    display: flex;
    overflow-x: auto;

    /* Hide scrollbar in Firefox */
    scrollbar-width: none;
  }

  /* Hide scrollbar in Chrome/Safari */
  .tab-group-bottom .nav::-webkit-scrollbar {
    width: 0;
    height: 0;
  }

  .tab-group-bottom .tabs {
    flex: 1 1 auto;
    position: relative;
    flex-direction: row;
    border-top: solid var(--safe-track-width) var(--track-color);
  }

  .tab-group-bottom .indicator {
    top: calc(-1 * var(--safe-track-width));
    border-top: solid var(--safe-track-width) var(--indicator-color);
  }

  .tab-group-bottom .body {
    order: 1;
  }

  .tab-group-bottom ::slotted(wa-tab[active]) {
    border-block-start: solid var(--safe-track-width) var(--indicator-color);
    margin-block-start: calc(-1 * var(--safe-track-width));
  }

  .tab-group-bottom .body slot::slotted(wa-tab-panel) {
    --padding: var(--wa-space-xl) 0;
  }

  /*
    * Start
    */

  .tab-group-start {
    flex-direction: row;
  }

  .tab-group-start .nav-container {
    order: 1;
  }

  .tab-group-start .tabs {
    flex: 0 0 auto;
    flex-direction: column;
    border-inline-end: solid var(--safe-track-width) var(--track-color);
  }

  .tab-group-start .indicator {
    inset-inline-end: calc(-1 * var(--safe-track-width));
    border-right: solid var(--safe-track-width) var(--indicator-color);
  }

  .tab-group-start .body {
    flex: 1 1 auto;
    order: 2;
  }

  .tab-group-start ::slotted(wa-tab[active]) {
    border-inline-end: solid var(--safe-track-width) var(--indicator-color);
    margin-inline-end: calc(-1 * var(--safe-track-width));
  }

  .tab-group-start .body slot::slotted(wa-tab-panel) {
    --padding: 0 var(--wa-space-xl);
  }

  /*
    * End
    */

  .tab-group-end {
    flex-direction: row;
  }

  .tab-group-end .nav-container {
    order: 2;
  }

  .tab-group-end .tabs {
    flex: 0 0 auto;
    flex-direction: column;
    border-left: solid var(--safe-track-width) var(--track-color);
  }

  .tab-group-end .indicator {
    inset-inline-start: calc(-1 * var(--safe-track-width));
    border-inline-start: solid var(--safe-track-width) var(--indicator-color);
  }

  .tab-group-end .body {
    flex: 1 1 auto;
    order: 1;
  }

  .tab-group-end ::slotted(wa-tab[active]) {
    border-inline-start: solid var(--safe-track-width) var(--indicator-color);
    margin-inline-start: calc(-1 * var(--safe-track-width));
  }

  .tab-group-end .body slot::slotted(wa-tab-panel) {
    --padding: 0 var(--wa-space-xl);
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.GJHWGHPP.js
  function getOffset(element, parent) {
    return {
      top: Math.round(element.getBoundingClientRect().top - parent.getBoundingClientRect().top),
      left: Math.round(element.getBoundingClientRect().left - parent.getBoundingClientRect().left)
    };
  }
  function scrollIntoView(element, container, direction = "vertical", behavior = "smooth") {
    const offset3 = getOffset(element, container);
    const offsetTop = offset3.top + container.scrollTop;
    const offsetLeft = offset3.left + container.scrollLeft;
    const minX = container.scrollLeft;
    const maxX = container.scrollLeft + container.offsetWidth;
    const minY = container.scrollTop;
    const maxY = container.scrollTop + container.offsetHeight;
    if (direction === "horizontal" || direction === "both") {
      if (offsetLeft < minX) {
        container.scrollTo({ left: offsetLeft, behavior });
      } else if (offsetLeft + element.clientWidth > maxX) {
        container.scrollTo({ left: offsetLeft - container.offsetWidth + element.clientWidth, behavior });
      }
    }
    if (direction === "vertical" || direction === "both") {
      if (offsetTop < minY) {
        container.scrollTo({ top: offsetTop, behavior });
      } else if (offsetTop + element.clientHeight > maxY) {
        container.scrollTo({ top: offsetTop - container.offsetHeight + element.clientHeight, behavior });
      }
    }
  }

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.MGHK2ONR.js
  var WaTabGroup = class extends WebAwesomeElement {
    constructor() {
      super(...arguments);
      this.tabs = [];
      this.focusableTabs = [];
      this.panels = [];
      this.localize = new LocalizeController2(this);
      this.hasScrollControls = false;
      this.active = "";
      this.placement = "top";
      this.activation = "auto";
      this.withoutScrollControls = false;
    }
    connectedCallback() {
      super.connectedCallback();
      if (o5) {
        return;
      }
      this.resizeObserver = new ResizeObserver(() => {
        this.updateScrollControls();
      });
      this.mutationObserver = new MutationObserver((mutations) => {
        if (mutations.some((m3) => !["aria-labelledby", "aria-controls"].includes(m3.attributeName))) {
          setTimeout(() => this.setAriaLabels());
        }
        const relevantMutations = mutations.filter((m3) => {
          const target = m3.target;
          return target.closest("wa-tab-group") === this;
        });
        if (relevantMutations.some((m3) => m3.attributeName === "disabled")) {
          this.syncTabsAndPanels();
        } else if (relevantMutations.some((m3) => m3.attributeName === "active")) {
          const tabs = relevantMutations.filter((m3) => m3.attributeName === "active" && m3.target.tagName.toLowerCase() === "wa-tab").map((m3) => m3.target);
          const newActiveTab = tabs.find((tab) => tab.active);
          if (newActiveTab && newActiveTab.closest("wa-tab-group") === this) {
            this.setActiveTab(newActiveTab);
          }
        }
      });
      this.updateComplete.then(() => {
        this.syncTabsAndPanels();
        this.mutationObserver.observe(this, { attributes: true, childList: true, subtree: true });
        this.resizeObserver.observe(this.nav);
        let initialTab = this.getActiveTab() ?? this.tabs[0];
        if (this.active) {
          initialTab = this.tabs.find((t7) => t7.panel === this.active) ?? initialTab;
        }
        if (initialTab) {
          this.setActiveTab(initialTab, { emitEvents: false, scroll: false });
        }
        const intersectionObserver = new IntersectionObserver((entries, observer) => {
          if (entries[0].intersectionRatio > 0) {
            if (this.activeTab && ["top", "bottom"].includes(this.placement)) {
              scrollIntoView(this.activeTab, this.nav, "horizontal", "auto");
            }
            observer.unobserve(entries[0].target);
          }
        });
        intersectionObserver.observe(this.tabGroup);
      });
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      this.mutationObserver?.disconnect();
      if (this.nav) {
        this.resizeObserver?.unobserve(this.nav);
      }
    }
    getAllTabs() {
      const slot = this.shadowRoot.querySelector('slot[name="nav"]');
      return [...slot.assignedElements()].filter((el) => {
        return el.tagName.toLowerCase() === "wa-tab";
      });
    }
    getAllPanels() {
      return [...this.defaultSlot.assignedElements()].filter((el) => el.tagName.toLowerCase() === "wa-tab-panel");
    }
    getActiveTab() {
      return this.tabs.find((el) => el.active);
    }
    handleClick(event) {
      const target = event.target;
      const tab = target.closest("wa-tab");
      const tabGroup = tab?.closest("wa-tab-group");
      if (tabGroup !== this) {
        return;
      }
      if (tab !== null) {
        this.setActiveTab(tab, { scrollBehavior: "smooth" });
      }
    }
    handleKeyDown(event) {
      const target = event.target;
      const tab = target.closest("wa-tab");
      const tabGroup = tab?.closest("wa-tab-group");
      if (tabGroup !== this) {
        return;
      }
      if (["Enter", " "].includes(event.key)) {
        if (tab !== null) {
          this.setActiveTab(tab, { scrollBehavior: "smooth" });
          event.preventDefault();
        }
        return;
      }
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) {
        const activeEl = this.tabs.find((t7) => t7.matches(":focus"));
        const isRtl = this.localize.dir() === "rtl";
        let nextTab = null;
        if (activeEl?.tagName.toLowerCase() === "wa-tab") {
          if (event.key === "Home") {
            nextTab = this.focusableTabs[0];
          } else if (event.key === "End") {
            nextTab = this.focusableTabs[this.focusableTabs.length - 1];
          } else if (["top", "bottom"].includes(this.placement) && event.key === (isRtl ? "ArrowRight" : "ArrowLeft") || ["start", "end"].includes(this.placement) && event.key === "ArrowUp") {
            const currentIndex = this.tabs.findIndex((el) => el === activeEl);
            nextTab = this.findNextFocusableTab(currentIndex, "backward");
          } else if (["top", "bottom"].includes(this.placement) && event.key === (isRtl ? "ArrowLeft" : "ArrowRight") || ["start", "end"].includes(this.placement) && event.key === "ArrowDown") {
            const currentIndex = this.tabs.findIndex((el) => el === activeEl);
            nextTab = this.findNextFocusableTab(currentIndex, "forward");
          }
          if (!nextTab) {
            return;
          }
          nextTab.tabIndex = 0;
          nextTab.focus({ preventScroll: true });
          if (this.activation === "auto") {
            this.setActiveTab(nextTab, { scrollBehavior: "smooth" });
          } else {
            this.tabs.forEach((tabEl) => {
              tabEl.tabIndex = tabEl === nextTab ? 0 : -1;
            });
          }
          if (["top", "bottom"].includes(this.placement)) {
            scrollIntoView(nextTab, this.nav, "horizontal");
          }
          event.preventDefault();
        }
      }
    }
    findNextFocusableTab(currentIndex, direction) {
      let nextTab = null;
      const iterator = direction === "forward" ? 1 : -1;
      let nextIndex = currentIndex + iterator;
      while (currentIndex < this.tabs.length) {
        nextTab = this.tabs[nextIndex] || null;
        if (nextTab === null) {
          if (direction === "forward") {
            nextTab = this.focusableTabs[0];
          } else {
            nextTab = this.focusableTabs[this.focusableTabs.length - 1];
          }
          break;
        }
        if (!nextTab.disabled) {
          break;
        }
        nextIndex += iterator;
      }
      return nextTab;
    }
    handleScrollToStart() {
      this.nav.scroll({
        left: this.localize.dir() === "rtl" ? this.nav.scrollLeft + this.nav.clientWidth : this.nav.scrollLeft - this.nav.clientWidth,
        behavior: "smooth"
      });
    }
    handleScrollToEnd() {
      this.nav.scroll({
        left: this.localize.dir() === "rtl" ? this.nav.scrollLeft - this.nav.clientWidth : this.nav.scrollLeft + this.nav.clientWidth,
        behavior: "smooth"
      });
    }
    setActiveTab(tab, options) {
      options = {
        emitEvents: true,
        scrollBehavior: "auto",
        scroll: true,
        ...options
      };
      if (tab.closest("wa-tab-group") !== this) {
        return;
      }
      if (tab !== this.activeTab && !tab.disabled) {
        const previousTab = this.activeTab;
        this.active = tab.panel;
        this.activeTab = tab;
        this.tabs.forEach((el) => {
          el.active = el === this.activeTab;
          el.tabIndex = el === this.activeTab ? 0 : -1;
        });
        this.panels.forEach((el) => el.active = el.name === this.activeTab?.panel);
        if (["top", "bottom"].includes(this.placement) && options.scroll) {
          scrollIntoView(this.activeTab, this.nav, "horizontal", options.scrollBehavior);
        }
        if (options.emitEvents) {
          if (previousTab) {
            this.dispatchEvent(new WaTabHideEvent({ name: previousTab.panel }));
          }
          this.dispatchEvent(new WaTabShowEvent({ name: this.activeTab.panel }));
        }
      }
    }
    setAriaLabels() {
      this.tabs.forEach((tab) => {
        const panel = this.panels.find((el) => el.name === tab.panel);
        if (panel) {
          tab.setAttribute("aria-controls", panel.getAttribute("id"));
          panel.setAttribute("aria-labelledby", tab.getAttribute("id"));
        }
      });
    }
    // This stores tabs and panels so we can refer to a cache instead of calling querySelectorAll() multiple times.
    syncTabsAndPanels() {
      this.tabs = this.getAllTabs();
      this.focusableTabs = this.tabs.filter((el) => !el.disabled);
      this.panels = this.getAllPanels();
      this.setAriaLabels();
      this.updateComplete.then(() => this.updateScrollControls());
    }
    updateActiveTab() {
      const tab = this.tabs.find((el) => el.panel === this.active);
      if (tab) {
        this.setActiveTab(tab, { scrollBehavior: "smooth" });
      }
    }
    updateScrollControls() {
      if (this.withoutScrollControls) {
        this.hasScrollControls = false;
      } else {
        this.hasScrollControls = ["top", "bottom"].includes(this.placement) && this.nav.scrollWidth > this.nav.clientWidth + 1;
      }
    }
    render() {
      const isRtl = this.hasUpdated ? this.localize.dir() === "rtl" : this.dir === "rtl";
      return b2`
      <div
        part="base tab-group"
        class=${e7({
        "tab-group": true,
        "tab-group-top": this.placement === "top",
        "tab-group-bottom": this.placement === "bottom",
        "tab-group-start": this.placement === "start",
        "tab-group-end": this.placement === "end",
        "tab-group-has-scroll-controls": this.hasScrollControls
      })}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls ? b2`
                <wa-button
                  part="scroll-button scroll-button-start"
                  exportparts="base:scroll-button__base, button:scroll-button__button"
                  class="scroll-button scroll-button-start"
                  appearance="plain"
                  @click=${this.handleScrollToStart}
                >
                  <wa-icon
                    name=${isRtl ? "chevron-right" : "chevron-left"}
                    library="system"
                    variant="solid"
                    label=${this.localize.term("scrollToStart")}
                  ></wa-icon>
                </wa-button>
              ` : ""}

          <!-- We have a focus listener because in Firefox (and soon to be Chrome) overflow containers are focusable. -->
          <div class="nav" @focus=${() => this.activeTab?.focus({ preventScroll: true })}>
            <div part="tabs" class="tabs" role="tablist">
              <slot name="nav" @slotchange=${this.syncTabsAndPanels}></slot>
            </div>
          </div>

          ${this.hasScrollControls ? b2`
                <wa-button
                  part="scroll-button scroll-button-end"
                  class="scroll-button scroll-button-end"
                  exportparts="base:scroll-button__base, button:scroll-button__button"
                  appearance="plain"
                  @click=${this.handleScrollToEnd}
                >
                  <wa-icon
                    name=${isRtl ? "chevron-left" : "chevron-right"}
                    library="system"
                    variant="solid"
                    label=${this.localize.term("scrollToEnd")}
                  ></wa-icon>
                </wa-button>
              ` : ""}
        </div>

        <div part="body" class="body"><slot @slotchange=${this.syncTabsAndPanels}></slot></div>
      </div>
    `;
    }
  };
  WaTabGroup.css = tab_group_styles_default;
  __decorateClass([
    e5(".tab-group")
  ], WaTabGroup.prototype, "tabGroup", 2);
  __decorateClass([
    e5(".body slot")
  ], WaTabGroup.prototype, "defaultSlot", 2);
  __decorateClass([
    e5(".nav")
  ], WaTabGroup.prototype, "nav", 2);
  __decorateClass([
    r5()
  ], WaTabGroup.prototype, "hasScrollControls", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaTabGroup.prototype, "active", 2);
  __decorateClass([
    n4()
  ], WaTabGroup.prototype, "placement", 2);
  __decorateClass([
    n4()
  ], WaTabGroup.prototype, "activation", 2);
  __decorateClass([
    n4({ attribute: "without-scroll-controls", type: Boolean })
  ], WaTabGroup.prototype, "withoutScrollControls", 2);
  __decorateClass([
    watch("active")
  ], WaTabGroup.prototype, "updateActiveTab", 1);
  __decorateClass([
    watch("withoutScrollControls", { waitUntilFirstUpdate: true })
  ], WaTabGroup.prototype, "updateScrollControls", 1);
  WaTabGroup = __decorateClass([
    t3("wa-tab-group")
  ], WaTabGroup);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.WRIHAZWX.js
  var tab_panel_styles_default = i`
  :host {
    --padding: 0;

    display: none;
  }

  :host([active]) {
    display: block;
  }

  .tab-panel {
    display: block;
    padding: var(--padding);
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.PFTS3JFA.js
  var id = 0;
  var WaTabPanel = class extends WebAwesomeElement {
    constructor() {
      super(...arguments);
      this.attrId = ++id;
      this.componentId = `wa-tab-panel-${this.attrId}`;
      this.name = "";
      this.active = false;
      this.role = "tabpanel";
    }
    connectedCallback() {
      super.connectedCallback();
      this.id = (this.id || "").length > 0 ? this.id : this.componentId;
    }
    handleActiveChange() {
      this.setAttribute("aria-hidden", this.active ? "false" : "true");
    }
    render() {
      return b2`
      <div
        part="base tab-panel"
        class=${e7({
        "tab-panel": true,
        "tab-panel-active": this.active
      })}
      >
        <slot></slot>
      </div>
    `;
    }
  };
  WaTabPanel.css = tab_panel_styles_default;
  __decorateClass([
    n4({ reflect: true })
  ], WaTabPanel.prototype, "name", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaTabPanel.prototype, "active", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaTabPanel.prototype, "role", 2);
  __decorateClass([
    watch("active")
  ], WaTabPanel.prototype, "handleActiveChange", 1);
  WaTabPanel = __decorateClass([
    t3("wa-tab-panel")
  ], WaTabPanel);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.R2GHHEHL.js
  var tab_styles_default = i`
  :host {
    display: inline-block;
    color: var(--wa-color-neutral-on-quiet);
    font-weight: var(--wa-font-weight-action);
  }

  .tab {
    display: inline-flex;
    align-items: center;
    font: inherit;
    padding: 1em 1.5em;
    white-space: nowrap;
    user-select: none;
    -webkit-user-select: none;
    cursor: pointer;
    transition: color var(--wa-transition-fast) var(--wa-transition-easing);

    ::slotted(wa-icon:first-child) {
      margin-inline-end: 0.5em;
    }

    ::slotted(wa-icon:last-child) {
      margin-inline-start: 0.5em;
    }
  }

  @media (hover: hover) {
    :host(:hover:not([disabled])) .tab {
      color: currentColor;
    }
  }

  :host(:focus) {
    outline: transparent;
  }

  :host(:focus-visible) .tab {
    outline: var(--wa-focus-ring);
    outline-offset: calc(-1 * var(--wa-border-width-l) - var(--wa-focus-ring-offset));
  }

  :host([active]:not([disabled])) {
    color: var(--wa-color-brand-on-quiet);
  }

  :host([disabled]) .tab {
    opacity: 0.5;
    cursor: not-allowed;
  }

  @media (forced-colors: active) {
    :host([active]:not([disabled])) {
      outline: solid 1px transparent;
      outline-offset: -3px;
    }
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.4FOSDR4V.js
  var id2 = 0;
  var WaTab = class extends WebAwesomeElement {
    constructor() {
      super(...arguments);
      this.attrId = ++id2;
      this.componentId = `wa-tab-${this.attrId}`;
      this.panel = "";
      this.active = false;
      this.disabled = false;
      this.tabIndex = 0;
      this.slot = "nav";
      this.role = "tab";
    }
    handleActiveChange() {
      this.setAttribute("aria-selected", this.active ? "true" : "false");
    }
    handleDisabledChange() {
      this.setAttribute("aria-disabled", this.disabled ? "true" : "false");
      if (this.disabled && !this.active) {
        this.tabIndex = -1;
      } else {
        this.tabIndex = 0;
      }
    }
    render() {
      this.id = this.id?.length > 0 ? this.id : this.componentId;
      return b2`
      <div
        part="base tab"
        class=${e7({
        tab: true,
        "tab-active": this.active
      })}
      >
        <slot></slot>
      </div>
    `;
    }
  };
  WaTab.css = tab_styles_default;
  __decorateClass([
    e5(".tab")
  ], WaTab.prototype, "tab", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaTab.prototype, "panel", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaTab.prototype, "active", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaTab.prototype, "disabled", 2);
  __decorateClass([
    n4({ type: Number, reflect: true })
  ], WaTab.prototype, "tabIndex", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaTab.prototype, "slot", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaTab.prototype, "role", 2);
  __decorateClass([
    watch("active")
  ], WaTab.prototype, "handleActiveChange", 1);
  __decorateClass([
    watch("disabled")
  ], WaTab.prototype, "handleDisabledChange", 1);
  WaTab = __decorateClass([
    t3("wa-tab")
  ], WaTab);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.Q5SV6XNO.js
  var divider_styles_default = i`
  :host {
    --color: var(--wa-color-surface-border);
    --width: var(--wa-border-width-s);
    --spacing: var(--wa-space-m);
    --label-spacing: var(--wa-space-s);
    --label-offset: 0;
  }

  :host(:not([orientation='vertical'])) {
    display: block;
    border-top: solid var(--width) var(--color);
    margin: var(--spacing) 0;
  }

  :host([orientation='vertical']) {
    display: inline-block;
    height: 100%;
    border-inline-start: solid var(--width) var(--color);
    margin: 0 var(--spacing);
    min-block-size: 1lh;
  }

  /* With a label, the host's border gives way to two lines that flank the label */
  :host([with-label]) {
    align-items: center;
    gap: var(--label-spacing);
    border: none;
  }

  :host([with-label]:not([orientation='vertical'])) {
    display: flex;
  }

  :host([with-label][orientation='vertical']) {
    display: inline-flex;
    flex-direction: column;
  }

  :host([with-label])::before,
  :host([with-label])::after {
    content: '';
    flex: 1 1 0;
  }

  :host([with-label]:not([orientation='vertical']))::before,
  :host([with-label]:not([orientation='vertical']))::after {
    min-inline-size: 1em;
    border-top: solid var(--width) var(--color);
  }

  :host([with-label][orientation='vertical'])::before,
  :host([with-label][orientation='vertical'])::after {
    min-block-size: 1lh;
    border-inline-start: solid var(--width) var(--color);
  }

  :host([with-label][label-placement='start'])::before,
  :host([with-label][label-placement='end'])::after {
    flex: 0 0 var(--label-offset);
    min-inline-size: 0;
    min-block-size: 0;
  }

  :host(:not([with-label])) .label {
    display: none;
  }

  :host([with-label]) .label {
    display: inline-flex;
    align-items: center;
    gap: var(--wa-space-2xs);
    flex: 0 1 auto;
    color: var(--wa-color-text-quiet);
    font-size: var(--wa-font-size-s);
    line-height: var(--wa-line-height-condensed);
    text-align: center;
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.RB4C7JY5.js
  var WaDivider = class extends WebAwesomeElement {
    constructor() {
      super(...arguments);
      this.hasSlotController = new HasSlotController(this, "[default]");
      this.orientation = "horizontal";
      this.withLabel = false;
      this.labelPlacement = "center";
    }
    connectedCallback() {
      super.connectedCallback();
      this.setAttribute("role", "separator");
    }
    willUpdate(changedProperties) {
      this.withLabel = this.hasSlotController.test("[default]", "withLabel");
      super.willUpdate(changedProperties);
    }
    handleVerticalChange() {
      this.setAttribute("aria-orientation", this.orientation);
    }
    handleSlotChange() {
      if (this.internals) {
        this.internals.ariaLabel = this.textContent?.trim() || null;
      }
    }
    render() {
      return b2`
      <div part="label" class="label">
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `;
    }
  };
  WaDivider.css = divider_styles_default;
  __decorateClass([
    n4({ reflect: true })
  ], WaDivider.prototype, "orientation", 2);
  __decorateClass([
    n4({ attribute: "with-label", type: Boolean, reflect: true })
  ], WaDivider.prototype, "withLabel", 2);
  __decorateClass([
    n4({ attribute: "label-placement", reflect: true })
  ], WaDivider.prototype, "labelPlacement", 2);
  __decorateClass([
    watch("orientation")
  ], WaDivider.prototype, "handleVerticalChange", 1);
  WaDivider = __decorateClass([
    t3("wa-divider")
  ], WaDivider);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.2LXKNNNE.js
  var WaSelectEvent = class extends Event {
    constructor(detail) {
      super("wa-select", { bubbles: true, cancelable: true, composed: true });
      this.detail = detail;
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.XACHVULF.js
  var dropdown_styles_default = i`
  :host {
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);
    display: contents;
  }

  /* Pass through from dropdown to the popup */
  wa-popup {
    --show-duration: inherit;
    --hide-duration: inherit;
  }

  #menu {
    display: flex;
    flex-direction: column;
    width: max-content;
    margin: 0;
    padding: 0.25em;
    border: var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    background-color: var(--wa-color-surface-raised);
    box-shadow: var(--wa-shadow-m);
    color: var(--wa-color-text-normal);
    text-align: start;
    user-select: none;
    overflow: auto;
    overscroll-behavior: none;
    max-width: var(--auto-size-available-width) !important;
    max-height: var(--auto-size-available-height) !important;

    &.show {
      animation: show var(--show-duration) ease;
    }

    &.hide {
      animation: show var(--hide-duration) ease reverse;
    }

    ::slotted(h1),
    ::slotted(h2),
    ::slotted(h3),
    ::slotted(h4),
    ::slotted(h5),
    ::slotted(h6) {
      display: block !important;
      margin: 0.25em 0 !important;
      padding: 0.25em 0.75em !important;
      color: var(--wa-color-text-quiet);
      font-family: var(--wa-font-family-body) !important;
      font-weight: var(--wa-font-weight-semibold) !important;
      font-size: var(--wa-font-size-smaller) !important;
    }

    ::slotted(wa-divider) {
      --spacing: 0.25em; /* Component-specific, left as-is */
    }
  }

  wa-popup[data-current-placement^='top'] #menu {
    transform-origin: bottom;
  }

  wa-popup[data-current-placement^='bottom'] #menu {
    transform-origin: top;
  }

  wa-popup[data-current-placement^='left'] #menu {
    transform-origin: right;
  }

  wa-popup[data-current-placement^='right'] #menu {
    transform-origin: left;
  }

  wa-popup[data-current-placement='left-start'] #menu {
    transform-origin: right top;
  }

  wa-popup[data-current-placement='left-end'] #menu {
    transform-origin: right bottom;
  }

  wa-popup[data-current-placement='right-start'] #menu {
    transform-origin: left top;
  }

  wa-popup[data-current-placement='right-end'] #menu {
    transform-origin: left bottom;
  }

  @keyframes show {
    from {
      scale: 0.9;
      opacity: 0;
    }
    to {
      scale: 1;
      opacity: 1;
    }
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.DXTFJTZJ.js
  var openDropdowns = /* @__PURE__ */ new Set();
  var WaDropdown = class extends WebAwesomeElement {
    constructor() {
      super(...arguments);
      this.submenuCleanups = /* @__PURE__ */ new Map();
      this.localize = new LocalizeController2(this);
      this.userTypedQuery = "";
      this.openSubmenuStack = [];
      this.originalTrigger = null;
      this.open = false;
      this.size = "m";
      this.placement = "bottom-start";
      this.distance = 0;
      this.skidding = 0;
      this.handleDocumentKeyDown = (event) => {
        const isRtl = this.localize.dir() === "rtl";
        if (event.key === "Escape" && this.open && isTopDismissible(this)) {
          const trigger = this.getTrigger();
          event.preventDefault();
          event.stopPropagation();
          this.originalTrigger = trigger;
          this.open = false;
          return;
        }
        const activeElement = [...activeElements()].find((el) => el.localName === "wa-dropdown-item");
        const isFocusedOnItem = activeElement?.localName === "wa-dropdown-item";
        const currentSubmenuItem = this.getCurrentSubmenuItem();
        const isInSubmenu = !!currentSubmenuItem;
        const items = isInSubmenu ? this.getSubmenuItems(currentSubmenuItem) : this.getItems();
        const activeItem = items.find((item) => item === activeElement) ?? items.find((item) => item.active);
        const activeItemIndex = activeItem ? items.indexOf(activeItem) : -1;
        let itemToSelect;
        if (event.key === "ArrowUp") {
          event.preventDefault();
          event.stopPropagation();
          if (activeItemIndex > 0) {
            itemToSelect = items[activeItemIndex - 1];
          } else {
            itemToSelect = items[items.length - 1];
          }
        }
        if (event.key === "ArrowDown") {
          event.preventDefault();
          event.stopPropagation();
          if (activeItemIndex !== -1 && activeItemIndex < items.length - 1) {
            itemToSelect = items[activeItemIndex + 1];
          } else {
            itemToSelect = items[0];
          }
        }
        if (event.key === (isRtl ? "ArrowLeft" : "ArrowRight") && isFocusedOnItem && activeItem) {
          if (activeItem.hasSubmenu) {
            event.preventDefault();
            event.stopPropagation();
            activeItem.submenuOpen = true;
            this.addToSubmenuStack(activeItem);
            setTimeout(() => {
              const submenuItems = this.getSubmenuItems(activeItem);
              if (submenuItems.length > 0) {
                submenuItems.forEach((item, index) => item.active = index === 0);
                submenuItems[0].focus({ preventScroll: true });
              }
            }, 0);
            return;
          }
        }
        if (event.key === (isRtl ? "ArrowRight" : "ArrowLeft") && isInSubmenu) {
          event.preventDefault();
          event.stopPropagation();
          const removedItem = this.removeFromSubmenuStack();
          if (removedItem) {
            removedItem.submenuOpen = false;
            setTimeout(() => {
              removedItem.focus({ preventScroll: true });
              removedItem.active = true;
              const parentItems = removedItem.slot === "submenu" ? this.getSubmenuItems(removedItem.parentElement) : this.getItems();
              parentItems.forEach((item) => {
                if (item !== removedItem) {
                  item.active = false;
                }
              });
            }, 0);
          }
          return;
        }
        if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          event.stopPropagation();
          itemToSelect = event.key === "Home" ? items[0] : items[items.length - 1];
        }
        if (event.key === "Tab") {
          this.open = false;
        }
        if (event.key.length === 1 && !(event.metaKey || event.ctrlKey || event.altKey) && !(event.key === " " && this.userTypedQuery === "")) {
          clearTimeout(this.userTypedTimeout);
          this.userTypedTimeout = setTimeout(() => {
            this.userTypedQuery = "";
          }, 1e3);
          this.userTypedQuery += event.key;
          items.some((item) => {
            const label = (item.textContent || "").trim().toLowerCase();
            const selectionQuery = this.userTypedQuery.trim().toLowerCase();
            if (label.startsWith(selectionQuery)) {
              itemToSelect = item;
              return true;
            }
            return false;
          });
        }
        if (itemToSelect) {
          event.preventDefault();
          event.stopPropagation();
          items.forEach((item) => item.active = item === itemToSelect);
          itemToSelect.focus({ preventScroll: true });
          itemToSelect.scrollIntoView({ block: "nearest" });
          return;
        }
        if ((event.key === "Enter" || event.key === " " && this.userTypedQuery === "") && isFocusedOnItem && activeItem) {
          event.preventDefault();
          event.stopPropagation();
          if (activeItem.hasSubmenu) {
            activeItem.submenuOpen = true;
            this.addToSubmenuStack(activeItem);
            setTimeout(() => {
              const submenuItems = this.getSubmenuItems(activeItem);
              if (submenuItems.length > 0) {
                submenuItems.forEach((item, index) => item.active = index === 0);
                submenuItems[0].focus({ preventScroll: true });
              }
            }, 0);
          } else {
            this.makeSelection(activeItem, event);
          }
        }
      };
      this.handleDocumentPointerDown = (event) => {
        const path = event.composedPath();
        const isInDropdownHierarchy = path.some((el) => {
          if (el instanceof HTMLElement) {
            return el === this || el.closest('wa-dropdown, [part="submenu"]');
          }
          return false;
        });
        if (!isInDropdownHierarchy) {
          this.open = false;
        }
      };
      this.handleGlobalMouseMove = (event) => {
        const currentSubmenuItem = this.getCurrentSubmenuItem();
        if (!currentSubmenuItem?.submenuOpen || !currentSubmenuItem.submenuElement) return;
        const submenuRect = currentSubmenuItem.submenuElement.getBoundingClientRect();
        const isOnLeft = this.isSubmenuOnLeft(currentSubmenuItem);
        const submenuEdgeX = isOnLeft ? submenuRect.right : submenuRect.left;
        const constrainedX = isOnLeft ? Math.max(event.clientX, submenuEdgeX) : Math.min(event.clientX, submenuEdgeX);
        const constrainedY = Math.max(submenuRect.top, Math.min(event.clientY, submenuRect.bottom));
        currentSubmenuItem.submenuElement.style.setProperty("--safe-triangle-cursor-x", `${constrainedX}px`);
        currentSubmenuItem.submenuElement.style.setProperty("--safe-triangle-cursor-y", `${constrainedY}px`);
        const composedPath = event.composedPath();
        const submenuItemHovered = () => currentSubmenuItem.matches(":hover");
        const submenuElementHovered = () => Boolean(currentSubmenuItem.submenuElement?.matches(":hover"));
        const isOverItem = submenuItemHovered() || !!composedPath.find((el) => el === currentSubmenuItem);
        const isOverSubmenu = submenuElementHovered() || !!composedPath.find(
          (el) => el instanceof HTMLElement && el.closest('[part="submenu"]') === currentSubmenuItem.submenuElement
        );
        if (!isOverItem && !isOverSubmenu) {
          setTimeout(() => {
            if (!submenuItemHovered() && !submenuElementHovered()) {
              currentSubmenuItem.submenuOpen = false;
            }
          }, 100);
        }
      };
    }
    handleSizeChange() {
      warnDeprecatedSize(this.localName, this.size);
    }
    connectedCallback() {
      super.connectedCallback();
      if (this.hasUpdated && this.open) this.addOpenListeners();
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      clearInterval(this.userTypedTimeout);
      this.closeAllSubmenus();
      this.submenuCleanups.forEach((cleanup) => cleanup());
      this.submenuCleanups.clear();
      document.removeEventListener("mousemove", this.handleGlobalMouseMove);
      document.removeEventListener("keydown", this.handleDocumentKeyDown);
      document.removeEventListener("pointerdown", this.handleDocumentPointerDown);
      unregisterDismissible(this);
    }
    firstUpdated(changedProperties) {
      super.firstUpdated(changedProperties);
      this.syncAriaAttributes();
    }
    async updated(changedProperties) {
      if (changedProperties.has("open")) {
        const previousOpen = changedProperties.get("open");
        if (previousOpen === this.open) {
          return;
        }
        if (previousOpen === void 0 && this.open === false) {
          return;
        }
        this.customStates.set("open", this.open);
        if (this.open) {
          await this.showMenu();
        } else {
          await this.hideMenu();
        }
      }
      if (changedProperties.has("size")) {
        this.syncItemSizes();
      }
    }
    /** Gets all dropdown items slotted in the menu. */
    getItems(includeDisabled = false) {
      const items = (this.defaultSlot?.assignedElements({ flatten: true }) ?? []).filter(
        (el) => el.localName === "wa-dropdown-item"
      );
      return includeDisabled ? items : items.filter((item) => !item.disabled);
    }
    /** Gets all dropdown items in a specific submenu. */
    getSubmenuItems(parentItem, includeDisabled = false) {
      const submenuSlot = parentItem.shadowRoot?.querySelector('slot[name="submenu"]') || parentItem.querySelector('slot[name="submenu"]');
      if (!submenuSlot) {
        return [];
      }
      const items = submenuSlot.assignedElements({ flatten: true }).filter((el) => el.localName === "wa-dropdown-item");
      return includeDisabled ? items : items.filter((item) => !item.disabled);
    }
    /** Syncs item sizes with the dropdown's size property. */
    syncItemSizes() {
      const items = (this.defaultSlot?.assignedElements({ flatten: true }) ?? []).filter(
        (el) => el.localName === "wa-dropdown-item"
      );
      items.forEach((item) => item.size = this.size);
    }
    /** Handles the submenu navigation stack */
    addToSubmenuStack(item) {
      const index = this.openSubmenuStack.indexOf(item);
      if (index !== -1) {
        this.openSubmenuStack = this.openSubmenuStack.slice(0, index + 1);
      } else {
        this.openSubmenuStack.push(item);
      }
    }
    /** Removes the last item from the submenu stack */
    removeFromSubmenuStack() {
      return this.openSubmenuStack.pop();
    }
    /** Gets the current active submenu item */
    getCurrentSubmenuItem() {
      const index = this.openSubmenuStack.findIndex((item) => !item.submenuOpen || !item.isConnected);
      if (index !== -1) this.openSubmenuStack.splice(index).forEach((item) => item.submenuOpen = false);
      return this.openSubmenuStack[this.openSubmenuStack.length - 1];
    }
    /** Closes all submenus in the dropdown. */
    closeAllSubmenus() {
      const items = this.getItems(true);
      [...items, ...this.openSubmenuStack].forEach((item) => item.submenuOpen = false);
      this.openSubmenuStack = [];
    }
    /** Get the slotted trigger button, a <wa-button> or <button> element */
    getTrigger() {
      return this.querySelector('[slot="trigger"]');
    }
    /** Shows the dropdown menu. This should only be called from within updated(). */
    async showMenu() {
      const anchor = this.getTrigger();
      if (!anchor || !this.popup || !this.menu) return;
      const focused = [...activeElements()].pop();
      const showEvent = new WaShowEvent();
      this.dispatchEvent(showEvent);
      if (showEvent.defaultPrevented) {
        this.open = false;
        return;
      }
      if (this.popup.active && !this.menu.classList.contains("hide")) {
        return;
      }
      openDropdowns.forEach((dropdown) => dropdown.open = false);
      this.popup.active = true;
      this.open = true;
      this.addOpenListeners();
      this.syncAriaAttributes();
      this.menu.classList.remove("hide");
      const animation = animateWithClass(this.menu, "show");
      await this.popup.updateComplete;
      await new Promise((resolve) => requestAnimationFrame(() => resolve()));
      if (!this.open || !this.isConnected) return;
      const submenu = this.getCurrentSubmenuItem();
      const items = submenu ? this.getSubmenuItems(submenu) : this.getItems();
      const content = this.defaultSlot.assignedElements({ flatten: true });
      const activeEls = [...activeElements()];
      const focusedContent = activeEls.find(
        (element) => element instanceof HTMLElement && element.closest("wa-dropdown") === this && !element.matches(":disabled, [disabled]") && content.some((root) => root.contains(element))
      );
      if (focusedContent || activeEls.pop() === focused) {
        const initialItem = focusedContent ?? items[0];
        items.forEach((item) => item.active = item === initialItem);
        if (!focusedContent) {
          items[0]?.focus({ preventScroll: true });
        }
      }
      await animation;
      if (!this.open || !this.isConnected) return;
      this.dispatchEvent(new WaAfterShowEvent());
    }
    /** Hides the dropdown menu. This should only be called from within updated(). */
    async hideMenu() {
      if (!this.popup || !this.menu) return;
      const hideEvent = new WaHideEvent({ source: this });
      this.dispatchEvent(hideEvent);
      if (hideEvent.defaultPrevented) {
        this.open = true;
        this.originalTrigger = null;
        return;
      }
      this.closeAllSubmenus();
      const originalTrigger = this.originalTrigger;
      this.originalTrigger = null;
      this.open = false;
      openDropdowns.delete(this);
      unregisterDismissible(this);
      this.syncAriaAttributes();
      document.removeEventListener("keydown", this.handleDocumentKeyDown);
      document.removeEventListener("pointerdown", this.handleDocumentPointerDown);
      document.removeEventListener("mousemove", this.handleGlobalMouseMove);
      this.menu.classList.remove("show");
      await animateWithClass(this.menu, "hide");
      if (this.open) return;
      this.popup.active = this.open;
      this.dispatchEvent(new WaAfterHideEvent());
      originalTrigger?.focus({ preventScroll: true });
    }
    /** Adds the dropdown to the open dropdowns and dismissible stack and listens for document events. */
    addOpenListeners() {
      openDropdowns.add(this);
      registerDismissible(this);
      document.addEventListener("keydown", this.handleDocumentKeyDown);
      document.addEventListener("pointerdown", this.handleDocumentPointerDown);
      document.addEventListener("mousemove", this.handleGlobalMouseMove);
    }
    /** Handles clicks on the menu. */
    handleMenuClick(event) {
      const item = event.target.closest("wa-dropdown-item");
      if (!item || item.disabled) return;
      if (item.hasSubmenu) {
        if (!item.submenuOpen) {
          item.submenuOpen = true;
        }
        event.stopPropagation();
        return;
      }
      this.makeSelection(item, event);
    }
    /** Prepares dropdown items when they get added or removed */
    async handleMenuSlotChange() {
      const items = this.getItems(true);
      await Promise.all(items.map((item) => item.updateComplete));
      this.syncItemSizes();
      const hasCheckbox = items.some((item) => item.type === "checkbox");
      const hasSubmenu = items.some((item) => item.hasSubmenu);
      items.forEach((item, index) => {
        item.setAttribute("aria-posinset", String(index + 1));
        item.setAttribute("aria-setsize", String(items.length));
        item.active = index === 0;
        item.checkboxAdjacent = hasCheckbox;
        item.submenuAdjacent = hasSubmenu;
      });
    }
    /** Toggles the dropdown menu */
    handleTriggerClick() {
      this.open = !this.open;
    }
    /** Handles submenu opening events */
    handleSubmenuOpening(event) {
      const openingItem = event.detail.item;
      const path = event.composedPath();
      const branch = path.slice(0, path.indexOf(this)).filter((el) => el instanceof Element && el.localName === "wa-dropdown-item").reverse();
      if (!branch.every((item, index) => this.openSubmenuStack[index] === item)) {
        this.openSubmenuStack.filter((item) => !branch.includes(item)).forEach((item) => item.submenuOpen = false);
        this.openSubmenuStack = branch;
      }
      this.setupSubmenuPosition(openingItem);
      this.processSubmenuItems(openingItem);
    }
    /** Sets up submenu positioning with autoUpdate */
    setupSubmenuPosition(item) {
      if (!item.submenuElement) return;
      this.cleanupSubmenuPosition(item);
      const cleanup = autoUpdate(item, item.submenuElement, () => this.positionSubmenu(item));
      this.submenuCleanups.set(item, cleanup);
      const submenuSlot = item.submenuElement.querySelector('slot[name="submenu"]');
      if (submenuSlot) {
        submenuSlot.removeEventListener("slotchange", WaDropdown.handleSubmenuSlotChange);
        submenuSlot.addEventListener("slotchange", WaDropdown.handleSubmenuSlotChange);
        WaDropdown.handleSubmenuSlotChange({ target: submenuSlot });
      }
    }
    static handleSubmenuSlotChange(event) {
      const slot = event.target;
      if (!slot) return;
      const items = slot.assignedElements().filter((el) => el.localName === "wa-dropdown-item");
      if (items.length === 0) return;
      const hasSubmenuItems = items.some((item) => item.hasSubmenu);
      const hasCheckboxItems = items.some((item) => item.type === "checkbox");
      items.forEach((item) => {
        item.submenuAdjacent = hasSubmenuItems;
        item.checkboxAdjacent = hasCheckboxItems;
      });
    }
    processSubmenuItems(item) {
      if (!item.submenuElement) return;
      const submenuItems = this.getSubmenuItems(item, true);
      const hasSubmenuItems = submenuItems.some((subItem) => subItem.hasSubmenu);
      submenuItems.forEach((subItem) => {
        subItem.submenuAdjacent = hasSubmenuItems;
      });
    }
    /** Cleans up submenu positioning */
    cleanupSubmenuPosition(item) {
      const cleanup = this.submenuCleanups.get(item);
      if (cleanup) {
        cleanup();
        this.submenuCleanups.delete(item);
      }
    }
    /** Positions a submenu relative to its parent item */
    positionSubmenu(item) {
      if (!item.submenuElement) return;
      const isRtl = this.localize.dir() === "rtl";
      const placement = isRtl ? "left-start" : "right-start";
      computePosition2(item, item.submenuElement, {
        placement,
        middleware: [
          offset2({
            mainAxis: 0,
            crossAxis: -5
          }),
          flip2({
            fallbackStrategy: "bestFit"
          }),
          shift2({
            padding: 8,
            crossAxis: true
          })
        ]
      }).then(({ x: x2, y: y3, placement: placement2 }) => {
        item.submenuElement.setAttribute("data-placement", placement2);
        Object.assign(item.submenuElement.style, {
          left: `${x2}px`,
          top: `${y3}px`
        });
        this.updateSafeTriangleCoordinates(item);
      });
    }
    /** Whether the submenu opened on the left of its parent item, which happens in RTL or when it flips */
    isSubmenuOnLeft(item) {
      return item.submenuElement.getAttribute("data-placement")?.startsWith("left") ?? false;
    }
    /** Updates the safe triangle coordinates for a submenu */
    updateSafeTriangleCoordinates(item) {
      if (!item.submenuElement || !item.submenuOpen) return;
      const isKeyboardNavigation = document.activeElement?.matches(":focus-visible");
      if (isKeyboardNavigation) {
        item.submenuElement.style.setProperty("--safe-triangle-visible", "none");
        return;
      }
      item.submenuElement.style.setProperty("--safe-triangle-visible", "block");
      const submenuRect = item.submenuElement.getBoundingClientRect();
      const submenuEdgeX = this.isSubmenuOnLeft(item) ? submenuRect.right : submenuRect.left;
      item.submenuElement.style.setProperty("--safe-triangle-submenu-start-x", `${submenuEdgeX}px`);
      item.submenuElement.style.setProperty("--safe-triangle-submenu-start-y", `${submenuRect.top}px`);
      item.submenuElement.style.setProperty("--safe-triangle-submenu-end-x", `${submenuEdgeX}px`);
      item.submenuElement.style.setProperty("--safe-triangle-submenu-end-y", `${submenuRect.bottom}px`);
    }
    /** Makes a selection, emits the wa-select event, and closes the dropdown. */
    makeSelection(item, sourceEvent) {
      const trigger = this.getTrigger();
      if (item.disabled) {
        return;
      }
      if (item.type === "checkbox") {
        item.checked = !item.checked;
      }
      const selectEvent = new WaSelectEvent({ item });
      this.dispatchEvent(selectEvent);
      if (!selectEvent.defaultPrevented) {
        item.navigate(sourceEvent);
        this.open = false;
        trigger?.focus({ preventScroll: true });
      }
    }
    /** Syncs aria attributes on the slotted trigger element and the menu based on the dropdown's current state */
    async syncAriaAttributes() {
      const trigger = this.getTrigger();
      let nativeButton;
      if (!trigger) {
        return;
      }
      if (trigger.localName === "wa-button") {
        await customElements.whenDefined("wa-button");
        await trigger.updateComplete;
        nativeButton = trigger.shadowRoot.querySelector('[part~="button"]');
      } else {
        nativeButton = trigger;
      }
      if (!nativeButton.hasAttribute("id")) {
        nativeButton.setAttribute("id", uniqueId("wa-dropdown-trigger-"));
      }
      nativeButton.setAttribute("aria-haspopup", "menu");
      nativeButton.setAttribute("aria-expanded", this.open ? "true" : "false");
      this.menu?.setAttribute("aria-expanded", "false");
    }
    render() {
      let active = this.didSSR && !this.hasUpdated ? this.open : this.popup?.active;
      return b2`
      <wa-popup
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        ?active=${active}
        flip
        flip-fallback-strategy="best-fit"
        shift
        shift-padding="10"
        auto-size="both"
        auto-size-padding="10"
      >
        <slot
          name="trigger"
          slot="anchor"
          @click=${this.handleTriggerClick}
          @slotchange=${this.syncAriaAttributes}
        ></slot>
        <div
          id="menu"
          part="menu"
          role="menu"
          tabindex="-1"
          aria-orientation="vertical"
          @click=${this.handleMenuClick}
          @submenu-opening=${this.handleSubmenuOpening}
        >
          <slot @slotchange=${this.handleMenuSlotChange}></slot>
        </div>
      </wa-popup>
    `;
    }
  };
  WaDropdown.css = [size_styles_default, dropdown_styles_default];
  __decorateClass([
    e5("slot:not([name])")
  ], WaDropdown.prototype, "defaultSlot", 2);
  __decorateClass([
    e5("#menu")
  ], WaDropdown.prototype, "menu", 2);
  __decorateClass([
    e5("wa-popup")
  ], WaDropdown.prototype, "popup", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaDropdown.prototype, "open", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaDropdown.prototype, "size", 2);
  __decorateClass([
    watch("size")
  ], WaDropdown.prototype, "handleSizeChange", 1);
  __decorateClass([
    n4({ reflect: true })
  ], WaDropdown.prototype, "placement", 2);
  __decorateClass([
    n4({ type: Number })
  ], WaDropdown.prototype, "distance", 2);
  __decorateClass([
    n4({ type: Number })
  ], WaDropdown.prototype, "skidding", 2);
  WaDropdown = __decorateClass([
    t3("wa-dropdown")
  ], WaDropdown);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.GHVTQNR4.js
  var dropdown_item_styles_default = i`
  :host {
    display: flex;
    position: relative;
    align-items: center;
    padding: 0.5em 1em;
    border-radius: var(--wa-border-radius-s);
    isolation: isolate;
    color: var(--wa-color-text-normal);
    line-height: var(--wa-line-height-condensed);
    cursor: pointer;
    transition:
      var(--wa-transition-fast) background-color var(--wa-transition-easing),
      var(--wa-transition-fast) color var(--wa-transition-easing);
  }

  @media (hover: hover) {
    :host(:hover:not(:state(disabled))) {
      background-color: var(--wa-color-neutral-fill-normal);
    }
  }

  :host(:state(submenu-open)) {
    background-color: var(--wa-color-neutral-fill-normal);
  }

  :host(:focus-visible) {
    z-index: 1;
    outline: var(--wa-focus-ring);
    background-color: var(--wa-color-neutral-fill-normal);
  }

  :host(:state(disabled)),
  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Danger variant */
  :host([variant='danger']),
  :host([variant='danger']) #details {
    color: var(--wa-color-danger-on-quiet);
  }

  @media (hover: hover) {
    :host([variant='danger']:hover) {
      background-color: var(--wa-color-danger-fill-normal);
      color: var(--wa-color-danger-on-normal);
    }
  }

  :host([variant='danger']:state(submenu-open)),
  :host([variant='danger']:focus-visible) {
    background-color: var(--wa-color-danger-fill-normal);
    color: var(--wa-color-danger-on-normal);
  }

  :host([checkbox-adjacent]) {
    padding-inline-start: 2em;
  }

  /* Only add padding when item actually has a submenu */
  :host([submenu-adjacent]:not(:state(has-submenu))) #details {
    padding-inline-end: 0;
  }

  :host(:state(has-submenu)[submenu-adjacent]) #details {
    padding-inline-end: 1.75em;
  }

  /* The link only exists to be clicked programmatically. */
  #link {
    display: none;
  }

  /* The start margin cancels the check's width (1.25em) and end margin, so checked and unchecked items line up */
  #check {
    visibility: hidden;
    margin-inline-start: -1.75em;
    margin-inline-end: 0.5em;
    font-size: var(--wa-font-size-smaller);
  }

  :host(:state(checked)) #check {
    visibility: visible;
  }

  #icon ::slotted(*) {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    margin-inline-end: 0.75em !important;
    font-size: var(--wa-font-size-smaller);
  }

  #label {
    flex: 1 1 auto;
    min-width: 0;
  }

  #details {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: end;
    color: var(--wa-color-text-quiet);
    font-size: var(--wa-font-size-smaller) !important;
  }

  #details ::slotted(*) {
    margin-inline-start: 2em !important;
  }

  /* Submenu indicator icon */
  #submenu-indicator {
    position: absolute;
    inset-inline-end: 1em;
    color: var(--wa-color-neutral-on-quiet);
    font-size: var(--wa-font-size-smaller);
  }

  /* Flip chevron icon when RTL */
  :host(:dir(rtl)) #submenu-indicator {
    transform: scaleX(-1);
  }

  /* Submenu styles */
  #submenu {
    display: flex;
    z-index: 10;
    position: absolute;
    top: 0;
    left: 0;
    flex-direction: column;
    width: max-content;
    margin: 0;
    padding: 0.25em;
    border: var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    background-color: var(--wa-color-surface-raised);
    box-shadow: var(--wa-shadow-m);
    color: var(--wa-color-text-normal);
    text-align: start;
    user-select: none;

    /* Override default popover styles */
    &[popover] {
      margin: 0;
      inset: auto;
      padding: 0.25em;
      overflow: visible;
      border-radius: var(--wa-border-radius-m);
    }

    &.show {
      animation: submenu-show var(--show-duration, var(--wa-transition-fast)) ease;
    }

    &.hide {
      animation: submenu-show var(--hide-duration, var(--wa-transition-fast)) ease reverse;
    }

    /* Submenu placement transform origins */
    &[data-placement^='top'] {
      transform-origin: bottom;
    }

    &[data-placement^='bottom'] {
      transform-origin: top;
    }

    &[data-placement^='left'] {
      transform-origin: right;
    }

    &[data-placement^='right'] {
      transform-origin: left;
    }

    &[data-placement='left-start'] {
      transform-origin: right top;
    }

    &[data-placement='left-end'] {
      transform-origin: right bottom;
    }

    &[data-placement='right-start'] {
      transform-origin: left top;
    }

    &[data-placement='right-end'] {
      transform-origin: left bottom;
    }

    /* Safe triangle styling */
    &::before {
      display: none;
      z-index: 9;
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      background-color: transparent;
      content: '';
      clip-path: polygon(
        var(--safe-triangle-cursor-x, 0) var(--safe-triangle-cursor-y, 0),
        var(--safe-triangle-submenu-start-x, 0) var(--safe-triangle-submenu-start-y, 0),
        var(--safe-triangle-submenu-end-x, 0) var(--safe-triangle-submenu-end-y, 0)
      );
      pointer-events: auto; /* Enable mouse events on the triangle */
    }

    &[data-visible]::before {
      display: block;
    }
  }

  ::slotted(wa-dropdown-item) {
    font-size: inherit;
  }

  ::slotted(wa-divider) {
    --spacing: 0.25em;
  }

  @keyframes submenu-show {
    from {
      scale: 0.9;
      opacity: 0;
    }
    to {
      scale: 1;
      opacity: 1;
    }
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.O2UJEIYG.js
  var WaDropdownItem = class extends WebAwesomeElement {
    constructor() {
      super(...arguments);
      this.hasSlotController = new HasSlotController(this, "[default]", "start", "end");
      this.active = false;
      this.variant = "default";
      this.size = "m";
      this.checkboxAdjacent = false;
      this.submenuAdjacent = false;
      this.type = "normal";
      this.checked = false;
      this.disabled = false;
      this.submenuOpen = false;
      this.hasSubmenu = false;
      this.handleSlotChange = () => {
        this.hasSubmenu = this.hasSlotController.test("submenu");
        this.updateHasSubmenuState();
        if (this.hasSubmenu) {
          this.setAttribute("aria-haspopup", "menu");
          this.setAttribute("aria-expanded", this.submenuOpen ? "true" : "false");
        } else {
          this.removeAttribute("aria-haspopup");
          this.removeAttribute("aria-expanded");
        }
      };
      this.handleHostClick = (event) => {
        if (this.disabled) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      };
      this.handleClick = (event) => {
        if (this.disabled) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      };
      this.handlePointerEnter = (event) => {
        if (event.pointerType === "mouse" && this.hasSubmenu && !this.disabled) {
          this.notifyParentOfOpening();
          this.submenuOpen = true;
        }
      };
    }
    handleSizeChange() {
      warnDeprecatedSize(this.localName, this.size);
    }
    connectedCallback() {
      super.connectedCallback();
      this.addEventListener?.("click", this.handleHostClick);
      this.addEventListener?.("pointerenter", this.handlePointerEnter);
      this.shadowRoot?.addEventListener?.("click", this.handleClick, { capture: true });
      this.shadowRoot?.addEventListener?.("slotchange", this.handleSlotChange);
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      this.closeSubmenu();
      this.removeEventListener?.("click", this.handleHostClick);
      this.removeEventListener?.("pointerenter", this.handlePointerEnter);
      this.shadowRoot?.removeEventListener?.("click", this.handleClick, { capture: true });
      this.shadowRoot?.removeEventListener?.("slotchange", this.handleSlotChange);
    }
    firstUpdated(changedProperties) {
      super.firstUpdated(changedProperties);
      this.setAttribute("tabindex", "-1");
      this.hasSubmenu = this.hasSlotController.test("submenu");
      this.updateHasSubmenuState();
    }
    updated(changedProperties) {
      if (changedProperties.has("active")) {
        this.setAttribute("tabindex", this.active ? "0" : "-1");
        this.customStates.set("active", this.active);
      }
      if (changedProperties.has("checked")) {
        if (this.type === "checkbox") {
          this.setAttribute("aria-checked", this.checked ? "true" : "false");
        } else {
          this.removeAttribute("aria-checked");
        }
        this.customStates.set("checked", this.checked);
      }
      if (changedProperties.has("disabled")) {
        this.setAttribute("aria-disabled", this.disabled ? "true" : "false");
        this.customStates.set("disabled", this.disabled);
      }
      if (changedProperties.has("type")) {
        if (this.type === "checkbox") {
          this.setAttribute("role", "menuitemcheckbox");
          this.setAttribute("aria-checked", this.checked ? "true" : "false");
        } else {
          this.setAttribute("role", "menuitem");
          this.removeAttribute("aria-checked");
        }
      }
      if (changedProperties.has("href") || changedProperties.has("hasSubmenu")) {
        this.customStates.set("link", this.isLink());
      }
      if (changedProperties.has("submenuOpen")) {
        this.customStates.set("submenu-open", this.submenuOpen);
        if (this.submenuOpen) {
          this.openSubmenu();
        } else {
          this.closeSubmenu();
        }
      }
    }
    /** Update the has-submenu custom state */
    updateHasSubmenuState() {
      this.customStates.set("has-submenu", this.hasSubmenu);
    }
    /** Opens the submenu. */
    async openSubmenu() {
      const submenu = this.submenuElement;
      if (!this.hasSubmenu || !submenu || !this.isConnected) return;
      this.notifyParentOfOpening();
      submenu.classList.remove("hide");
      submenu.showPopover?.();
      submenu.hidden = false;
      submenu.setAttribute("data-visible", "");
      this.submenuOpen = true;
      this.setAttribute("aria-expanded", "true");
      await animateWithClass(submenu, "show");
      if (!this.submenuOpen) return;
      setTimeout(() => {
        if (this.closest("wa-dropdown-item:not([submenuopen])") || this.hasFocusInSubmenu()) return;
        const items = this.getSubmenuItems();
        if (items.length > 0) {
          items.forEach((item, index) => item.active = index === 0);
          items[0].focus({ preventScroll: true });
        }
      }, 0);
    }
    /** Notifies the parent dropdown that this item is opening its submenu */
    notifyParentOfOpening() {
      const event = new CustomEvent("submenu-opening", {
        bubbles: true,
        composed: true,
        detail: { item: this }
      });
      this.dispatchEvent(event);
      const parent = this.parentElement;
      if (parent) {
        const siblings = [...parent.children].filter(
          (el) => el !== this && el.localName === "wa-dropdown-item" && el.getAttribute("slot") === this.getAttribute("slot") && el.submenuOpen
        );
        siblings.forEach((sibling) => {
          sibling.submenuOpen = false;
        });
      }
    }
    /** Closes the submenu. */
    async closeSubmenu() {
      const submenu = this.submenuElement;
      if (!this.hasSubmenu || !submenu) return;
      this.submenuOpen = false;
      this.setAttribute("aria-expanded", "false");
      if (this.hasFocusInSubmenu()) {
        this.focus({ preventScroll: true });
      }
      if (!submenu.hidden) {
        await animateWithClass(submenu, "hide");
        if (!this.submenuOpen) {
          submenu.hidden = true;
          submenu.removeAttribute("data-visible");
          if (submenu.isConnected) submenu.hidePopover?.();
        }
      }
    }
    /**
     * Whether focus is on one of this item's submenu items, including items forwarded through a slot, or on anything
     * inside them, such as a nested submenu. Other light DOM children of this item don't count.
     */
    hasFocusInSubmenu() {
      return this.getSubmenuItems().some(
        (item) => item.contains(item.getRootNode().activeElement)
      );
    }
    /** Determines whether the item navigates when selected. Items with submenus never navigate. */
    isLink() {
      return Boolean(this.href) && !this.hasSubmenu;
    }
    /**
     * @internal Navigates to the item's `href` by clicking the hidden link in the shadow root. The event that triggered
     * the selection is passed along so modifier keys, such as pressing Command or Control to open a new tab, are honored.
     * Note that Safari ignores modifier keys on synthetic clicks.
     */
    navigate(sourceEvent) {
      const link = this.linkElement;
      if (!this.isLink() || this.disabled || !link) {
        return;
      }
      let handled = false;
      const dispatchClick = () => {
        if (handled) return;
        handled = true;
        if (sourceEvent?.type) {
          window.removeEventListener(sourceEvent.type, handleWindowEvent);
        }
        if (sourceEvent instanceof MouseEvent && sourceEvent.defaultPrevented) {
          return;
        }
        link.dispatchEvent(
          new MouseEvent("click", {
            bubbles: false,
            cancelable: true,
            composed: false,
            altKey: sourceEvent?.altKey ?? false,
            ctrlKey: sourceEvent?.ctrlKey ?? false,
            metaKey: sourceEvent?.metaKey ?? false,
            shiftKey: sourceEvent?.shiftKey ?? false
          })
        );
      };
      const handleWindowEvent = (event) => {
        if (event === sourceEvent) dispatchClick();
      };
      if (!sourceEvent || !sourceEvent.bubbles || sourceEvent.eventPhase === Event.NONE) {
        dispatchClick();
        return;
      }
      window.addEventListener(sourceEvent.type, handleWindowEvent);
      setTimeout(dispatchClick);
    }
    /** Gets all dropdown items in the submenu. */
    getSubmenuItems() {
      const slot = this.submenuElement?.querySelector('slot[name="submenu"]');
      return (slot?.assignedElements({ flatten: true }) ?? []).filter(
        (element) => element.localName === "wa-dropdown-item" && !element.disabled
      );
    }
    render() {
      return b2`
      ${this.href ? b2`
            <a
              id="link"
              href=${this.href}
              target=${o7(this.target)}
              rel=${o7(this.rel)}
              download=${o7(this.download)}
              tabindex="-1"
              aria-hidden="true"
            ></a>
          ` : ""}
      ${this.type === "checkbox" ? b2`
            <wa-icon
              id="check"
              part="checkmark"
              exportparts="svg:checkmark__svg"
              library="system"
              name="check"
            ></wa-icon>
          ` : ""}

      <span id="icon" part="icon">
        <slot name="icon"></slot>
      </span>

      <span id="label" part="label">
        <slot></slot>
      </span>

      <span id="details" part="details">
        <slot name="details"></slot>
      </span>

      ${this.hasSubmenu ? b2`
            <wa-icon
              id="submenu-indicator"
              part="submenu-icon"
              exportparts="svg:submenu-icon__svg"
              library="system"
              name="chevron-right"
            ></wa-icon>
          ` : ""}
      ${this.hasSubmenu ? b2`
            <div
              id="submenu"
              part="submenu"
              popover="manual"
              role="menu"
              tabindex="-1"
              aria-orientation="vertical"
              hidden
            >
              <slot name="submenu"></slot>
            </div>
          ` : b2`<slot name="submenu" hidden></slot>`}
    `;
    }
  };
  WaDropdownItem.css = dropdown_item_styles_default;
  __decorateClass([
    e5("#submenu")
  ], WaDropdownItem.prototype, "submenuElement", 2);
  __decorateClass([
    e5("#link")
  ], WaDropdownItem.prototype, "linkElement", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaDropdownItem.prototype, "active", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaDropdownItem.prototype, "variant", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaDropdownItem.prototype, "size", 2);
  __decorateClass([
    watch("size")
  ], WaDropdownItem.prototype, "handleSizeChange", 1);
  __decorateClass([
    n4({ attribute: "checkbox-adjacent", type: Boolean, reflect: true })
  ], WaDropdownItem.prototype, "checkboxAdjacent", 2);
  __decorateClass([
    n4({ attribute: "submenu-adjacent", type: Boolean, reflect: true })
  ], WaDropdownItem.prototype, "submenuAdjacent", 2);
  __decorateClass([
    n4()
  ], WaDropdownItem.prototype, "value", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaDropdownItem.prototype, "type", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaDropdownItem.prototype, "checked", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaDropdownItem.prototype, "disabled", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaDropdownItem.prototype, "submenuOpen", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaDropdownItem.prototype, "href", 2);
  __decorateClass([
    n4()
  ], WaDropdownItem.prototype, "target", 2);
  __decorateClass([
    n4()
  ], WaDropdownItem.prototype, "rel", 2);
  __decorateClass([
    n4()
  ], WaDropdownItem.prototype, "download", 2);
  __decorateClass([
    r5()
  ], WaDropdownItem.prototype, "hasSubmenu", 2);
  WaDropdownItem = __decorateClass([
    t3("wa-dropdown-item")
  ], WaDropdownItem);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.UBRX6U4K.js
  var select_styles_default = i`
  :host {
    --tag-max-size: 10ch;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);
  }

  /* Add ellipses to multi select options */
  :host wa-tag::part(content) {
    display: initial;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    max-width: var(--tag-max-size);
  }

  :host .disabled [part~='combobox'] {
    opacity: 0.5;
    cursor: not-allowed;
    outline: none;
  }

  :host .enabled:is(.open, :focus-within) [part~='combobox'] {
    outline-color: var(--wa-color-focus);
  }

  /** The popup */
  .select {
    flex: 1 1 auto;
    display: inline-flex;
    width: 100%;
    position: relative;
    vertical-align: middle;

    /* Pass through from select to the popup */
    --show-duration: inherit;
    --hide-duration: inherit;

    &::part(popup) {
      z-index: 900;
    }

    &[data-current-placement^='top']::part(popup) {
      transform-origin: bottom;
    }

    &[data-current-placement^='bottom']::part(popup) {
      transform-origin: top;
    }
  }

  /* Combobox */
  .combobox {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    align-items: center;
    justify-content: start;

    min-height: var(--wa-form-control-height);

    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    color: var(--wa-form-control-value-color);
    cursor: pointer;
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    overflow: hidden;
    padding: 0 var(--wa-form-control-padding-inline);
    position: relative;
    vertical-align: middle;
    transition:
      background-color var(--wa-transition-normal),
      border-color var(--wa-transition-normal),
      outline-color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    /* Pills */
    :host([pill]) & {
      border-radius: var(--wa-border-radius-pill);
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .combobox {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  .display-input {
    position: relative;
    width: 100%;
    font: inherit;
    border: none;
    background: none;
    line-height: var(--wa-form-control-value-line-height);
    color: var(--wa-form-control-value-color);
    /* The input is readonly, so Chrome would otherwise draw a text caret while it has focus. */
    caret-color: transparent;
    cursor: inherit;
    overflow: hidden;
    padding: 0;
    margin: 0;
    -webkit-appearance: none;

    &:focus {
      outline: none;
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
    }
  }

  /*
   * Tags can be any content, so check for a non-empty container rather than wa-tag. has-selection forces a restyle
   * when the selection changes, since WebKit doesn't re-evaluate :has(:not(:empty)) when tags are cleared.
   */
  .select.multiple.has-selection {
    --_padding-with-tags: calc(var(--wa-form-control-height) * 0.1 - var(--wa-form-control-border-width));

    & .combobox:has(.tags:not(:empty)) {
      padding-block: var(--_padding-with-tags);
      padding-inline-start: var(--_padding-with-tags);
    }
  }

  /* Visually hide the display input when multiple is enabled */
  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .display-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  .value-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    padding: 0;
    margin: 0;
  }

  .tags {
    display: flex;
    flex: 1;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25em;

    /* Nested inside the box, so a step down from the box's radius */
    & wa-tag:not([pill]) {
      border-radius: var(--wa-border-radius-s);
    }

    .disabled & {
      cursor: not-allowed !important;
    }
  }

  /* Start and End */

  .start,
  .end {
    flex: 0;
    display: inline-flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
  }

  .end::slotted(*) {
    margin-inline-start: var(--wa-form-control-padding-inline);
  }

  .start::slotted(*) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .start::slotted(*) {
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - var(--_padding-with-tags));
  }

  /* Clear button */
  [part~='clear-button'] {
    flex: 0 0 auto;
    display: inline-flex;
    align-self: stretch;
    align-items: center;
    justify-content: center;
    inline-size: 1.5em;
    font-size: inherit;
    color: var(--wa-color-neutral-on-quiet);
    border: none;
    background: none;
    padding: 0;
    transition: color var(--wa-transition-normal);
    cursor: pointer;
    /* The box is wider than the glyph, so overhang half that growth on each side. Keeps the glyph
       on the same trailing axis as the segmented-field pickers' clear buttons. */
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - 0.125em);
    margin-inline-end: -0.125em;

    &:focus {
      outline: none;
    }

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:active {
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
    }
  }

  /* Expand icon */
  .expand-icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
    transition: rotate var(--wa-transition-slow) var(--wa-transition-easing);
    rotate: 0deg;
    margin-inline-start: var(--wa-form-control-padding-inline);

    .open & {
      rotate: -180deg;
    }
  }

  /* Listbox */
  .listbox {
    display: block;
    position: relative;
    font: inherit;
    box-shadow: var(--wa-shadow-m);
    background: var(--wa-color-surface-raised);
    border-color: var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    padding: 0.25em;
    overflow: auto;
    overscroll-behavior: none;

    /* Make sure it adheres to the popup's auto size */
    max-width: var(--auto-size-available-width);
    max-height: var(--auto-size-available-height);

    &::slotted(wa-divider) {
      --spacing: 0.5em;
    }
  }

  /* Space options with half the listbox's padding */
  .listbox slot:not([name]) {
    display: flex;
    flex-direction: column;
    gap: 0.125em;
  }

  slot:not([name])::slotted(small) {
    display: block;
    font-size: var(--wa-font-size-smaller);
    font-weight: var(--wa-font-weight-semibold);
    color: var(--wa-color-text-quiet);
    padding-block: 0.5em;
    padding-inline: 2.25em;
  }
`;

  // node_modules/lit-html/directives/unsafe-html.js
  var e9 = class extends i5 {
    constructor(i9) {
      if (super(i9), this.it = A, i9.type !== t5.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
    }
    render(r8) {
      if (r8 === A || null == r8) return this._t = void 0, this.it = r8;
      if (r8 === E) return r8;
      if ("string" != typeof r8) throw Error(this.constructor.directiveName + "() called with a non-string value");
      if (r8 === this.it) return this._t;
      this.it = r8;
      const s4 = [r8];
      return s4.raw = s4, this._t = { _$litType$: this.constructor.resultType, strings: s4, values: [] };
    }
  };
  e9.directiveName = "unsafeHTML", e9.resultType = 1;
  var o10 = e6(e9);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.FATQNETP.js
  var WaSelect = class extends WebAwesomeFormAssociatedElement {
    constructor() {
      super(...arguments);
      this.assumeInteractionOn = ["blur", "input"];
      this.cachedOptions = null;
      this.hasSlotController = new HasSlotController(this, "hint", "label");
      this.localize = new LocalizeController2(this);
      this.selectionOrder = /* @__PURE__ */ new Map();
      this.typeToSelectString = "";
      this.slotChangePending = false;
      this.openTransition = { open: false };
      this.displayLabel = "";
      this.selectedOptions = [];
      this.name = "";
      this._defaultValue = null;
      this.size = "m";
      this.placeholder = "";
      this.multiple = false;
      this.maxOptionsVisible = 3;
      this.disabled = false;
      this.withClear = false;
      this.open = false;
      this.appearance = "outlined";
      this.pill = false;
      this.label = "";
      this.placement = "bottom";
      this.hint = "";
      this.withLabel = false;
      this.withHint = false;
      this.required = false;
      this.getTag = (option) => {
        return b2`
        <wa-tag
          part="tag"
          exportparts="
            content:tag__content,
            remove-button:tag__remove-button,
            remove-button__base:tag__remove-button__base,
            remove-button__button:tag__remove-button__button
          "
          ?pill=${this.pill}
          size=${this.size}
          with-remove
          data-value=${option.value}
          @wa-remove=${(event) => this.handleTagRemove(event, option)}
        >
          ${option.label}
        </wa-tag>
      `;
      };
      this.handleDocumentFocusIn = (event) => {
        const path = event.composedPath();
        if (this && !path.includes(this)) {
          this.hide();
        }
      };
      this.handleDocumentKeyDown = (event) => {
        const target = event.target;
        const isClearButton = target.closest('[part~="clear-button"]') !== null;
        const isButton = target.closest("wa-button") !== null;
        if (this.disabled) {
          return;
        }
        if (isClearButton || isButton) {
          return;
        }
        if (event.key === "Escape" && this.open && isTopDismissible(this)) {
          event.preventDefault();
          event.stopPropagation();
          this.hide();
          this.displayInput.focus({ preventScroll: true });
        }
        if (event.key === "Enter" || event.key === " " && this.typeToSelectString === "") {
          event.preventDefault();
          event.stopImmediatePropagation();
          if (!this.open) {
            this.show();
            return;
          }
          if (this.currentOption && !this.currentOption.disabled) {
            this.valueHasChanged = true;
            this.hasInteracted = true;
            if (this.multiple) {
              this.toggleOptionSelection(this.currentOption);
            } else {
              this.setSelectedOptions(this.currentOption);
            }
            this.updateComplete.then(() => {
              this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
              this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
            });
            if (!this.multiple) {
              this.hide();
              this.displayInput.focus({ preventScroll: true });
            }
          }
          return;
        }
        if (["ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) {
          const allOptions = this.getAllOptions();
          const currentIndex = allOptions.indexOf(this.currentOption);
          let newIndex = Math.max(0, currentIndex);
          event.preventDefault();
          if (!this.open) {
            this.show();
            if (this.currentOption) {
              return;
            }
          }
          if (event.key === "ArrowDown") {
            newIndex = currentIndex + 1;
            if (newIndex > allOptions.length - 1) newIndex = 0;
          } else if (event.key === "ArrowUp") {
            newIndex = currentIndex - 1;
            if (newIndex < 0) newIndex = allOptions.length - 1;
          } else if (event.key === "Home") {
            newIndex = 0;
          } else if (event.key === "End") {
            newIndex = allOptions.length - 1;
          }
          this.setCurrentOption(allOptions[newIndex]);
        }
        if (event.key?.length === 1 || event.key === "Backspace") {
          const allOptions = this.getAllOptions();
          if (event.metaKey || event.ctrlKey || event.altKey) {
            return;
          }
          if (!this.open) {
            if (event.key === "Backspace") {
              return;
            }
            this.show();
          }
          event.stopPropagation();
          event.preventDefault();
          clearTimeout(this.typeToSelectTimeout);
          this.typeToSelectTimeout = window.setTimeout(() => this.typeToSelectString = "", 1e3);
          if (event.key === "Backspace") {
            this.typeToSelectString = this.typeToSelectString.slice(0, -1);
          } else {
            this.typeToSelectString += event.key.toLowerCase();
          }
          for (const option of allOptions) {
            const label = option.label.toLowerCase();
            if (label.startsWith(this.typeToSelectString)) {
              this.setCurrentOption(option);
              break;
            }
          }
        }
      };
      this.handleDocumentMouseDown = (event) => {
        const path = event.composedPath();
        if (this && !path.includes(this)) {
          this.hide();
        }
      };
    }
    static get validators() {
      const validators = o5 ? [] : [
        RequiredValidator({
          validationElement: Object.assign(document.createElement("select"), { required: true })
        })
      ];
      return [...super.validators, ...validators];
    }
    /** @internal Where to anchor native constraint validation */
    get validationTarget() {
      return this.valueInput;
    }
    set defaultValue(val) {
      this._defaultValue = this.convertDefaultValue(val);
    }
    get defaultValue() {
      return this.convertDefaultValue(this._defaultValue);
    }
    rawValuesEqual(a4, b3) {
      if (a4 == null && b3 == null) return true;
      if (a4 == null || b3 == null) return false;
      if (a4.length !== b3.length) return false;
      return a4.every((v2, i9) => v2 === b3[i9]);
    }
    /**
     * @private
     * A converter for defaultValue from array to string if its multiple. Also fixes some hydration issues.
     */
    convertDefaultValue(val) {
      const isMultiple = this.multiple || this.hasAttribute("multiple");
      if (!isMultiple && Array.isArray(val)) {
        val = val[0];
      }
      return val;
    }
    set value(val) {
      let oldValue = this.value;
      if (val instanceof FormData) {
        val = val.getAll(this.name);
      }
      if (val != null && !Array.isArray(val)) {
        val = [val];
      }
      const oldRawValue = this._value;
      this._value = val ?? null;
      if (!this.rawValuesEqual(oldRawValue, this._value)) {
        this.valueHasChanged = true;
        this.requestUpdate("value", oldValue);
      }
    }
    get value() {
      let value = this._value ?? this.defaultValue ?? null;
      if (value != null) {
        value = Array.isArray(value) ? value : [value];
      }
      this.optionValues = new Set(
        this.getAllOptions().filter((option) => !option.disabled).map((option) => option.value)
      );
      let ret = value;
      if (value != null) {
        ret = value.filter((v2) => this.optionValues.has(v2));
        ret = this.multiple ? ret : ret[0];
        ret = ret ?? null;
      }
      return ret;
    }
    handleSizeChange() {
      warnDeprecatedSize(this.localName, this.size);
    }
    connectedCallback() {
      super.connectedCallback();
      this.processSlotChange();
      this.open = false;
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      this.openTransition.controller?.abort();
      this.openTransition = { open: false };
      this.popup?.popup?.classList.remove("show", "hide");
      if (this.listbox) this.listbox.hidden = true;
      if (this.popup) this.popup.active = false;
      unregisterDismissible(this);
      this.cachedOptions = null;
    }
    updateDefaultValue() {
      const allOptions = this.getAllOptions();
      const defaultSelectedOptions = allOptions.filter((el) => el.hasAttribute("selected") || el.defaultSelected);
      if (defaultSelectedOptions.length > 0) {
        const selectedValues = defaultSelectedOptions.map((el) => el.value);
        this._defaultValue = this.multiple ? selectedValues : selectedValues[0];
      }
      if (this.hasAttribute("value")) {
        this._defaultValue = this.getAttribute("value") || null;
      }
    }
    handleFocus() {
      this.displayInput.setSelectionRange(0, 0);
    }
    handleLabelClick() {
      this.displayInput.focus();
    }
    handleComboboxClick(event) {
      event.preventDefault();
    }
    handleComboboxMouseDown(event) {
      const path = event.composedPath();
      const isButton = path.some((el) => el instanceof Element && el.tagName.toLowerCase() === "wa-button");
      if (this.disabled || isButton) {
        return;
      }
      event.preventDefault();
      this.displayInput.focus({ preventScroll: true });
      this.open = !this.open;
    }
    handleComboboxKeyDown(event) {
      event.stopPropagation();
      this.handleDocumentKeyDown(event);
    }
    handleClearClick(event) {
      event.stopPropagation();
      this.hasInteracted = true;
      this.valueHasChanged = true;
      if (this.value !== null) {
        this.displayLabel = "";
        this.selectionOrder.clear();
        this.setSelectedOptions([]);
        this.displayInput.focus({ preventScroll: true });
        this.updateComplete.then(() => {
          this.dispatchEvent(new WaClearEvent());
          this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
          this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
        });
      }
    }
    handleClearMouseDown(event) {
      event.stopPropagation();
      event.preventDefault();
    }
    handleOptionClick(event) {
      const target = event.target;
      const option = target.closest("wa-option");
      if (option && !option.disabled && !this.disabled) {
        this.hasInteracted = true;
        this.valueHasChanged = true;
        if (this.multiple) {
          this.toggleOptionSelection(option);
        } else {
          this.setSelectedOptions(option);
        }
        this.updateComplete.then(() => this.displayInput.focus({ preventScroll: true }));
        this.requestUpdate("value");
        this.updateComplete.then(() => {
          this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
          this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
        });
        if (!this.multiple) {
          this.hide();
          this.displayInput.focus({ preventScroll: true });
        }
      }
    }
    /* @internal - used by options to update labels */
    handleDefaultSlotChange() {
      if (this.slotChangePending) return;
      this.slotChangePending = true;
      queueMicrotask(() => {
        this.slotChangePending = false;
        this.processSlotChange();
      });
    }
    processSlotChange() {
      if (!customElements.get("wa-option")) {
        customElements.whenDefined("wa-option").then(() => this.handleDefaultSlotChange());
      }
      if (this.didSSR && !this.hasUpdated) {
        this.updateComplete.then(() => {
          this.handleDefaultSlotChange();
        });
        return;
      }
      this.cachedOptions = null;
      const allOptions = this.getAllOptions();
      this.updateDefaultValue();
      let value = this.value;
      if (value == null || !this.valueHasChanged && !this.hasInteracted) {
        this.selectionChanged();
        return;
      }
      if (!Array.isArray(value)) {
        value = [value];
      }
      const selectedOptions = allOptions.filter((el) => value.includes(el.value));
      this.setSelectedOptions(selectedOptions);
    }
    handleTagRemove(event, directOption) {
      event.stopPropagation();
      if (this.disabled) return;
      this.hasInteracted = true;
      this.valueHasChanged = true;
      let option = directOption;
      if (!option) {
        const tagElement = event.target.closest("wa-tag[data-value]");
        if (tagElement) {
          const value = tagElement.dataset.value;
          option = this.selectedOptions.find((opt) => opt.value === value);
        }
      }
      if (option) {
        this.toggleOptionSelection(option, false);
        this.updateComplete.then(() => {
          this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
          this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
        });
      }
    }
    // Gets an array of all `<wa-option>` elements
    getAllOptions() {
      if (this.cachedOptions) return this.cachedOptions;
      if (!this?.querySelectorAll) {
        return [];
      }
      this.cachedOptions = [...this.querySelectorAll("wa-option")];
      return this.cachedOptions;
    }
    // Gets the first `<wa-option>` element
    getFirstOption() {
      return this.querySelector("wa-option");
    }
    // Sets the current option, which is the option the user is currently interacting with (e.g. via keyboard). Only one
    // option may be "current" at a time.
    setCurrentOption(option) {
      const allOptions = this.getAllOptions();
      allOptions.forEach((el) => {
        el.current = false;
        el.tabIndex = -1;
      });
      if (option) {
        this.currentOption = option;
        option.current = true;
        option.tabIndex = 0;
        option.focus({ preventScroll: true });
        if (this.open && !this.listbox.hidden) {
          scrollIntoView(option, this.listbox, "vertical", "auto");
        }
      }
    }
    // Sets the selected option(s)
    setSelectedOptions(option) {
      const allOptions = this.getAllOptions();
      const newSelectedOptions = Array.isArray(option) ? option : [option];
      allOptions.forEach((el) => {
        if (newSelectedOptions.includes(el)) {
          return;
        }
        el.selected = false;
      });
      if (newSelectedOptions.length) {
        newSelectedOptions.forEach((el) => el.selected = true);
      }
      this.selectionChanged();
    }
    // Toggles an option's selected state
    toggleOptionSelection(option, force) {
      if (force === true || force === false) {
        option.selected = force;
      } else {
        option.selected = !option.selected;
      }
      this.selectionChanged();
    }
    // @internal This method must be called whenever the selection changes. It will update the selected options cache, the
    // current value, and the display value. The option component uses it internally to update labels as they change.
    selectionChanged() {
      const options = this.getAllOptions();
      const newSelectedOptions = options.filter((el) => {
        if (!this.hasInteracted && !this.valueHasChanged) {
          const defaultValue = this.defaultValue;
          const defaultValues = Array.isArray(defaultValue) ? defaultValue : [defaultValue];
          return el.hasAttribute("selected") || el.defaultSelected || el.selected || defaultValues?.includes(el.value);
        }
        return el.selected;
      });
      const newSelectedValues = new Set(newSelectedOptions.map((el) => el.value));
      for (const value of this.selectionOrder.keys()) {
        if (!newSelectedValues.has(value)) {
          this.selectionOrder.delete(value);
        }
      }
      const maxOrder = this.selectionOrder.size > 0 ? Math.max(...this.selectionOrder.values()) : -1;
      let nextOrder = maxOrder + 1;
      for (const option of newSelectedOptions) {
        if (!this.selectionOrder.has(option.value)) {
          this.selectionOrder.set(option.value, nextOrder++);
        }
      }
      this.selectedOptions = newSelectedOptions.sort((a4, b3) => {
        const orderA = this.selectionOrder.get(a4.value) ?? 0;
        const orderB = this.selectionOrder.get(b3.value) ?? 0;
        return orderA - orderB;
      });
      let selectedValues = new Set(this.selectedOptions.map((el) => el.value));
      if (selectedValues.size > 0 || this._value) {
        const oldValue = this._value;
        if (this._value == null) {
          let value = this.defaultValue ?? [];
          this._value = Array.isArray(value) ? value : [value];
        }
        this._value = this._value?.filter((value) => !this.optionValues?.has(value)) ?? null;
        this._value?.unshift(...selectedValues);
        this.requestUpdate("value", oldValue);
      }
      if (this.multiple) {
        if (this.placeholder && !this.value?.length) {
          this.displayLabel = "";
        } else {
          this.displayLabel = this.localize.term("numOptionsSelected", this.selectedOptions.length);
        }
      } else {
        const selectedOption = this.selectedOptions[0];
        this.displayLabel = selectedOption?.label ?? "";
      }
      this.updateComplete.then(() => {
        this.updateValidity();
      });
    }
    get tags() {
      return this.selectedOptions.map((option, index) => {
        if (index < this.maxOptionsVisible || this.maxOptionsVisible <= 0) {
          const tag = this.getTag(option, index);
          if (!tag) return null;
          return typeof tag === "string" ? o10(tag) : tag;
        } else if (index === this.maxOptionsVisible) {
          return b2`
          <wa-tag
            part="tag"
            exportparts="
              content:tag__content,
              remove-button:tag__remove-button,
              remove-button__base:tag__remove-button__base,
              remove-button__button:tag__remove-button__button
            "
            ?pill=${this.pill}
            size=${this.size}
            >+${this.selectedOptions.length - index}</wa-tag
          >
        `;
        }
        return null;
      });
    }
    updated(changedProperties) {
      super.updated(changedProperties);
      if (changedProperties.has("value") || changedProperties.has("displayLabel")) {
        this.customStates.set("blank", !this.value && !this.displayLabel);
      }
    }
    handleDisabledChange() {
      if (this.disabled && this.open) {
        this.open = false;
        this.handleOpenChange();
      }
    }
    handleValueChange() {
      const allOptions = this.getAllOptions();
      const value = Array.isArray(this.value) ? this.value : [this.value];
      const selectedOptions = allOptions.filter((el) => value.includes(el.value));
      this.setSelectedOptions(selectedOptions);
      this.updateValidity();
    }
    async handleOpenChange() {
      if (this.disabled && this.open) this.open = false;
      const open = this.open && !this.disabled;
      if (!this.isConnected || this.openTransition.open === open) return this.openAnimation;
      if (open) this.setCurrentOption(this.selectedOptions[0] || this.getFirstOption());
      const event = open ? new WaShowEvent() : new WaHideEvent(void 0, { cancelable: !this.disabled });
      this.dispatchEvent(event);
      if (event.defaultPrevented) {
        this.open = this.openTransition.open;
        return this.openAnimation;
      }
      if (!this.isConnected || (this.open && !this.disabled) !== open) return this.openAnimation;
      if (this.disabled) this.open = false;
      this.openTransition.controller?.abort();
      const controller = new AbortController();
      this.openTransition = { open, controller };
      const { signal } = controller;
      const isCurrent = () => !signal.aborted && this.isConnected && this.open === open;
      if (open) {
        document.addEventListener("focusin", this.handleDocumentFocusIn, { signal });
        document.addEventListener("keydown", this.handleDocumentKeyDown, { signal });
        document.addEventListener("mousedown", this.handleDocumentMouseDown, { signal });
        registerDismissible(this);
        const root = this.getRootNode();
        if (root !== document) root.addEventListener("focusin", this.handleDocumentFocusIn, { signal });
        this.listbox.hidden = false;
        this.popup.active = true;
        requestAnimationFrame(() => {
          if (isCurrent()) this.setCurrentOption(this.currentOption);
        });
      } else {
        unregisterDismissible(this);
      }
      this.popup.popup.classList.remove("show", "hide");
      const previousAnimation = this.openAnimation;
      this.openAnimation = (async () => {
        await previousAnimation;
        if (!isCurrent()) return;
        await animateWithClass(this.popup.popup, open ? "show" : "hide");
        if (!isCurrent()) return;
        if (open && this.currentOption) {
          scrollIntoView(this.currentOption, this.listbox, "vertical", "auto");
        }
        if (!open) {
          this.listbox.hidden = true;
          this.popup.active = false;
        }
        this.dispatchEvent(open ? new WaAfterShowEvent() : new WaAfterHideEvent());
      })();
      return this.openAnimation;
    }
    /** Shows the listbox. */
    async show() {
      if (this.disabled) {
        this.open = false;
        return;
      }
      if (!this.isConnected) return;
      this.open = true;
      await this.updateComplete;
      return this.handleOpenChange();
    }
    /** Hides the listbox. */
    async hide() {
      this.open = false;
      if (!this.isConnected) return;
      await this.updateComplete;
      return this.openAnimation;
    }
    /** Sets focus on the control. */
    focus(options) {
      this.displayInput.focus(options);
    }
    /** Removes focus from the control. */
    blur() {
      this.displayInput.blur();
    }
    formResetCallback() {
      this.selectionOrder.clear();
      this.value = this.defaultValue;
      super.formResetCallback();
      this.handleValueChange();
      this.updateComplete.then(() => {
        this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
        this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
      });
    }
    render() {
      const hasLabelSlot = this.hasSlotController.test("label", "withLabel");
      const hasHintSlot = this.hasSlotController.test("hint", "withHint");
      const hasLabel = this.label ? true : !!hasLabelSlot;
      const hasHint = this.hint ? true : !!hasHintSlot;
      const hasClearIcon = (this.hasUpdated || o5) && this.withClear && !this.disabled && (this.displayLabel || this.value && this.value.length > 0);
      return b2`
      <div
        part="form-control"
        class=${e7({
        "form-control": true,
        "form-control-has-label": hasLabel
      })}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${e7({
        label: true,
        "has-label": hasLabel
      })}
          aria-hidden=${hasLabel ? "false" : "true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${e7({
        select: true,
        open: this.open,
        disabled: this.disabled,
        enabled: !this.disabled,
        multiple: this.multiple,
        "has-selection": this.selectedOptions.length > 0
      })}
            placement=${this.placement}
            flip
            shift
            sync="width"
            auto-size="vertical"
            auto-size-padding="10"
          >
            <div
              part="combobox"
              class="combobox"
              slot="anchor"
              @keydown=${this.handleComboboxKeyDown}
              @mousedown=${this.handleComboboxMouseDown}
              @click=${this.handleComboboxClick}
            >
              <slot part="start" name="start" class="start"></slot>

              <input
                part="display-input"
                class="display-input"
                type="text"
                placeholder=${this.placeholder}
                .disabled=${this.disabled}
                .value=${this.displayLabel}
                ?required=${this.required}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                readonly
                aria-invalid=${!this.validity.valid}
                aria-controls="listbox"
                aria-expanded=${this.open ? "true" : "false"}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled ? "true" : "false"}
                aria-describedby="hint"
                role="combobox"
                tabindex="0"
                @focus=${this.handleFocus}
              />

              <!-- Tags need to wait for first hydration before populating otherwise it will create a hydration mismatch. -->
              ${this.multiple && this.hasUpdated ? b2`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>` : ""}

              <input
                class="value-input"
                type="text"
                ?disabled=${this.disabled}
                ?required=${this.required}
                .value=${Array.isArray(this.value) ? this.value.join(", ") : this.value}
                tabindex="-1"
                aria-hidden="true"
                @focus=${() => this.focus()}
              />

              ${hasClearIcon ? b2`
                    <button
                      part="clear-button"
                      type="button"
                      aria-label=${this.localize.term("clearEntry")}
                      @mousedown=${this.handleClearMouseDown}
                      @click=${this.handleClearClick}
                      tabindex="-1"
                    >
                      <slot name="clear-icon">
                        <wa-icon name="circle-xmark" library="system" variant="regular"></wa-icon>
                      </slot>
                    </button>
                  ` : ""}

              <slot name="end" part="end" class="end"></slot>

              <slot name="expand-icon" part="expand-icon" class="expand-icon">
                <wa-icon library="system" name="chevron-down" variant="solid"></wa-icon>
              </slot>
            </div>

            <div
              id="listbox"
              role="listbox"
              aria-expanded=${this.open ? "true" : "false"}
              aria-multiselectable=${this.multiple ? "true" : "false"}
              aria-labelledby="label"
              part="listbox"
              class="listbox"
              tabindex="-1"
              @mouseup=${this.handleOptionClick}
            >
              <slot @slotchange=${this.handleDefaultSlotChange}></slot>
            </div>
          </wa-popup>
        </div>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${e7({
        "has-slotted": hasHint
      })}
          aria-hidden=${hasHint ? "false" : "true"}
          >${this.hint}</slot
        >
      </div>
    `;
    }
  };
  WaSelect.css = [select_styles_default, form_control_styles_default, size_styles_default];
  __decorateClass([
    e5(".select")
  ], WaSelect.prototype, "popup", 2);
  __decorateClass([
    e5(".combobox")
  ], WaSelect.prototype, "combobox", 2);
  __decorateClass([
    e5(".display-input")
  ], WaSelect.prototype, "displayInput", 2);
  __decorateClass([
    e5(".value-input")
  ], WaSelect.prototype, "valueInput", 2);
  __decorateClass([
    e5(".listbox")
  ], WaSelect.prototype, "listbox", 2);
  __decorateClass([
    r5()
  ], WaSelect.prototype, "displayLabel", 2);
  __decorateClass([
    r5()
  ], WaSelect.prototype, "currentOption", 2);
  __decorateClass([
    r5()
  ], WaSelect.prototype, "selectedOptions", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaSelect.prototype, "name", 2);
  __decorateClass([
    n4({
      attribute: false
    })
  ], WaSelect.prototype, "defaultValue", 1);
  __decorateClass([
    n4({ attribute: "value", reflect: false })
  ], WaSelect.prototype, "value", 1);
  __decorateClass([
    n4({ reflect: true })
  ], WaSelect.prototype, "size", 2);
  __decorateClass([
    watch("size")
  ], WaSelect.prototype, "handleSizeChange", 1);
  __decorateClass([
    n4()
  ], WaSelect.prototype, "placeholder", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaSelect.prototype, "multiple", 2);
  __decorateClass([
    n4({ attribute: "max-options-visible", type: Number })
  ], WaSelect.prototype, "maxOptionsVisible", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaSelect.prototype, "disabled", 2);
  __decorateClass([
    n4({ attribute: "with-clear", type: Boolean })
  ], WaSelect.prototype, "withClear", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaSelect.prototype, "open", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaSelect.prototype, "appearance", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaSelect.prototype, "pill", 2);
  __decorateClass([
    n4()
  ], WaSelect.prototype, "label", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaSelect.prototype, "placement", 2);
  __decorateClass([
    n4({ attribute: "hint" })
  ], WaSelect.prototype, "hint", 2);
  __decorateClass([
    n4({ attribute: "with-label", type: Boolean })
  ], WaSelect.prototype, "withLabel", 2);
  __decorateClass([
    n4({ attribute: "with-hint", type: Boolean })
  ], WaSelect.prototype, "withHint", 2);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaSelect.prototype, "required", 2);
  __decorateClass([
    n4({ attribute: false })
  ], WaSelect.prototype, "getTag", 2);
  __decorateClass([
    watch("disabled", { waitUntilFirstUpdate: true })
  ], WaSelect.prototype, "handleDisabledChange", 1);
  __decorateClass([
    watch("value", { waitUntilFirstUpdate: true })
  ], WaSelect.prototype, "handleValueChange", 1);
  __decorateClass([
    watch("open", { waitUntilFirstUpdate: true })
  ], WaSelect.prototype, "handleOpenChange", 1);
  WaSelect = __decorateClass([
    t3("wa-select")
  ], WaSelect);
  WaSelect.disableWarning?.("change-in-update");

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.HPULLNVR.js
  var WaRemoveEvent = class extends Event {
    constructor() {
      super("wa-remove", { bubbles: true, cancelable: false, composed: true });
    }
  };

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.DC5HFJMQ.js
  var tag_styles_default = i`
  @layer wa-component {
    :host {
      display: inline-flex;
      gap: 0.5em;
      border-radius: var(--wa-border-radius-m);
      align-items: center;
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
      border-style: var(--wa-border-style);
      border-width: var(--wa-border-width-s);
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      font-size: inherit;
      line-height: 1;
      white-space: nowrap;
      user-select: none;
      -webkit-user-select: none;
      height: calc(var(--wa-form-control-height) * 0.8);
      line-height: calc(var(--wa-form-control-height) - var(--wa-form-control-border-width) * 2);
      padding: 0 0.75em;
    }

    /* Appearance modifiers */
    :host([appearance='outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }

    :host([appearance='filled']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: transparent;
    }

    :host([appearance='filled-outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }

    :host([appearance='accent']) {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
  }

  .content {
    font-size: var(--wa-font-size-smaller);
  }

  [part='remove-button'] {
    line-height: 1;
  }

  [part='remove-button']::part(button) {
    padding: 0;
    height: 1em;
    width: 1em;
    color: currentColor;
  }

  @media (hover: hover) {
    :host(:hover) > [part='remove-button']::part(button) {
      background-color: transparent;
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
    }
  }

  :host(:active) > [part='remove-button']::part(button) {
    background-color: transparent;
    color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
  }

  /*
   * Pill modifier
   */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.JLZLYRTM.js
  var WaTag = class extends WebAwesomeElement {
    constructor() {
      super(...arguments);
      this.localize = new LocalizeController2(this);
      this.variant = "neutral";
      this.appearance = "filled-outlined";
      this.size = "m";
      this.pill = false;
      this.withRemove = false;
    }
    handleSizeChange() {
      warnDeprecatedSize(this.localName, this.size);
    }
    handleRemoveClick() {
      this.dispatchEvent(new WaRemoveEvent());
    }
    render() {
      return b2`
      <slot part="content" class="content"></slot>

      ${this.withRemove ? b2`
            <wa-button
              part="remove-button"
              exportparts="base:remove-button__base, button:remove-button__button"
              class="remove"
              appearance="plain"
              size=${this.size}
              @click=${this.handleRemoveClick}
              tabindex="-1"
            >
              <wa-icon name="xmark" library="system" variant="solid" label=${this.localize.term("remove")}></wa-icon>
            </wa-button>
          ` : ""}
    `;
    }
  };
  WaTag.css = [tag_styles_default, variants_styles_default, size_styles_default];
  __decorateClass([
    n4({ reflect: true })
  ], WaTag.prototype, "variant", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaTag.prototype, "appearance", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaTag.prototype, "size", 2);
  __decorateClass([
    watch("size")
  ], WaTag.prototype, "handleSizeChange", 1);
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], WaTag.prototype, "pill", 2);
  __decorateClass([
    n4({ attribute: "with-remove", type: Boolean })
  ], WaTag.prototype, "withRemove", 2);
  WaTag = __decorateClass([
    t3("wa-tag")
  ], WaTag);

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.C3KOHXUM.js
  var option_styles_default = i`
  :host {
    --current-text-color: var(--wa-color-brand-on-loud);

    display: block;
    color: var(--wa-color-text-normal);
    -webkit-user-select: none;
    user-select: none;

    position: relative;
    display: flex;
    align-items: center;
    font: inherit;
    padding: 0.5em 1em 0.5em 0.25em;
    border-radius: var(--wa-border-radius-s);
    line-height: var(--wa-line-height-condensed);
    transition: var(--wa-transition-fast) background-color var(--wa-transition-easing);
    cursor: pointer;
  }

  :host(:focus) {
    outline: none;
  }

  @media (hover: hover) {
    :host(:not(:state(disabled), :state(current)):is(:state(hover), :hover)) {
      background-color: var(--wa-color-neutral-fill-normal);
      color: var(--wa-color-neutral-on-normal);
    }
  }

  :host(:state(current)),
  :host(:state(disabled):state(current)) {
    background-color: var(--wa-form-control-activated-color);
    color: var(--current-text-color);
    opacity: 1;
  }

  :host(:state(disabled)) {
    outline: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .label {
    flex: 1 1 auto;
    display: inline-block;
  }

  .check {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--wa-font-size-smaller);
    visibility: hidden;
    width: 2em;
  }

  :host(:state(selected)) .check {
    visibility: visible;
  }

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .start::slotted(*) {
    margin-inline-end: 0.5em;
  }

  .end::slotted(*) {
    margin-inline-start: 0.5em;
  }

  @media (forced-colors: active) {
    :host(:hover:not([aria-disabled='true'])) {
      outline: dashed 1px SelectedItem;
      outline-offset: -1px;
    }
  }
`;

  // node_modules/@awesome.me/webawesome/dist/chunks/chunk.HH5Q3HIM.js
  function getText(root, depth = 0) {
    if (!root || !globalThis.Node) {
      return "";
    }
    if (typeof root[Symbol.iterator] === "function") {
      let nodes = Array.isArray(root) ? root : [...root];
      return nodes.map((node2) => getText(node2, --depth)).join("");
    }
    let node = root;
    if (node.nodeType === Node.TEXT_NODE) {
      return node.textContent ?? "";
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      let element = node;
      if (element.hasAttribute("slot") || element.matches("style, script")) {
        return "";
      }
      if (element instanceof HTMLSlotElement) {
        let assignedNodes = element.assignedNodes({ flatten: true });
        if (assignedNodes.length > 0) {
          return getText(assignedNodes, --depth);
        }
      }
      return depth > -1 ? getText(element, --depth) : element.textContent ?? "";
    }
    return node.hasChildNodes() ? getText(node.childNodes, --depth) : "";
  }
  var WaOption = class extends WebAwesomeElement {
    constructor() {
      super(...arguments);
      this.localize = new LocalizeController2(this);
      this.cachedDefaultLabel = "";
      this.isInitialized = false;
      this.isDefaultLabelDirty = true;
      this.current = false;
      this.value = "";
      this.disabled = false;
      this.selected = false;
      this.defaultSelected = false;
      this._label = "";
      this.handleHover = (event) => {
        if (event.type === "mouseenter") {
          this.customStates.set("hover", true);
        } else if (event.type === "mouseleave") {
          this.customStates.set("hover", false);
        }
      };
    }
    set label(value) {
      const oldValue = this._label;
      this._label = value || "";
      if (this._label !== oldValue) {
        this.requestUpdate("label", oldValue);
      }
    }
    get label() {
      if (this._label) {
        return this._label;
      }
      return this.defaultLabel;
    }
    /** The default label, generated from the element contents. Will be equal to `label` in most cases. */
    get defaultLabel() {
      if (this.isDefaultLabelDirty || !this.cachedDefaultLabel) {
        this.updateDefaultLabel();
      }
      return this.cachedDefaultLabel;
    }
    connectedCallback() {
      super.connectedCallback();
      this.setAttribute("role", "option");
      this.setAttribute("aria-selected", "false");
      this.addEventListener("mouseenter", this.handleHover);
      this.addEventListener("mouseleave", this.handleHover);
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      this.removeEventListener("mouseenter", this.handleHover);
      this.removeEventListener("mouseleave", this.handleHover);
    }
    handleDefaultSlotChange() {
      this.isDefaultLabelDirty = true;
      if (!this.isInitialized) {
        this.isInitialized = true;
        return;
      }
      const controller = this.closest("wa-select, wa-combobox");
      if (controller) {
        customElements.whenDefined(controller.localName).then(() => controller.handleDefaultSlotChange?.());
      }
    }
    willUpdate(changedProperties) {
      if (changedProperties.has("defaultSelected")) {
        if (this.didSSR && this.hasUpdated || !this.didSSR) {
          this.syncDefaultSelected();
        }
      }
      super.willUpdate(changedProperties);
    }
    syncDefaultSelected() {
      if ("closest" in this) {
        if (!this.closest("wa-combobox, wa-select")?.hasInteracted) {
          if (this.defaultSelected) {
            const oldVal = this.selected;
            this.selected = this.defaultSelected;
            this.requestUpdate("selected", oldVal);
          }
        }
      }
    }
    updated(changedProperties) {
      if (changedProperties.has("disabled")) {
        this.setAttribute("aria-disabled", this.disabled ? "true" : "false");
        this.customStates.set("disabled", this.disabled);
      }
      if (changedProperties.has("selected")) {
        this.setAttribute("aria-selected", this.selected ? "true" : "false");
        this.customStates.set("selected", this.selected);
      }
      if (changedProperties.has("value")) {
        if (typeof this.value !== "string") {
          this.value = String(this.value);
        }
        this.handleDefaultSlotChange();
      }
      if (changedProperties.has("current")) {
        this.customStates.set("current", this.current);
      }
      super.updated(changedProperties);
    }
    async firstUpdated(changedProperties) {
      super.firstUpdated(changedProperties);
      if (this.didSSR && !this.hasUpdated) {
        await this.updateComplete;
        this.syncDefaultSelected();
      } else {
        this.syncDefaultSelected();
      }
      if (this.selected && !this.defaultSelected) {
        const parent = this.closest("wa-select, wa-combobox");
        if (parent && !parent.hasInteracted) {
          await customElements.whenDefined(parent?.localName);
          await parent.updateComplete;
          parent.selectionChanged?.();
        }
      }
    }
    updateDefaultLabel() {
      let oldValue = this.cachedDefaultLabel;
      this.cachedDefaultLabel = getText(this).trim();
      this.isDefaultLabelDirty = false;
      let changed = this.cachedDefaultLabel !== oldValue;
      if (!this._label && changed) {
        this.requestUpdate("label", oldValue);
      }
      return changed;
    }
    render() {
      let selected = this.selected;
      if (this.didSSR && !this.hasUpdated) {
        this.updateComplete.then(() => {
          this.requestUpdate();
        });
        return A;
      }
      return b2`
      ${selected ? b2`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>` : b2`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `;
    }
  };
  WaOption.css = option_styles_default;
  __decorateClass([
    e5(".label")
  ], WaOption.prototype, "defaultSlot", 2);
  __decorateClass([
    r5()
  ], WaOption.prototype, "current", 2);
  __decorateClass([
    n4({ reflect: true })
  ], WaOption.prototype, "value", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], WaOption.prototype, "disabled", 2);
  __decorateClass([
    n4({ type: Boolean, attribute: false })
  ], WaOption.prototype, "selected", 2);
  __decorateClass([
    n4({ type: Boolean, attribute: "selected" })
  ], WaOption.prototype, "defaultSelected", 2);
  __decorateClass([
    n4()
  ], WaOption.prototype, "label", 1);
  WaOption = __decorateClass([
    t3("wa-option")
  ], WaOption);

  // src/palette0.png
  var palette0_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAIAAAD4YuoOAAAACXBIWXMAAAsTAAALEwEAmpwYAAAKT2lDQ1BQaG90b3Nob3AgSUNDIHByb2ZpbGUAAHjanVNnVFPpFj333vRCS4iAlEtvUhUIIFJCi4AUkSYqIQkQSoghodkVUcERRUUEG8igiAOOjoCMFVEsDIoK2AfkIaKOg6OIisr74Xuja9a89+bN/rXXPues852zzwfACAyWSDNRNYAMqUIeEeCDx8TG4eQuQIEKJHAAEAizZCFz/SMBAPh+PDwrIsAHvgABeNMLCADATZvAMByH/w/qQplcAYCEAcB0kThLCIAUAEB6jkKmAEBGAYCdmCZTAKAEAGDLY2LjAFAtAGAnf+bTAICd+Jl7AQBblCEVAaCRACATZYhEAGg7AKzPVopFAFgwABRmS8Q5ANgtADBJV2ZIALC3AMDOEAuyAAgMADBRiIUpAAR7AGDIIyN4AISZABRG8lc88SuuEOcqAAB4mbI8uSQ5RYFbCC1xB1dXLh4ozkkXKxQ2YQJhmkAuwnmZGTKBNA/g88wAAKCRFRHgg/P9eM4Ors7ONo62Dl8t6r8G/yJiYuP+5c+rcEAAAOF0ftH+LC+zGoA7BoBt/qIl7gRoXgugdfeLZrIPQLUAoOnaV/Nw+H48PEWhkLnZ2eXk5NhKxEJbYcpXff5nwl/AV/1s+X48/Pf14L7iJIEyXYFHBPjgwsz0TKUcz5IJhGLc5o9H/LcL//wd0yLESWK5WCoU41EScY5EmozzMqUiiUKSKcUl0v9k4t8s+wM+3zUAsGo+AXuRLahdYwP2SycQWHTA4vcAAPK7b8HUKAgDgGiD4c93/+8//UegJQCAZkmScQAAXkQkLlTKsz/HCAAARKCBKrBBG/TBGCzABhzBBdzBC/xgNoRCJMTCQhBCCmSAHHJgKayCQiiGzbAdKmAv1EAdNMBRaIaTcA4uwlW4Dj1wD/phCJ7BKLyBCQRByAgTYSHaiAFiilgjjggXmYX4IcFIBBKLJCDJiBRRIkuRNUgxUopUIFVIHfI9cgI5h1xGupE7yAAygvyGvEcxlIGyUT3UDLVDuag3GoRGogvQZHQxmo8WoJvQcrQaPYw2oefQq2gP2o8+Q8cwwOgYBzPEbDAuxsNCsTgsCZNjy7EirAyrxhqwVqwDu4n1Y8+xdwQSgUXACTYEd0IgYR5BSFhMWE7YSKggHCQ0EdoJNwkDhFHCJyKTqEu0JroR+cQYYjIxh1hILCPWEo8TLxB7iEPENyQSiUMyJ7mQAkmxpFTSEtJG0m5SI+ksqZs0SBojk8naZGuyBzmULCAryIXkneTD5DPkG+Qh8lsKnWJAcaT4U+IoUspqShnlEOU05QZlmDJBVaOaUt2ooVQRNY9aQq2htlKvUYeoEzR1mjnNgxZJS6WtopXTGmgXaPdpr+h0uhHdlR5Ol9BX0svpR+iX6AP0dwwNhhWDx4hnKBmbGAcYZxl3GK+YTKYZ04sZx1QwNzHrmOeZD5lvVVgqtip8FZHKCpVKlSaVGyovVKmqpqreqgtV81XLVI+pXlN9rkZVM1PjqQnUlqtVqp1Q61MbU2epO6iHqmeob1Q/pH5Z/YkGWcNMw09DpFGgsV/jvMYgC2MZs3gsIWsNq4Z1gTXEJrHN2Xx2KruY/R27iz2qqaE5QzNKM1ezUvOUZj8H45hx+Jx0TgnnKKeX836K3hTvKeIpG6Y0TLkxZVxrqpaXllirSKtRq0frvTau7aedpr1Fu1n7gQ5Bx0onXCdHZ4/OBZ3nU9lT3acKpxZNPTr1ri6qa6UbobtEd79up+6Ynr5egJ5Mb6feeb3n+hx9L/1U/W36p/VHDFgGswwkBtsMzhg8xTVxbzwdL8fb8VFDXcNAQ6VhlWGX4YSRudE8o9VGjUYPjGnGXOMk423GbcajJgYmISZLTepN7ppSTbmmKaY7TDtMx83MzaLN1pk1mz0x1zLnm+eb15vft2BaeFostqi2uGVJsuRaplnutrxuhVo5WaVYVVpds0atna0l1rutu6cRp7lOk06rntZnw7Dxtsm2qbcZsOXYBtuutm22fWFnYhdnt8Wuw+6TvZN9un2N/T0HDYfZDqsdWh1+c7RyFDpWOt6azpzuP33F9JbpL2dYzxDP2DPjthPLKcRpnVOb00dnF2e5c4PziIuJS4LLLpc+Lpsbxt3IveRKdPVxXeF60vWdm7Obwu2o26/uNu5p7ofcn8w0nymeWTNz0MPIQ+BR5dE/C5+VMGvfrH5PQ0+BZ7XnIy9jL5FXrdewt6V3qvdh7xc+9j5yn+M+4zw33jLeWV/MN8C3yLfLT8Nvnl+F30N/I/9k/3r/0QCngCUBZwOJgUGBWwL7+Hp8Ib+OPzrbZfay2e1BjKC5QRVBj4KtguXBrSFoyOyQrSH355jOkc5pDoVQfujW0Adh5mGLw34MJ4WHhVeGP45wiFga0TGXNXfR3ENz30T6RJZE3ptnMU85ry1KNSo+qi5qPNo3ujS6P8YuZlnM1VidWElsSxw5LiquNm5svt/87fOH4p3iC+N7F5gvyF1weaHOwvSFpxapLhIsOpZATIhOOJTwQRAqqBaMJfITdyWOCnnCHcJnIi/RNtGI2ENcKh5O8kgqTXqS7JG8NXkkxTOlLOW5hCepkLxMDUzdmzqeFpp2IG0yPTq9MYOSkZBxQqohTZO2Z+pn5mZ2y6xlhbL+xW6Lty8elQfJa7OQrAVZLQq2QqboVFoo1yoHsmdlV2a/zYnKOZarnivN7cyzytuQN5zvn//tEsIS4ZK2pYZLVy0dWOa9rGo5sjxxedsK4xUFK4ZWBqw8uIq2Km3VT6vtV5eufr0mek1rgV7ByoLBtQFr6wtVCuWFfevc1+1dT1gvWd+1YfqGnRs+FYmKrhTbF5cVf9go3HjlG4dvyr+Z3JS0qavEuWTPZtJm6ebeLZ5bDpaql+aXDm4N2dq0Dd9WtO319kXbL5fNKNu7g7ZDuaO/PLi8ZafJzs07P1SkVPRU+lQ27tLdtWHX+G7R7ht7vPY07NXbW7z3/T7JvttVAVVN1WbVZftJ+7P3P66Jqun4lvttXa1ObXHtxwPSA/0HIw6217nU1R3SPVRSj9Yr60cOxx++/p3vdy0NNg1VjZzG4iNwRHnk6fcJ3/ceDTradox7rOEH0x92HWcdL2pCmvKaRptTmvtbYlu6T8w+0dbq3nr8R9sfD5w0PFl5SvNUyWna6YLTk2fyz4ydlZ19fi753GDborZ752PO32oPb++6EHTh0kX/i+c7vDvOXPK4dPKy2+UTV7hXmq86X23qdOo8/pPTT8e7nLuarrlca7nuer21e2b36RueN87d9L158Rb/1tWeOT3dvfN6b/fF9/XfFt1+cif9zsu72Xcn7q28T7xf9EDtQdlD3YfVP1v+3Njv3H9qwHeg89HcR/cGhYPP/pH1jw9DBY+Zj8uGDYbrnjg+OTniP3L96fynQ89kzyaeF/6i/suuFxYvfvjV69fO0ZjRoZfyl5O/bXyl/erA6xmv28bCxh6+yXgzMV70VvvtwXfcdx3vo98PT+R8IH8o/2j5sfVT0Kf7kxmTk/8EA5jz/GMzLdsAADzeaVRYdFhNTDpjb20uYWRvYmUueG1wAAAAAAA8P3hwYWNrZXQgYmVnaW49Iu+7vyIgaWQ9Ilc1TTBNcENlaGlIenJlU3pOVGN6a2M5ZCI/Pgo8eDp4bXBtZXRhIHhtbG5zOng9ImFkb2JlOm5zOm1ldGEvIiB4OnhtcHRrPSJBZG9iZSBYTVAgQ29yZSA1LjUtYzAyMSA3OS4xNTQ5MTEsIDIwMTMvMTAvMjktMTE6NDc6MTYgICAgICAgICI+CiAgIDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+CiAgICAgIDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiCiAgICAgICAgICAgIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIKICAgICAgICAgICAgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iCiAgICAgICAgICAgIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiCiAgICAgICAgICAgIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIKICAgICAgICAgICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIgogICAgICAgICAgICB4bWxuczp0aWZmPSJodHRwOi8vbnMuYWRvYmUuY29tL3RpZmYvMS4wLyIKICAgICAgICAgICAgeG1sbnM6ZXhpZj0iaHR0cDovL25zLmFkb2JlLmNvbS9leGlmLzEuMC8iPgogICAgICAgICA8eG1wOkNyZWF0b3JUb29sPkFkb2JlIFBob3Rvc2hvcCBDQyAoV2luZG93cyk8L3htcDpDcmVhdG9yVG9vbD4KICAgICAgICAgPHhtcDpDcmVhdGVEYXRlPjIwMTQtMTAtMjRUMTU6MTc6NDcrMDk6MDA8L3htcDpDcmVhdGVEYXRlPgogICAgICAgICA8eG1wOk1ldGFkYXRhRGF0ZT4yMDE2LTAzLTE4VDE5OjA3OjEzKzAxOjAwPC94bXA6TWV0YWRhdGFEYXRlPgogICAgICAgICA8eG1wOk1vZGlmeURhdGU+MjAxNi0wMy0xOFQxOTowNzoxMyswMTowMDwveG1wOk1vZGlmeURhdGU+CiAgICAgICAgIDx4bXBNTTpJbnN0YW5jZUlEPnhtcC5paWQ6ZTczOWE2OGYtNzliMC1jNTRjLTk5ZjAtN2M0YmNjMGQ0NTFhPC94bXBNTTpJbnN0YW5jZUlEPgogICAgICAgICA8eG1wTU06RG9jdW1lbnRJRD54bXAuZGlkOjdmMjk2MTIxLTI3ODItMTA0OC1hYzQyLTNiNmZhZWMxMTFjMTwveG1wTU06RG9jdW1lbnRJRD4KICAgICAgICAgPHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD54bXAuZGlkOjdmMjk2MTIxLTI3ODItMTA0OC1hYzQyLTNiNmZhZWMxMTFjMTwveG1wTU06T3JpZ2luYWxEb2N1bWVudElEPgogICAgICAgICA8eG1wTU06SGlzdG9yeT4KICAgICAgICAgICAgPHJkZjpTZXE+CiAgICAgICAgICAgICAgIDxyZGY6bGkgcmRmOnBhcnNlVHlwZT0iUmVzb3VyY2UiPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6YWN0aW9uPmNyZWF0ZWQ8L3N0RXZ0OmFjdGlvbj4KICAgICAgICAgICAgICAgICAgPHN0RXZ0Omluc3RhbmNlSUQ+eG1wLmlpZDo3ZjI5NjEyMS0yNzgyLTEwNDgtYWM0Mi0zYjZmYWVjMTExYzE8L3N0RXZ0Omluc3RhbmNlSUQ+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDp3aGVuPjIwMTQtMTAtMjRUMTU6MTc6NDcrMDk6MDA8L3N0RXZ0OndoZW4+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDpzb2Z0d2FyZUFnZW50PkFkb2JlIFBob3Rvc2hvcCBDQyAoV2luZG93cyk8L3N0RXZ0OnNvZnR3YXJlQWdlbnQ+CiAgICAgICAgICAgICAgIDwvcmRmOmxpPgogICAgICAgICAgICAgICA8cmRmOmxpIHJkZjpwYXJzZVR5cGU9IlJlc291cmNlIj4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OmFjdGlvbj5zYXZlZDwvc3RFdnQ6YWN0aW9uPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6aW5zdGFuY2VJRD54bXAuaWlkOjc1MTk4YjM0LThlOTctMmE0OC1iNzViLTEyYjRkYmVlNTRiOTwvc3RFdnQ6aW5zdGFuY2VJRD4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OndoZW4+MjAxNC0xMC0yNFQxNToxNzo0NyswOTowMDwvc3RFdnQ6d2hlbj4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OnNvZnR3YXJlQWdlbnQ+QWRvYmUgUGhvdG9zaG9wIENDIChXaW5kb3dzKTwvc3RFdnQ6c29mdHdhcmVBZ2VudD4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OmNoYW5nZWQ+Lzwvc3RFdnQ6Y2hhbmdlZD4KICAgICAgICAgICAgICAgPC9yZGY6bGk+CiAgICAgICAgICAgICAgIDxyZGY6bGkgcmRmOnBhcnNlVHlwZT0iUmVzb3VyY2UiPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6YWN0aW9uPnNhdmVkPC9zdEV2dDphY3Rpb24+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDppbnN0YW5jZUlEPnhtcC5paWQ6ZTczOWE2OGYtNzliMC1jNTRjLTk5ZjAtN2M0YmNjMGQ0NTFhPC9zdEV2dDppbnN0YW5jZUlEPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6d2hlbj4yMDE2LTAzLTE4VDE5OjA3OjEzKzAxOjAwPC9zdEV2dDp3aGVuPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6c29mdHdhcmVBZ2VudD5BZG9iZSBQaG90b3Nob3AgQ0MgKFdpbmRvd3MpPC9zdEV2dDpzb2Z0d2FyZUFnZW50PgogICAgICAgICAgICAgICAgICA8c3RFdnQ6Y2hhbmdlZD4vPC9zdEV2dDpjaGFuZ2VkPgogICAgICAgICAgICAgICA8L3JkZjpsaT4KICAgICAgICAgICAgPC9yZGY6U2VxPgogICAgICAgICA8L3htcE1NOkhpc3Rvcnk+CiAgICAgICAgIDxwaG90b3Nob3A6Q29sb3JNb2RlPjM8L3Bob3Rvc2hvcDpDb2xvck1vZGU+CiAgICAgICAgIDxwaG90b3Nob3A6SUNDUHJvZmlsZT5zUkdCIElFQzYxOTY2LTIuMTwvcGhvdG9zaG9wOklDQ1Byb2ZpbGU+CiAgICAgICAgIDxwaG90b3Nob3A6RG9jdW1lbnRBbmNlc3RvcnM+CiAgICAgICAgICAgIDxyZGY6QmFnPgogICAgICAgICAgICAgICA8cmRmOmxpPnhtcC5kaWQ6N2YyOTYxMjEtMjc4Mi0xMDQ4LWFjNDItM2I2ZmFlYzExMWMxPC9yZGY6bGk+CiAgICAgICAgICAgICAgIDxyZGY6bGk+eG1wLmRpZDpmNTQ3ZmVkNi04ZGJlLTdlNGUtOTk2Yy1hOTg0ZTBkNDliNDk8L3JkZjpsaT4KICAgICAgICAgICAgPC9yZGY6QmFnPgogICAgICAgICA8L3Bob3Rvc2hvcDpEb2N1bWVudEFuY2VzdG9ycz4KICAgICAgICAgPGRjOmZvcm1hdD5pbWFnZS9wbmc8L2RjOmZvcm1hdD4KICAgICAgICAgPHRpZmY6T3JpZW50YXRpb24+MTwvdGlmZjpPcmllbnRhdGlvbj4KICAgICAgICAgPHRpZmY6WFJlc29sdXRpb24+NzIwMDAwLzEwMDAwPC90aWZmOlhSZXNvbHV0aW9uPgogICAgICAgICA8dGlmZjpZUmVzb2x1dGlvbj43MjAwMDAvMTAwMDA8L3RpZmY6WVJlc29sdXRpb24+CiAgICAgICAgIDx0aWZmOlJlc29sdXRpb25Vbml0PjI8L3RpZmY6UmVzb2x1dGlvblVuaXQ+CiAgICAgICAgIDxleGlmOkNvbG9yU3BhY2U+MTwvZXhpZjpDb2xvclNwYWNlPgogICAgICAgICA8ZXhpZjpQaXhlbFhEaW1lbnNpb24+MzI8L2V4aWY6UGl4ZWxYRGltZW5zaW9uPgogICAgICAgICA8ZXhpZjpQaXhlbFlEaW1lbnNpb24+MTY8L2V4aWY6UGl4ZWxZRGltZW5zaW9uPgogICAgICA8L3JkZjpEZXNjcmlwdGlvbj4KICAgPC9yZGY6UkRGPgo8L3g6eG1wbWV0YT4KICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAKPD94cGFja2V0IGVuZD0idyI/PsCZgZIAAAAgY0hSTQAAeiUAAICDAAD5/wAAgOkAAHUwAADqYAAAOpgAABdvkl/FRgAAAm9JREFUeNrEk71Pk1EYxX/P/Xr7vm9pKYXyVVAiujgIKoiQGBc1cXUwIRpHY+Lg5H/gyKCrg6ODcdHEMOmiJhIxDJIQUYQoKB+iUMCWj+KALSUGY02Mz3ZPbs45957nyP2Hj7O51euXriRSycPnb9zru9h6rPfQwfTY3NdEduhZ/0Dd/mRX2+k7d28qpfL5PGWObNIF7XAWOldIjcFLeAqDMArLVdAOJ6EH2iCRgRF4AYPwCkZTfG+HDuiGo1CTg9cwAE/gOUwi3UdOFdWss5GI39Syp66xPl5ZWcS11sZZa631nB8Ef+i999wZwHya+LhNZKzz3GouOz/3JYyG27hSymhjrbXGed4W6JyLBH4QhmFFNJFM7iZjVpYyxYNSOmfMZn4js5DxCkSAEiVKaa211sbaghttnXXOuYgLosGuL2jY21QqoK0Ow6gfCayz20GJiCglsiVTuKyUVtpobfRvPspMjX8oFTDGROOxMFZR1gusZ3cTUPzjMReuXc7n87dv9QHplgPjb4dXsrnW5qp346MnejofPehXjnR9y/DI0F+wi4hcdWmohmaoWcfPwAxMwywswpoH1dAAtZAEbw2+wQzMwhws+qwnIQW1UAORDZiHWZiCaVjGvDneUdCbN9Y45zVWJfb5EWNM0YjzPD8Mwmg0Gq9IpmrK68HE6PuSHhjrbKwy5jyvdDestS7i+YHvh0GsMl5eD5YWFkq2SGmjsyvL2hqlVEmTjbHWOec85wdhWT2QeLhTXFCiEGQHJogIiBIRVQjwZ4oIpW6KM/l5AjAbG2s7YodNUSLyyzaIiKjNIj8iiCgogf5LD34MAP5piqQLnxwqAAAAAElFTkSuQmCC";

  // src/effectcolors.png
  var effectcolors_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAECAIAAAB6GUoNAAAACXBIWXMAAAsTAAALEwEAmpwYAAAKT2lDQ1BQaG90b3Nob3AgSUNDIHByb2ZpbGUAAHjanVNnVFPpFj333vRCS4iAlEtvUhUIIFJCi4AUkSYqIQkQSoghodkVUcERRUUEG8igiAOOjoCMFVEsDIoK2AfkIaKOg6OIisr74Xuja9a89+bN/rXXPues852zzwfACAyWSDNRNYAMqUIeEeCDx8TG4eQuQIEKJHAAEAizZCFz/SMBAPh+PDwrIsAHvgABeNMLCADATZvAMByH/w/qQplcAYCEAcB0kThLCIAUAEB6jkKmAEBGAYCdmCZTAKAEAGDLY2LjAFAtAGAnf+bTAICd+Jl7AQBblCEVAaCRACATZYhEAGg7AKzPVopFAFgwABRmS8Q5ANgtADBJV2ZIALC3AMDOEAuyAAgMADBRiIUpAAR7AGDIIyN4AISZABRG8lc88SuuEOcqAAB4mbI8uSQ5RYFbCC1xB1dXLh4ozkkXKxQ2YQJhmkAuwnmZGTKBNA/g88wAAKCRFRHgg/P9eM4Ors7ONo62Dl8t6r8G/yJiYuP+5c+rcEAAAOF0ftH+LC+zGoA7BoBt/qIl7gRoXgugdfeLZrIPQLUAoOnaV/Nw+H48PEWhkLnZ2eXk5NhKxEJbYcpXff5nwl/AV/1s+X48/Pf14L7iJIEyXYFHBPjgwsz0TKUcz5IJhGLc5o9H/LcL//wd0yLESWK5WCoU41EScY5EmozzMqUiiUKSKcUl0v9k4t8s+wM+3zUAsGo+AXuRLahdYwP2SycQWHTA4vcAAPK7b8HUKAgDgGiD4c93/+8//UegJQCAZkmScQAAXkQkLlTKsz/HCAAARKCBKrBBG/TBGCzABhzBBdzBC/xgNoRCJMTCQhBCCmSAHHJgKayCQiiGzbAdKmAv1EAdNMBRaIaTcA4uwlW4Dj1wD/phCJ7BKLyBCQRByAgTYSHaiAFiilgjjggXmYX4IcFIBBKLJCDJiBRRIkuRNUgxUopUIFVIHfI9cgI5h1xGupE7yAAygvyGvEcxlIGyUT3UDLVDuag3GoRGogvQZHQxmo8WoJvQcrQaPYw2oefQq2gP2o8+Q8cwwOgYBzPEbDAuxsNCsTgsCZNjy7EirAyrxhqwVqwDu4n1Y8+xdwQSgUXACTYEd0IgYR5BSFhMWE7YSKggHCQ0EdoJNwkDhFHCJyKTqEu0JroR+cQYYjIxh1hILCPWEo8TLxB7iEPENyQSiUMyJ7mQAkmxpFTSEtJG0m5SI+ksqZs0SBojk8naZGuyBzmULCAryIXkneTD5DPkG+Qh8lsKnWJAcaT4U+IoUspqShnlEOU05QZlmDJBVaOaUt2ooVQRNY9aQq2htlKvUYeoEzR1mjnNgxZJS6WtopXTGmgXaPdpr+h0uhHdlR5Ol9BX0svpR+iX6AP0dwwNhhWDx4hnKBmbGAcYZxl3GK+YTKYZ04sZx1QwNzHrmOeZD5lvVVgqtip8FZHKCpVKlSaVGyovVKmqpqreqgtV81XLVI+pXlN9rkZVM1PjqQnUlqtVqp1Q61MbU2epO6iHqmeob1Q/pH5Z/YkGWcNMw09DpFGgsV/jvMYgC2MZs3gsIWsNq4Z1gTXEJrHN2Xx2KruY/R27iz2qqaE5QzNKM1ezUvOUZj8H45hx+Jx0TgnnKKeX836K3hTvKeIpG6Y0TLkxZVxrqpaXllirSKtRq0frvTau7aedpr1Fu1n7gQ5Bx0onXCdHZ4/OBZ3nU9lT3acKpxZNPTr1ri6qa6UbobtEd79up+6Ynr5egJ5Mb6feeb3n+hx9L/1U/W36p/VHDFgGswwkBtsMzhg8xTVxbzwdL8fb8VFDXcNAQ6VhlWGX4YSRudE8o9VGjUYPjGnGXOMk423GbcajJgYmISZLTepN7ppSTbmmKaY7TDtMx83MzaLN1pk1mz0x1zLnm+eb15vft2BaeFostqi2uGVJsuRaplnutrxuhVo5WaVYVVpds0atna0l1rutu6cRp7lOk06rntZnw7Dxtsm2qbcZsOXYBtuutm22fWFnYhdnt8Wuw+6TvZN9un2N/T0HDYfZDqsdWh1+c7RyFDpWOt6azpzuP33F9JbpL2dYzxDP2DPjthPLKcRpnVOb00dnF2e5c4PziIuJS4LLLpc+Lpsbxt3IveRKdPVxXeF60vWdm7Obwu2o26/uNu5p7ofcn8w0nymeWTNz0MPIQ+BR5dE/C5+VMGvfrH5PQ0+BZ7XnIy9jL5FXrdewt6V3qvdh7xc+9j5yn+M+4zw33jLeWV/MN8C3yLfLT8Nvnl+F30N/I/9k/3r/0QCngCUBZwOJgUGBWwL7+Hp8Ib+OPzrbZfay2e1BjKC5QRVBj4KtguXBrSFoyOyQrSH355jOkc5pDoVQfujW0Adh5mGLw34MJ4WHhVeGP45wiFga0TGXNXfR3ENz30T6RJZE3ptnMU85ry1KNSo+qi5qPNo3ujS6P8YuZlnM1VidWElsSxw5LiquNm5svt/87fOH4p3iC+N7F5gvyF1weaHOwvSFpxapLhIsOpZATIhOOJTwQRAqqBaMJfITdyWOCnnCHcJnIi/RNtGI2ENcKh5O8kgqTXqS7JG8NXkkxTOlLOW5hCepkLxMDUzdmzqeFpp2IG0yPTq9MYOSkZBxQqohTZO2Z+pn5mZ2y6xlhbL+xW6Lty8elQfJa7OQrAVZLQq2QqboVFoo1yoHsmdlV2a/zYnKOZarnivN7cyzytuQN5zvn//tEsIS4ZK2pYZLVy0dWOa9rGo5sjxxedsK4xUFK4ZWBqw8uIq2Km3VT6vtV5eufr0mek1rgV7ByoLBtQFr6wtVCuWFfevc1+1dT1gvWd+1YfqGnRs+FYmKrhTbF5cVf9go3HjlG4dvyr+Z3JS0qavEuWTPZtJm6ebeLZ5bDpaql+aXDm4N2dq0Dd9WtO319kXbL5fNKNu7g7ZDuaO/PLi8ZafJzs07P1SkVPRU+lQ27tLdtWHX+G7R7ht7vPY07NXbW7z3/T7JvttVAVVN1WbVZftJ+7P3P66Jqun4lvttXa1ObXHtxwPSA/0HIw6217nU1R3SPVRSj9Yr60cOxx++/p3vdy0NNg1VjZzG4iNwRHnk6fcJ3/ceDTradox7rOEH0x92HWcdL2pCmvKaRptTmvtbYlu6T8w+0dbq3nr8R9sfD5w0PFl5SvNUyWna6YLTk2fyz4ydlZ19fi753GDborZ752PO32oPb++6EHTh0kX/i+c7vDvOXPK4dPKy2+UTV7hXmq86X23qdOo8/pPTT8e7nLuarrlca7nuer21e2b36RueN87d9L158Rb/1tWeOT3dvfN6b/fF9/XfFt1+cif9zsu72Xcn7q28T7xf9EDtQdlD3YfVP1v+3Njv3H9qwHeg89HcR/cGhYPP/pH1jw9DBY+Zj8uGDYbrnjg+OTniP3L96fynQ89kzyaeF/6i/suuFxYvfvjV69fO0ZjRoZfyl5O/bXyl/erA6xmv28bCxh6+yXgzMV70VvvtwXfcdx3vo98PT+R8IH8o/2j5sfVT0Kf7kxmTk/8EA5jz/GMzLdsAADzdaVRYdFhNTDpjb20uYWRvYmUueG1wAAAAAAA8P3hwYWNrZXQgYmVnaW49Iu+7vyIgaWQ9Ilc1TTBNcENlaGlIenJlU3pOVGN6a2M5ZCI/Pgo8eDp4bXBtZXRhIHhtbG5zOng9ImFkb2JlOm5zOm1ldGEvIiB4OnhtcHRrPSJBZG9iZSBYTVAgQ29yZSA1LjUtYzAyMSA3OS4xNTQ5MTEsIDIwMTMvMTAvMjktMTE6NDc6MTYgICAgICAgICI+CiAgIDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+CiAgICAgIDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiCiAgICAgICAgICAgIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIKICAgICAgICAgICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIgogICAgICAgICAgICB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIKICAgICAgICAgICAgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIKICAgICAgICAgICAgeG1sbnM6cGhvdG9zaG9wPSJodHRwOi8vbnMuYWRvYmUuY29tL3Bob3Rvc2hvcC8xLjAvIgogICAgICAgICAgICB4bWxuczp0aWZmPSJodHRwOi8vbnMuYWRvYmUuY29tL3RpZmYvMS4wLyIKICAgICAgICAgICAgeG1sbnM6ZXhpZj0iaHR0cDovL25zLmFkb2JlLmNvbS9leGlmLzEuMC8iPgogICAgICAgICA8eG1wOkNyZWF0b3JUb29sPkFkb2JlIFBob3Rvc2hvcCBDQyAoV2luZG93cyk8L3htcDpDcmVhdG9yVG9vbD4KICAgICAgICAgPHhtcDpDcmVhdGVEYXRlPjIwMTQtMTEtMTRUMTQ6MjU6MDkrMDk6MDA8L3htcDpDcmVhdGVEYXRlPgogICAgICAgICA8eG1wOk1ldGFkYXRhRGF0ZT4yMDE2LTExLTE3VDEyOjE4OjM3KzA5OjAwPC94bXA6TWV0YWRhdGFEYXRlPgogICAgICAgICA8eG1wOk1vZGlmeURhdGU+MjAxNi0xMS0xN1QxMjoxODozNyswOTowMDwveG1wOk1vZGlmeURhdGU+CiAgICAgICAgIDxkYzpmb3JtYXQ+aW1hZ2UvcG5nPC9kYzpmb3JtYXQ+CiAgICAgICAgIDx4bXBNTTpJbnN0YW5jZUlEPnhtcC5paWQ6NWQwN2UzZmUtMWI1Yy0yMzRlLWIxMWItNGMyZDBhMTcwODEwPC94bXBNTTpJbnN0YW5jZUlEPgogICAgICAgICA8eG1wTU06RG9jdW1lbnRJRD54bXAuZGlkOmIwNWY1MjRjLTg5M2MtNDM0MC04NTA0LTlmOGEzMGJkNWMyYzwveG1wTU06RG9jdW1lbnRJRD4KICAgICAgICAgPHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD54bXAuZGlkOmIwNWY1MjRjLTg5M2MtNDM0MC04NTA0LTlmOGEzMGJkNWMyYzwveG1wTU06T3JpZ2luYWxEb2N1bWVudElEPgogICAgICAgICA8eG1wTU06SGlzdG9yeT4KICAgICAgICAgICAgPHJkZjpTZXE+CiAgICAgICAgICAgICAgIDxyZGY6bGkgcmRmOnBhcnNlVHlwZT0iUmVzb3VyY2UiPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6YWN0aW9uPmNyZWF0ZWQ8L3N0RXZ0OmFjdGlvbj4KICAgICAgICAgICAgICAgICAgPHN0RXZ0Omluc3RhbmNlSUQ+eG1wLmlpZDpiMDVmNTI0Yy04OTNjLTQzNDAtODUwNC05ZjhhMzBiZDVjMmM8L3N0RXZ0Omluc3RhbmNlSUQ+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDp3aGVuPjIwMTQtMTEtMTRUMTQ6MjU6MDkrMDk6MDA8L3N0RXZ0OndoZW4+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDpzb2Z0d2FyZUFnZW50PkFkb2JlIFBob3Rvc2hvcCBDQyAoV2luZG93cyk8L3N0RXZ0OnNvZnR3YXJlQWdlbnQ+CiAgICAgICAgICAgICAgIDwvcmRmOmxpPgogICAgICAgICAgICAgICA8cmRmOmxpIHJkZjpwYXJzZVR5cGU9IlJlc291cmNlIj4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OmFjdGlvbj5zYXZlZDwvc3RFdnQ6YWN0aW9uPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6aW5zdGFuY2VJRD54bXAuaWlkOjYzYTU0MTYzLWNiNDgtNWY0NS1hODU4LWM2OWVmNzAzNDQ2ZTwvc3RFdnQ6aW5zdGFuY2VJRD4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OndoZW4+MjAxNC0xMS0xNFQxNDo1NTo1OCswOTowMDwvc3RFdnQ6d2hlbj4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OnNvZnR3YXJlQWdlbnQ+QWRvYmUgUGhvdG9zaG9wIENDIChXaW5kb3dzKTwvc3RFdnQ6c29mdHdhcmVBZ2VudD4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OmNoYW5nZWQ+Lzwvc3RFdnQ6Y2hhbmdlZD4KICAgICAgICAgICAgICAgPC9yZGY6bGk+CiAgICAgICAgICAgICAgIDxyZGY6bGkgcmRmOnBhcnNlVHlwZT0iUmVzb3VyY2UiPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6YWN0aW9uPnNhdmVkPC9zdEV2dDphY3Rpb24+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDppbnN0YW5jZUlEPnhtcC5paWQ6NWQwN2UzZmUtMWI1Yy0yMzRlLWIxMWItNGMyZDBhMTcwODEwPC9zdEV2dDppbnN0YW5jZUlEPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6d2hlbj4yMDE2LTExLTE3VDEyOjE4OjM3KzA5OjAwPC9zdEV2dDp3aGVuPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6c29mdHdhcmVBZ2VudD5BZG9iZSBQaG90b3Nob3AgQ0MgKFdpbmRvd3MpPC9zdEV2dDpzb2Z0d2FyZUFnZW50PgogICAgICAgICAgICAgICAgICA8c3RFdnQ6Y2hhbmdlZD4vPC9zdEV2dDpjaGFuZ2VkPgogICAgICAgICAgICAgICA8L3JkZjpsaT4KICAgICAgICAgICAgPC9yZGY6U2VxPgogICAgICAgICA8L3htcE1NOkhpc3Rvcnk+CiAgICAgICAgIDxwaG90b3Nob3A6Q29sb3JNb2RlPjM8L3Bob3Rvc2hvcDpDb2xvck1vZGU+CiAgICAgICAgIDxwaG90b3Nob3A6SUNDUHJvZmlsZT5zUkdCIElFQzYxOTY2LTIuMTwvcGhvdG9zaG9wOklDQ1Byb2ZpbGU+CiAgICAgICAgIDxwaG90b3Nob3A6RG9jdW1lbnRBbmNlc3RvcnM+CiAgICAgICAgICAgIDxyZGY6QmFnPgogICAgICAgICAgICAgICA8cmRmOmxpPnhtcC5kaWQ6N2YyOTYxMjEtMjc4Mi0xMDQ4LWFjNDItM2I2ZmFlYzExMWMxPC9yZGY6bGk+CiAgICAgICAgICAgICAgIDxyZGY6bGk+eG1wLmRpZDpmNTQ3ZmVkNi04ZGJlLTdlNGUtOTk2Yy1hOTg0ZTBkNDliNDk8L3JkZjpsaT4KICAgICAgICAgICAgPC9yZGY6QmFnPgogICAgICAgICA8L3Bob3Rvc2hvcDpEb2N1bWVudEFuY2VzdG9ycz4KICAgICAgICAgPHRpZmY6T3JpZW50YXRpb24+MTwvdGlmZjpPcmllbnRhdGlvbj4KICAgICAgICAgPHRpZmY6WFJlc29sdXRpb24+NzIwMDAwLzEwMDAwPC90aWZmOlhSZXNvbHV0aW9uPgogICAgICAgICA8dGlmZjpZUmVzb2x1dGlvbj43MjAwMDAvMTAwMDA8L3RpZmY6WVJlc29sdXRpb24+CiAgICAgICAgIDx0aWZmOlJlc29sdXRpb25Vbml0PjI8L3RpZmY6UmVzb2x1dGlvblVuaXQ+CiAgICAgICAgIDxleGlmOkNvbG9yU3BhY2U+MTwvZXhpZjpDb2xvclNwYWNlPgogICAgICAgICA8ZXhpZjpQaXhlbFhEaW1lbnNpb24+NDQ8L2V4aWY6UGl4ZWxYRGltZW5zaW9uPgogICAgICAgICA8ZXhpZjpQaXhlbFlEaW1lbnNpb24+NDwvZXhpZjpQaXhlbFlEaW1lbnNpb24+CiAgICAgIDwvcmRmOkRlc2NyaXB0aW9uPgogICA8L3JkZjpSREY+CjwveDp4bXBtZXRhPgogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgIAo8P3hwYWNrZXQgZW5kPSJ3Ij8+lEZtiwAAACBjSFJNAAB6JQAAgIMAAPn/AACA6QAAdTAAAOpgAAA6mAAAF2+SX8VGAAABp0lEQVR42lyQQUiTcRyGH/+tXb5tFn3a1CksLCOam9Hw6mEL8lCL6qAigeymJnUQwYMI6lAYEbUJQ9EFI0GhQ6f4vAh2a1QMwRjFOnzmmNDEHYa6/TwMPPjcX3jeByE/f2dayAt5Uf1x7nsk0bL50iMJjyTcMhpYGtr8xquJ5gXhRcSLOL2RbhFJp9PumAReL7lj4o4J3l+qIyWzRAa9kkSSiHHr3wpRJU+JR5VElYhVxS8hViVWBQICABaWHZ0H99AdAD8eaEZ5DH/2uv0mt4GdXLXsLBwWehr0k4ZM7w1XKZzpKbmKtXFIz5VPnB49B3y8ZrNjzzSFXcclup4DlH82nlZ9w/wxNF8QADWsGQbBIMBbzql71vwYWN9LAAOtDwFjvB1wjgSA+ukvQMvvLeDIdhXIYgXWwh+AsXefAdM/Bey9mQOG2leBeF8W+GoCTC72A4/MFJB2tQGpfROoO67UBADLvr0AsOwA1Psm4O7fy8AAfmCjaABH/21A5VQDNCznD2zVYq0H8OmKCRQrGkDXDLC7kwREV4AvBPB9uw3gSehCibMBAP5Qm8qNfqgzAAAAAElFTkSuQmCC";

  // src/script.js
  var import_perlin = __toESM(require_perlin());
  var app;
  var PALETTE_WIDTH = 32;
  var PALETTE_HEIGHT = 16;
  var PALETTE_PIXELS = PALETTE_WIDTH * PALETTE_HEIGHT;
  var PALETTE_SKY_INDEX = 0;
  var PALETTE_FOG_INDEX = 3;
  var PALETTE_WATER_TOP_INDEX = 12;
  var PALETTE_WATER_BOTTOM_INDEX = 15;
  var PALETTE_WATER_CLOSE_INDEX = 18;
  var PALETTE_WATER_FAR_INDEX = 21;
  var PALETTE_WATER_HIGHLIGHT_INDEX = 24;
  async function ImportedImageToBlob(image) {
    return fetch(image).then(function(res) {
      return res.blob();
    });
  }
  function InterpolateLinear(a4, b3, w2) {
    return a4 + (b3 - a4) * w2;
  }
  function InterpolateLinear3(a4, b3, w2) {
    return [
      InterpolateLinear(a4[0], b3[0], w2),
      InterpolateLinear(a4[1], b3[1], w2),
      InterpolateLinear(a4[2], b3[2], w2)
    ];
  }
  var EffectColor = class {
    constructor() {
      this.data = new Uint8Array(2 * 4 * 3);
    }
  };
  var EffectColorGroup = class {
    constructor() {
      this.effectColors = [];
    }
    LoadFromBitmap(bitmap) {
      const imgData = new BitmapImageData(bitmap);
      let color = 0;
      while (color * 2 < imgData.imgData.width) {
        const effectColor = new EffectColor();
        for (let x2 = 0; x2 < 2; x2++) {
          for (let y3 = 0; y3 < 4; y3++) {
            const imgIndex = (color * 2 + x2 + y3 * imgData.imgData.width) * 4;
            const effectIndex = (x2 + y3 * 2) * 3;
            effectColor.data[effectIndex] = imgData.imgData.data[imgIndex];
            effectColor.data[effectIndex + 1] = imgData.imgData.data[imgIndex + 1];
            effectColor.data[effectIndex + 2] = imgData.imgData.data[imgIndex + 2];
          }
        }
        this.effectColors[color] = effectColor;
        color++;
      }
    }
  };
  var Water = class {
    constructor() {
      this.height = 200;
      this.amplitude = 5;
      this.wavelength = 100;
      this.front = false;
      this.heightCache = [];
      this.backHeightCache = [];
      this.highlightCache = [];
      this.ChangeHeight(this.height);
    }
    ChangeHeight(height) {
      this.height = height;
      for (let i9 = 0; i9 < 1400; i9++) {
        this.heightCache[i9] = Math.sin(i9 * Math.PI / this.wavelength) / 2 * this.amplitude + this.height;
        this.backHeightCache[i9] = Math.sin((i9 - 100) * Math.PI / 200) / 2 * 4 + this.height + 20;
        this.highlightCache[i9] = Math.max((Math.sin(i9 * Math.PI / 200) - 0.4) / 0.6, 0);
      }
    }
    Sample(x2, y3) {
      const height = this.heightCache[x2];
      const backHeight = this.backHeightCache[x2];
      if (y3 < height) {
        return 1;
      } else if (y3 < backHeight) {
        const percentage = (y3 - height) / (backHeight - height);
        return 1 + Math.floor(percentage * 29);
      } else {
        return 0;
      }
    }
    SampleHighlight(x2) {
      return this.highlightCache[x2];
    }
  };
  var Grime = class {
    constructor() {
      this.width = 800;
      this.height = 1e3;
      this.frequency = 0.015;
      this.intensity = 0.5;
      this.data = new Float32Array(this.width * this.height);
      for (let x2 = 0; x2 < this.width; x2++) {
        for (let y3 = 0; y3 < this.height; y3++) {
          const index = x2 + y3 * this.width;
          const xCoord = x2 * this.frequency;
          const yCoord = y3 * this.frequency;
          const noiseValue = (import_perlin.default.noise.simplex2(
            xCoord + import_perlin.default.noise.simplex2(xCoord, yCoord),
            yCoord + import_perlin.default.noise.simplex2(xCoord, yCoord)
          ) + 1) / 2;
          const value = Math.max(Math.min(noiseValue * 1.2, 1) - 0.1, 0);
          this.data[index] = value;
        }
      }
    }
    // 0 - 1
    Sample(x2, y3) {
      const pixelX = Math.floor(x2 * this.width);
      const pixelY = Math.floor(y3 * this.height);
      const index = pixelX + pixelY * this.width;
      return this.data[index];
    }
  };
  var RoomTexture = class {
    constructor(canvas, palette) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.palette = palette;
      this.originalImgData = null;
      this.cachedImgData = null;
      this.rainMode = false;
      this.effectColorA = null;
      this.effectColorB = null;
      this.water = null;
      this.grime = null;
    }
    SetEffectColorA(effectColor) {
      this.effectColorA = effectColor;
    }
    SetEffectColorB(effectColor) {
      this.effectColorB = effectColor;
    }
    BakeRoomAndShow() {
      if (this.originalImgData == null) return;
      const width = this.canvas.width;
      const height = this.canvas.height;
      const source = this.originalImgData.data;
      const dest = this.cachedImgData.data;
      const palette = this.palette.data;
      const starting_row = this.rainMode ? 15 : 7;
      const indexOffset = this.rainMode ? 32 * 8 * 3 : 0;
      const palette_sky_i = indexOffset;
      const palette_fog_i = 3 + indexOffset;
      const palette_shortcut_i = 30 + indexOffset;
      const palette_water_top_i = 12 + indexOffset;
      const palette_water_bottom_i = 15 + indexOffset;
      const palette_water_close_i = 18 + indexOffset;
      const palette_water_far_i = 21 + indexOffset;
      const palette_water_highlight_i = 24 + indexOffset;
      const palette_grime_i = PALETTE_WIDTH * 3 + indexOffset;
      const fog_intensity = (255 - palette[27 + indexOffset]) / 255;
      for (let x2 = 0; x2 < width; x2++) {
        for (let y3 = 0; y3 < height; y3++) {
          const pixel_i = (x2 + y3 * width) * 4;
          dest[pixel_i + 3] = 255;
          const red = source[pixel_i];
          const green = source[pixel_i + 1];
          const blue = source[pixel_i + 2];
          const isSky = red == 255 && green == 255 && blue == 255;
          const waterSample = this.water != null ? this.water.Sample(x2, height - y3) : 0;
          const waterDepth = this.water != null ? waterSample - 1 + (this.water.front ? -4 : 0) : 0;
          const depth = (red - 1) % 30;
          if (waterSample > 1 && (depth > waterDepth || isSky)) {
            const weight = (waterSample - 1) / 29;
            dest[pixel_i] = InterpolateLinear(palette[palette_water_close_i], palette[palette_water_far_i], weight);
            dest[pixel_i + 1] = InterpolateLinear(palette[palette_water_close_i + 1], palette[palette_water_far_i + 1], weight);
            dest[pixel_i + 2] = InterpolateLinear(palette[palette_water_close_i + 2], palette[palette_water_far_i + 2], weight);
            const highlight = this.water.SampleHighlight(x2);
            const highlightIntensity = InterpolateLinear(0.5, 1 - fog_intensity, weight);
            const highlightWeight = highlight * highlightIntensity;
            dest[pixel_i] = InterpolateLinear(dest[pixel_i], palette[palette_water_highlight_i], highlightWeight);
            dest[pixel_i + 1] = InterpolateLinear(dest[pixel_i + 1], palette[palette_water_highlight_i + 1], highlightWeight);
            dest[pixel_i + 2] = InterpolateLinear(dest[pixel_i + 2], palette[palette_water_highlight_i + 2], highlightWeight);
            continue;
          }
          if (waterSample == 1 && isSky) {
            dest[pixel_i] = palette[palette_water_top_i];
            dest[pixel_i + 1] = palette[palette_water_top_i + 1];
            dest[pixel_i + 2] = palette[palette_water_top_i + 2];
            continue;
          }
          if (isSky) {
            dest[pixel_i] = palette[palette_sky_i];
            dest[pixel_i + 1] = palette[palette_sky_i + 1];
            dest[pixel_i + 2] = palette[palette_sky_i + 2];
            continue;
          }
          if (waterSample == 1 && depth > waterDepth) {
            const weight = depth / 29;
            dest[pixel_i] = InterpolateLinear(palette[palette_water_bottom_i], palette[palette_water_top_i], weight);
            dest[pixel_i + 1] = InterpolateLinear(palette[palette_water_bottom_i + 1], palette[palette_water_top_i + 1], weight);
            dest[pixel_i + 2] = InterpolateLinear(palette[palette_water_bottom_i + 2], palette[palette_water_top_i + 2], weight);
            continue;
          }
          const shade = Math.floor((red - 1) / 30);
          const fog_weight = depth / 29 * fog_intensity;
          let palette_i;
          if (green == 8) {
            palette_i = palette_shortcut_i;
          } else {
            const targetShade = this.rainMode && shade > 2 ? shade - 3 : shade;
            palette_i = (depth + (starting_row - targetShade) * PALETTE_WIDTH) * 3;
          }
          let r8 = palette[palette_i];
          let g2 = palette[palette_i + 1];
          let b3 = palette[palette_i + 2];
          if (green == 1 || green == 2) {
            const effectColor = green == 1 ? this.effectColorA : this.effectColorB;
            const offset3 = (shade <= 2 ? 3 : 0) + (this.rainMode ? 12 : 0);
            const effectR = InterpolateLinear(effectColor.data[0 + offset3], effectColor.data[6 + offset3], depth / 29);
            const effectG = InterpolateLinear(effectColor.data[1 + offset3], effectColor.data[7 + offset3], depth / 29);
            const effectB = InterpolateLinear(effectColor.data[2 + offset3], effectColor.data[8 + offset3], depth / 29);
            r8 = InterpolateLinear(r8, effectR, blue / 255);
            g2 = InterpolateLinear(g2, effectG, blue / 255);
            b3 = InterpolateLinear(b3, effectB, blue / 255);
          } else if (green == 3) {
            r8 = InterpolateLinear(r8, 255, blue / 255);
            g2 = InterpolateLinear(g2, 255, blue / 255);
            b3 = InterpolateLinear(b3, 255, blue / 255);
          } else if (green == 4 && this.grime != null) {
            const grime = (this.grime.Sample(x2 / width, y3 / height) + depth / 8) % 1;
            const grimeIntensity = 0.2 * this.grime.intensity;
            const grimePaletteIndex = palette_grime_i + Math.floor(grime * 32) * 3;
            r8 = InterpolateLinear(r8, palette[grimePaletteIndex], grimeIntensity);
            g2 = InterpolateLinear(g2, palette[grimePaletteIndex + 1], grimeIntensity);
            b3 = InterpolateLinear(b3, palette[grimePaletteIndex + 2], grimeIntensity);
          }
          dest[pixel_i] = InterpolateLinear(r8, palette[palette_fog_i], fog_weight);
          dest[pixel_i + 1] = InterpolateLinear(g2, palette[palette_fog_i + 1], fog_weight);
          dest[pixel_i + 2] = InterpolateLinear(b3, palette[palette_fog_i + 2], fog_weight);
        }
      }
      this.ctx.putImageData(this.cachedImgData, 0, 0);
    }
    LoadFromBitmap(bitmap) {
      this.canvas.width = bitmap.width;
      this.canvas.height = bitmap.height;
      this.ctx.drawImage(bitmap, 0, 0);
      this.originalImgData = this.ctx.getImageData(0, 0, bitmap.width, bitmap.height);
      this.cachedImgData = this.ctx.createImageData(bitmap.width, bitmap.height);
      this.BakeRoomAndShow();
    }
  };
  var BitmapImageData = class {
    constructor(bitmap) {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      ctx.drawImage(bitmap, 0, 0);
      this.imgData = ctx.getImageData(0, 0, bitmap.width, bitmap.height);
    }
  };
  var Palette = class {
    constructor() {
      this.data = new Uint8Array(PALETTE_WIDTH * PALETTE_HEIGHT * 3);
      this.changed = false;
    }
    LoadFromBitmap(bitmap) {
      const imgData = new BitmapImageData(bitmap);
      for (let i9 = 0; i9 < PALETTE_PIXELS; i9++) {
        const paletteI = i9 * 3;
        const imgI = i9 * 4;
        this.data[paletteI] = imgData.imgData.data[imgI];
        this.data[paletteI + 1] = imgData.imgData.data[imgI + 1];
        this.data[paletteI + 2] = imgData.imgData.data[imgI + 2];
      }
      this.changed = true;
    }
    CopyFromPalette(palette) {
      for (let i9 = 0; i9 < this.data.length; i9++) {
        this.data[i9] = palette.data[i9];
      }
    }
    ChangeColorAtIndex(index, rgb) {
      this.data[index] = rgb[0];
      this.data[index + 1] = rgb[1];
      this.data[index + 2] = rgb[2];
      this.changed = true;
    }
    GetColorAtIndex(index) {
      return [this.data[index], this.data[index + 1], this.data[index + 2]];
    }
    PredictRowIntoArray(offset3, intoArray) {
      intoArray[0] = [this.data[offset3], this.data[offset3 + 1], this.data[offset3 + 2]];
      intoArray[1] = [this.data[offset3 + 30], this.data[offset3 + 31], this.data[offset3 + 32]];
      intoArray[2] = [this.data[offset3 + 54], this.data[offset3 + 55], this.data[offset3 + 56]];
      intoArray[3] = [this.data[offset3 + 78], this.data[offset3 + 79], this.data[offset3 + 80]];
    }
  };
  var ColorUI = class {
    constructor(name, eventCallback) {
      this.colorUI = document.querySelector("#" + name + "_colorPicker");
      this.isMousedown = false;
      this.colorUI.addEventListener("input", eventCallback);
      this.colorUI.addEventListener("mousedown", () => {
        this.isMousedown = true;
      });
      this.colorUI.addEventListener("mouseup", () => {
        this.isMousedown = false;
      });
      this.colorUI.addEventListener("mouseenter", () => {
        app.hoveringColorUI = this;
      });
      this.colorUI.addEventListener("mouseleave", () => {
        app.hoveringColorUI = null;
        if (this.isMousedown) {
          app.OnColorUIDragging(this);
        }
        this.isMousedown = false;
      });
    }
    SetRGBValue(rgb) {
      this.colorUI.value = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
    }
    GetRGBValue() {
      return HexToRGB(this.colorUI.getFormattedValue("hex"));
    }
  };
  var ColorUIsRow = class {
    constructor(name, eventCallback, count = 4) {
      this.colorUIs = [];
      for (let i9 = 1; i9 <= count; i9++) {
        this.colorUIs.push(new ColorUI(name + i9, eventCallback));
      }
    }
    SetDisabled(bool) {
      for (const colorUI of this.colorUIs) {
        colorUI.colorUI.disabled = bool;
      }
    }
    SetRGBValues(rgbs) {
      for (let i9 = 0; i9 < this.colorUIs.length; i9++) {
        this.colorUIs[i9].SetRGBValue(rgbs[i9]);
      }
    }
    GetRGBValues() {
      let result = [];
      for (const colorUI of this.colorUIs) {
        result.push(colorUI.GetRGBValue());
      }
      return result;
    }
  };
  var PaletteInputs = class {
    constructor() {
      this.skyColorUI = new ColorUI("sky", OnPaletteInputChanged);
      this.fogColorUI = new ColorUI("fog", OnPaletteInputChanged);
      this.upColorUIs = new ColorUIsRow("up", OnPaletteInputChanged);
      this.middleColorUIs = new ColorUIsRow("middle", OnPaletteInputChanged);
      this.downColorUIs = new ColorUIsRow("down", OnPaletteInputChanged);
      this.upLitColorUIs = new ColorUIsRow("upU", OnPaletteInputChanged);
      this.middleLitColorUIs = new ColorUIsRow("middleU", OnPaletteInputChanged);
      this.downLitColorUIs = new ColorUIsRow("downU", OnPaletteInputChanged);
      this.waterTopColorUI = new ColorUI("waterTop", OnPaletteInputChanged);
      this.waterBottomColorUI = new ColorUI("waterBottom", OnPaletteInputChanged);
      this.waterCloseColorUI = new ColorUI("waterClose", OnPaletteInputChanged);
      this.waterFarColorUI = new ColorUI("waterFar", OnPaletteInputChanged);
      this.waterHighlightColorUI = new ColorUI("waterHighlight", OnPaletteInputChanged);
      this.grimeColorUIs = new ColorUIsRow("grime", OnPaletteInputChanged, 7);
      this.fogIntensityUI = document.querySelector("#fogIntensity");
      this.fogIntensityUI.addEventListener("input", OnPaletteInputChanged);
    }
    ReadIntoData(paletteData) {
      paletteData.skyColor = this.skyColorUI.GetRGBValue();
      paletteData.fogColor = this.fogColorUI.GetRGBValue();
      paletteData.upColors = this.upColorUIs.GetRGBValues();
      paletteData.middleColors = this.middleColorUIs.GetRGBValues();
      paletteData.downColors = this.downColorUIs.GetRGBValues();
      paletteData.upLitColors = this.upLitColorUIs.GetRGBValues();
      paletteData.middleLitColors = this.middleLitColorUIs.GetRGBValues();
      paletteData.downLitColors = this.downLitColorUIs.GetRGBValues();
      paletteData.waterTopColor = this.waterTopColorUI.GetRGBValue();
      paletteData.waterBottomColor = this.waterBottomColorUI.GetRGBValue();
      paletteData.waterCloseColor = this.waterCloseColorUI.GetRGBValue();
      paletteData.waterFarColor = this.waterFarColorUI.GetRGBValue();
      paletteData.waterHighlightColor = this.waterHighlightColorUI.GetRGBValue();
      paletteData.grimeColors = this.grimeColorUIs.GetRGBValues();
      paletteData.fogIntensity = this.fogIntensityUI.value;
    }
    ReadFromData(paletteData) {
      this.fogColorUI.SetRGBValue(paletteData.fogColor);
      this.skyColorUI.SetRGBValue(paletteData.skyColor);
      this.upColorUIs.SetRGBValues(paletteData.upColors);
      this.middleColorUIs.SetRGBValues(paletteData.middleColors);
      this.downColorUIs.SetRGBValues(paletteData.downColors);
      this.upLitColorUIs.SetRGBValues(paletteData.upLitColors);
      this.middleLitColorUIs.SetRGBValues(paletteData.middleLitColors);
      this.downLitColorUIs.SetRGBValues(paletteData.downLitColors);
      this.waterTopColorUI.SetRGBValue(paletteData.waterTopColor);
      this.waterBottomColorUI.SetRGBValue(paletteData.waterBottomColor);
      this.waterCloseColorUI.SetRGBValue(paletteData.waterCloseColor);
      this.waterFarColorUI.SetRGBValue(paletteData.waterFarColor);
      this.waterHighlightColorUI.SetRGBValue(paletteData.waterHighlightColor);
      this.grimeColorUIs.SetRGBValues(paletteData.grimeColors);
      this.fogIntensityUI.value = paletteData.fogIntensity;
    }
  };
  function OnPaletteInputChanged(e10) {
    app.paletteInputs.ReadIntoData(app.paletteData);
    app.UpdateColorPalette();
  }
  var PaletteInputData = class {
    constructor() {
      this.skyColor = null;
      this.fogColor = null;
      this.upColors = [];
      this.middleColors = [];
      this.downColors = [];
      this.upLitColors = [];
      this.middleLitColors = [];
      this.downLitColors = [];
      this.waterTopColor = null;
      this.waterBottomColor = null;
      this.waterCloseColor = null;
      this.waterFarColor = null;
      this.waterHiglightColor = null;
      this.grimeColors = [];
      this.fogIntensity = 0;
    }
    CopyFromData(paletteData) {
      this.skyColor = structuredClone(paletteData.skyColor);
      this.fogColor = structuredClone(paletteData.fogColor);
      this.upColors = structuredClone(paletteData.upColors);
      this.middleColors = structuredClone(paletteData.middleColors);
      this.downColors = structuredClone(paletteData.downColors);
      this.upLitColors = structuredClone(paletteData.upLitColors);
      this.middleLitColors = structuredClone(paletteData.middleLitColors);
      this.downLitColors = structuredClone(paletteData.downLitColors);
      this.waterTopColor = structuredClone(paletteData.waterTopColor);
      this.waterBottomColor = structuredClone(paletteData.waterBottomColor);
      this.waterCloseColor = structuredClone(paletteData.waterCloseColor);
      this.waterFarColor = structuredClone(paletteData.waterFarColor);
      this.waterHighlightColor = structuredClone(paletteData.waterHighlightColor);
      this.grimeColors = structuredClone(paletteData.grimeColors);
      this.fogIntensity = paletteData.fogIntensity;
    }
    PredictFromPalette(palette, rain) {
      const indexOffset = rain == true ? PALETTE_WIDTH * 8 * 3 : 0;
      const skyOffset = indexOffset;
      const fogOffset = 3 + indexOffset;
      const terrainOffset = PALETTE_WIDTH * 2 * 3 + indexOffset;
      this.skyColor = [palette.data[skyOffset], palette.data[skyOffset + 1], palette.data[skyOffset + 2]];
      this.fogColor = [palette.data[fogOffset], palette.data[fogOffset + 1], palette.data[fogOffset + 2]];
      palette.PredictRowIntoArray(terrainOffset, this.upLitColors);
      palette.PredictRowIntoArray(terrainOffset + PALETTE_WIDTH * 3, this.middleLitColors);
      palette.PredictRowIntoArray(terrainOffset + PALETTE_WIDTH * 3 * 2, this.downLitColors);
      palette.PredictRowIntoArray(terrainOffset + PALETTE_WIDTH * 3 * 3, this.upColors);
      palette.PredictRowIntoArray(terrainOffset + PALETTE_WIDTH * 3 * 4, this.middleColors);
      palette.PredictRowIntoArray(terrainOffset + PALETTE_WIDTH * 3 * 5, this.downColors);
      this.waterTopColor = palette.GetColorAtIndex(PALETTE_WATER_TOP_INDEX + indexOffset);
      this.waterBottomColor = palette.GetColorAtIndex(PALETTE_WATER_BOTTOM_INDEX + indexOffset);
      this.waterFarColor = palette.GetColorAtIndex(PALETTE_WATER_FAR_INDEX + indexOffset);
      this.waterCloseColor = palette.GetColorAtIndex(PALETTE_WATER_CLOSE_INDEX + indexOffset);
      this.waterHighlightColor = palette.GetColorAtIndex(PALETTE_WATER_HIGHLIGHT_INDEX + indexOffset);
      const grimeIndex = PALETTE_WIDTH * 3 + indexOffset;
      this.grimeColors = [
        palette.GetColorAtIndex(grimeIndex),
        palette.GetColorAtIndex(grimeIndex + 15),
        palette.GetColorAtIndex(grimeIndex + 30),
        palette.GetColorAtIndex(grimeIndex + 45),
        palette.GetColorAtIndex(grimeIndex + 63),
        palette.GetColorAtIndex(grimeIndex + 78),
        palette.GetColorAtIndex(grimeIndex + 93)
      ];
      this.fogIntensity = 255 - palette.data[27 + indexOffset];
    }
  };
  var PaletteSectionPainter = class {
    constructor(paletteData) {
      this.paletteData = paletteData;
      this.upPainter = new PaletteTerrainPainter(paletteData.upColors);
      this.middlePainter = new PaletteTerrainPainter(paletteData.middleColors);
      this.downPainter = new PaletteTerrainPainter(paletteData.downColors);
      this.upLitPainter = new PaletteTerrainPainter(paletteData.upLitColors);
      this.middleLitPainter = new PaletteTerrainPainter(paletteData.middleLitColors);
      this.downLitPainter = new PaletteTerrainPainter(paletteData.downLitColors);
      this.grimeRow = new RGBInterpolationMap();
      this.grimeRow.blendMode = false;
      for (let i9 = 0; i9 < paletteData.grimeColors.length; i9++) {
        this.grimeRow.Add(paletteData.grimeColors[i9], i9 / (paletteData.grimeColors.length - 1));
      }
    }
    Paint(palette, y3, useLit) {
      if (useLit) {
        this.upLitPainter.Paint(palette, y3 + 2);
        this.middleLitPainter.Paint(palette, y3 + 3);
        this.downLitPainter.Paint(palette, y3 + 4);
      } else {
        this.upPainter.Paint(palette, y3 + 2);
        this.middlePainter.Paint(palette, y3 + 3);
        this.downPainter.Paint(palette, y3 + 4);
      }
      this.upPainter.Paint(palette, y3 + 5);
      this.middlePainter.Paint(palette, y3 + 6);
      this.downPainter.Paint(palette, y3 + 7);
      const offset3 = y3 * PALETTE_WIDTH * 3;
      palette.ChangeColorAtIndex(PALETTE_SKY_INDEX + offset3, this.paletteData.skyColor);
      palette.ChangeColorAtIndex(PALETTE_FOG_INDEX + offset3, this.paletteData.fogColor);
      palette.ChangeColorAtIndex(PALETTE_WATER_TOP_INDEX + offset3, this.paletteData.waterTopColor);
      palette.ChangeColorAtIndex(PALETTE_WATER_BOTTOM_INDEX + offset3, this.paletteData.waterBottomColor);
      palette.ChangeColorAtIndex(PALETTE_WATER_CLOSE_INDEX + offset3, this.paletteData.waterCloseColor);
      palette.ChangeColorAtIndex(PALETTE_WATER_FAR_INDEX + offset3, this.paletteData.waterFarColor);
      palette.ChangeColorAtIndex(PALETTE_WATER_HIGHLIGHT_INDEX + offset3, this.paletteData.waterHighlightColor);
      const grimeOffset = PALETTE_WIDTH * 3 + offset3;
      for (let i9 = 0; i9 < 32; i9++) {
        palette.ChangeColorAtIndex(grimeOffset + i9 * 3, this.grimeRow.Get(i9 / 31));
      }
      const fogIntensity = 255 - this.paletteData.fogIntensity;
      palette.ChangeColorAtIndex(27 + offset3, [fogIntensity, fogIntensity, fogIntensity]);
    }
  };
  var PaletteTexture = class {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.imgData = this.ctx.createImageData(PALETTE_WIDTH, PALETTE_HEIGHT);
    }
    LoadFromPalette(palette) {
      for (let i9 = 0; i9 < PALETTE_WIDTH * PALETTE_HEIGHT; i9++) {
        const paletteI = i9 * 3;
        const pixelI = i9 * 4;
        this.imgData.data[pixelI] = palette.data[paletteI];
        this.imgData.data[pixelI + 1] = palette.data[paletteI + 1];
        this.imgData.data[pixelI + 2] = palette.data[paletteI + 2];
        this.imgData.data[pixelI + 3] = 255;
      }
      this.canvas.width = PALETTE_WIDTH;
      this.canvas.height = PALETTE_HEIGHT;
      this.ctx.putImageData(this.imgData, 0, 0);
    }
  };
  var SelectUI = class {
    constructor(options, defaultOption) {
      this.select = document.createElement("wa-select");
      this.select.size = "xs";
      this.select.classList.add("selectSmall");
      for (const option of options) {
        const optionUI = document.createElement("wa-option");
        optionUI.value = option.toLowerCase();
        optionUI.textContent = option;
        this.select.appendChild(optionUI);
      }
      this.select.value = defaultOption.toLowerCase();
    }
    AppendTo(parent) {
      parent.appendChild(this.select);
    }
  };
  var EffectPanelUI = class {
    constructor(configuration, FX) {
      this.div = document.createElement("div");
      const title = document.createElement("p");
      title.classList.add("sectionP");
      title.textContent = FX.name;
      this.div.appendChild(title);
      const subDiv = document.createElement("div");
      const text = document.createElement("p");
      const text2 = document.createElement("p");
      const selectLocal = new SelectUI(["All", "Terrain", "Unlit", "Lit"], FX.sectionLocal);
      const selectSection = new SelectUI(["Both", "Normal", "Rain"], FX.sectionSection);
      subDiv.classList.add("rowDiv");
      text.textContent = "Section";
      text.classList.add("configP");
      text2.textContent = "In";
      text2.classList.add("alignedP");
      selectLocal.select.addEventListener("input", () => {
        FX.SetValue("sectionLocal", selectLocal.select.value);
      });
      selectSection.select.addEventListener("input", () => {
        FX.SetValue("sectionSection", selectSection.select.value);
      });
      subDiv.appendChild(text);
      selectLocal.AppendTo(subDiv);
      subDiv.appendChild(text2);
      selectSection.AppendTo(subDiv);
      this.div.appendChild(subDiv);
      for (const id3 in configuration) {
        const config = configuration[id3];
        const subDiv2 = document.createElement("div");
        const text3 = document.createElement("p");
        subDiv2.classList.add("rowDiv");
        text3.textContent = config.display;
        text3.classList.add("configP");
        subDiv2.appendChild(text3);
        if (config.type == "slider") {
          const slider = document.createElement("wa-slider");
          slider.min = config.min || 0;
          slider.max = config.max || 1;
          slider.value = FX.GetValue(id3);
          slider.addEventListener("input", (e10) => {
            FX.SetValue(id3, slider.value);
          });
          subDiv2.appendChild(slider);
        } else if (config.type == "color") {
          const color = document.createElement("wa-color-picker");
          color.size = "xs";
          color.value = FX.GetValue(id3);
          color.addEventListener("input", () => {
            FX.SetValue(id3, color.getFormattedValue("hex"));
          });
          subDiv2.appendChild(color);
        }
        this.div.appendChild(subDiv2);
      }
    }
    Destroy() {
      this.div.remove();
    }
  };
  var Effect = class {
    constructor(FX, listUI) {
      this.FX = FX;
      this.listUI = listUI;
      this.effectItemUI = new EffectUI(listUI, this);
      this.effectPanelUI = new EffectPanelUI(FX.configuration, this.FX);
    }
    Destroy() {
      this.effectItemUI.Destroy();
      this.effectPanelUI.Destroy();
    }
  };
  var BaseFX = class {
    constructor() {
      this.name = "Effect";
      this.disabled = false;
      this.sectionLocal = "terrain";
      this.sectionSection = "both";
    }
    SetValue(key, value) {
      this[key] = value;
      app.UpdateColorPalette();
    }
    GetValue(key) {
      return this[key];
    }
    ShouldPaint(pixelIndex) {
      if (this.sectionSection == "normal" && pixelIndex >= 8 * 32) return false;
      if (this.sectionSection == "rain" && pixelIndex < 8 * 32) return false;
      const localI = pixelIndex % (8 * 32);
      if (localI > 1 && localI < 4) return false;
      if (localI > 8 && localI < 32) return false;
      if (localI > 64 && localI % 32 > 29) return false;
      if (this.sectionLocal == "terrain" && localI < 2 * 32) return false;
      if (this.sectionLocal == "unlit" && localI < 5 * 32) return false;
      if (this.sectionLocal == "lit" && (localI < 2 * 32 || localI >= 5 * 32)) return false;
      return true;
    }
  };
  var FX_Darken = class extends BaseFX {
    constructor() {
      super();
      this.name = "Darken";
      this.darkness = 20;
      this.configuration = {
        "darkness": {
          "display": "Darkness",
          "type": "slider",
          "min": 0,
          "max": 100
        }
      };
    }
    ApplyEffect(palette) {
      for (let i9 = 0; i9 < PALETTE_PIXELS; i9++) {
        if (this.ShouldPaint(i9)) {
          const index = i9 * 3;
          palette.data[index] = Math.max(palette.data[index] - this.darkness, 0);
          palette.data[index + 1] = Math.max(palette.data[index + 1] - this.darkness, 0);
          palette.data[index + 2] = Math.max(palette.data[index + 2] - this.darkness, 0);
        }
      }
    }
  };
  var FX_Brighten = class extends BaseFX {
    constructor() {
      super();
      this.name = "Brighten";
      this.brightness = 20;
      this.configuration = {
        "brightness": {
          "display": "Brightness",
          "type": "slider",
          "min": 0,
          "max": 100
        }
      };
    }
    ApplyEffect(palette) {
      for (let i9 = 0; i9 < PALETTE_PIXELS; i9++) {
        if (this.ShouldPaint(i9)) {
          const index = i9 * 3;
          palette.data[index] = Math.min(palette.data[index] + this.brightness, 255);
          palette.data[index + 1] = Math.min(palette.data[index + 1] + this.brightness, 255);
          palette.data[index + 2] = Math.min(palette.data[index + 2] + this.brightness, 255);
        }
      }
    }
  };
  var FX_Contrast = class extends BaseFX {
    constructor() {
      super();
      this.name = "Contrast";
      this.contrast = 0;
      this.configuration = {
        "contrast": {
          "display": "Contrast",
          "type": "slider",
          "min": -128,
          "max": 128
        }
      };
    }
    ApplyEffect(palette) {
      const contrast = (this.contrast * Math.abs(this.contrast) + 1024) / 1024;
      for (let i9 = 0; i9 < PALETTE_PIXELS; i9++) {
        if (this.ShouldPaint(i9)) {
          const index = i9 * 3;
          palette.data[index] = Math.max(Math.min(contrast * (palette.data[index] - 128) + 128, 255), 0);
          palette.data[index + 1] = Math.max(Math.min(contrast * (palette.data[index + 1] - 128) + 128, 255), 0);
          palette.data[index + 2] = Math.max(Math.min(contrast * (palette.data[index + 2] - 128) + 128, 255), 0);
        }
      }
    }
  };
  var FX_Saturation = class extends BaseFX {
    constructor() {
      super();
      this.name = "Saturation";
      this.saturation = 0;
      this.configuration = {
        "saturation": {
          "display": "Saturation",
          "type": "slider",
          "min": -128,
          "max": 128
        }
      };
    }
    ApplyEffect(palette) {
      const saturation = (this.saturation * Math.abs(this.saturation) + 512) / 512;
      for (let i9 = 0; i9 < PALETTE_PIXELS; i9++) {
        if (this.ShouldPaint(i9)) {
          const index = i9 * 3;
          const brightness = 0.2126 * palette.data[index] + 0.7152 * palette.data[index + 1] + 0.0722 * palette.data[index + 2];
          palette.data[index] = Math.max(Math.min(brightness + saturation * (palette.data[index] - brightness), 255), 0);
          palette.data[index + 1] = Math.max(Math.min(brightness + saturation * (palette.data[index + 1] - brightness), 255), 0);
          palette.data[index + 2] = Math.max(Math.min(brightness + saturation * (palette.data[index + 2] - brightness), 255), 0);
        }
      }
    }
  };
  var FX_ColorMix = class extends BaseFX {
    constructor() {
      super();
      this.name = "Color Mix";
      this.color = "#FFFFFF";
      this.mix = 0;
      this.configuration = {
        "color": {
          "display": "Color",
          "type": "color"
        },
        "mix": {
          "display": "Mix",
          "type": "slider",
          "min": 0,
          "max": 255
        }
      };
    }
    ApplyEffect(palette) {
      const color = HexToRGB(this.color);
      const mix = this.mix / 255;
      for (let i9 = 0; i9 < PALETTE_PIXELS; i9++) {
        if (this.ShouldPaint(i9)) {
          const index = i9 * 3;
          palette.data[index] = InterpolateLinear(palette.data[index], color[0], mix);
          palette.data[index + 1] = InterpolateLinear(palette.data[index + 1], color[1], mix);
          palette.data[index + 2] = InterpolateLinear(palette.data[index + 2], color[2], mix);
        }
      }
    }
  };
  var EffectList = class {
    constructor(listUI) {
      this.listUI = listUI;
      this.effects = [];
    }
    AddEffect(name) {
      let FX;
      if (name == "darken") FX = new FX_Darken();
      else if (name == "contrast") FX = new FX_Contrast();
      else if (name == "brighten") FX = new FX_Brighten();
      else if (name == "saturation") FX = new FX_Saturation();
      else if (name == "colorMix") FX = new FX_ColorMix();
      const effect = new Effect(FX, this.listUI);
      this.effects.push(effect);
      return effect;
    }
    RemoveEffect(FX) {
      for (let i9 = 0; i9 < this.effects.length; i9++) {
        if (this.effects[i9].FX == FX) {
          this.effects[i9].Destroy();
          this.effects.splice(i9, 1);
          break;
        }
      }
    }
    SwitchEffectsByIndices(ia, ib) {
      const temp = this.effects[ia];
      this.effects[ia] = this.effects[ib];
      this.effects[ib] = temp;
      this.effects[ia].effectItemUI.div.after(this.effects[ib].effectItemUI.div);
    }
    MoveEffect(FX, isUp) {
      for (let i9 = 0; i9 < this.effects.length; i9++) {
        if (this.effects[i9].FX == FX) {
          if (isUp) {
            if (i9 == 0) return;
            this.SwitchEffectsByIndices(i9 - 1, i9);
          } else {
            if (i9 == this.effects.length - 1) return;
            this.SwitchEffectsByIndices(i9, i9 + 1);
          }
          break;
        }
      }
    }
    ApplyEffects(palette) {
      for (const effect of this.effects) {
        if (effect.FX.disabled != true) {
          effect.FX.ApplyEffect(palette);
        }
      }
    }
  };
  var EffectColorInputs = class {
    constructor(element, effectGroup, defaultIndex, changedCallback) {
      this.element = element;
      this.effectGroup = effectGroup;
      this.selectedIndex = defaultIndex;
      this.changedCallback = changedCallback;
      this.previous = element.querySelector('[name="previous"]');
      this.input = element.querySelector('[name="input"]');
      this.next = element.querySelector('[name="next"]');
      this.input.addEventListener("input", () => {
        const index = Number.isFinite(Number.parseInt(this.input.value)) ? Number.parseInt(this.input.value) : 0;
        const indexClamped = Math.max(Math.min(index, this.effectGroup.effectColors.length - 1), 0);
        this.selectedIndex = indexClamped;
        changedCallback(this.effectGroup.effectColors[indexClamped]);
      });
      this.next.addEventListener("click", () => {
        this.selectedIndex = (this.selectedIndex + 1) % this.effectGroup.effectColors.length;
        this.input.value = this.selectedIndex;
        changedCallback(this.effectGroup.effectColors[this.selectedIndex]);
      });
      this.previous.addEventListener("click", () => {
        this.selectedIndex = this.selectedIndex - 1;
        if (this.selectedIndex < 0) {
          this.selectedIndex = this.effectGroup.effectColors.length - 1;
        }
        this.input.value = this.selectedIndex;
        changedCallback(this.effectGroup.effectColors[this.selectedIndex]);
      });
      this.input.value = defaultIndex;
    }
  };
  var App = class {
    constructor() {
      this.roomCanvasUI = document.createElement("canvas");
      this.roomCanvasUI.classList.add("imgFit");
      canvasDiv.appendChild(this.roomCanvasUI);
      this.instructionsUI = document.querySelector("#instructions");
      this.paletteCanvasUI = document.querySelector("#paletteCanvas");
      this.effectsListUI = document.querySelector("#effectsList");
      this.effectsDropUI = document.querySelector("#effectsDropdown");
      this.litSwitchUI = document.querySelector("#litSwitch");
      this.paletteTabUI = document.querySelector("#paletteTab");
      this.copyToRainUI = document.querySelector("#copyToRainBtn");
      this.editEffectUI = document.querySelector("#editEffectDiv");
      this.effectsTabUI = document.querySelector("#effectsTab");
      this.waterSwitchUI = document.querySelector("#waterSwitch");
      this.waterFrontSwitchUI = document.querySelector("#waterFrontSwitch");
      this.waterHeightUI = document.querySelector("#waterHeight");
      this.grimeIntensityUI = document.querySelector("#grimeIntensity");
      this.paletteInputs = new PaletteInputs();
      this.normalPaletteData = new PaletteInputData();
      this.rainPaletteData = new PaletteInputData();
      this.paletteData = this.normalPaletteData;
      this.palette = new Palette();
      this.postProcessedPalette = new Palette();
      this.roomTexture = new RoomTexture(this.roomCanvasUI, this.postProcessedPalette);
      this.paletteTexture = new PaletteTexture(this.paletteCanvasUI);
      this.effects = new EffectList(this.effectsListUI);
      this.effectColorGroup = new EffectColorGroup();
      this.showingEffectPanel = null;
      this.viewingSection = null;
      this.water = new Water();
      this.grime = new Grime();
      this.draggingColorUI = null;
      this.draggingColorVisual = null;
      this.hoveringColorUI = null;
      this.effectColorAUI = new EffectColorInputs(document.querySelector("#effectColorA"), this.effectColorGroup, 0, (effectColor) => {
        this.roomTexture.effectColorA = effectColor;
        this.roomTexture.BakeRoomAndShow();
      });
      this.effectColorBUI = new EffectColorInputs(document.querySelector("#effectColorB"), this.effectColorGroup, 3, (effectColor) => {
        this.roomTexture.effectColorB = effectColor;
        this.roomTexture.BakeRoomAndShow();
      });
      this.waterSwitchUI.addEventListener("change", () => {
        if (this.waterSwitchUI.checked) {
          this.roomTexture.water = this.water;
        } else {
          this.roomTexture.water = null;
        }
        this.roomTexture.BakeRoomAndShow();
      });
      this.waterFrontSwitchUI.addEventListener("change", () => {
        this.water.front = this.waterFrontSwitchUI.checked;
        this.roomTexture.BakeRoomAndShow();
      });
      this.waterHeightUI.value = this.water.height;
      this.waterHeightUI.addEventListener("input", () => {
        this.water.ChangeHeight(this.waterHeightUI.value);
        this.roomTexture.BakeRoomAndShow();
      });
      this.grimeIntensityUI.value = this.grime.intensity * this.grimeIntensityUI.max;
      this.grimeIntensityUI.addEventListener("input", () => {
        this.grime.intensity = this.grimeIntensityUI.value / this.grimeIntensityUI.max;
        this.roomTexture.BakeRoomAndShow();
      });
      this.paletteCanvasUI.addEventListener("click", () => {
        const a4 = document.createElement("a");
        this.paletteCanvasUI.toBlob((blob) => {
          const url = URL.createObjectURL(blob);
          a4.href = url;
          a4.download = "palette.png";
          a4.click();
        });
      });
      this.Load();
    }
    async Load() {
      this.paletteTabUI.addEventListener("wa-tab-show", OnPaletteTabSwitched);
      this.copyToRainUI.addEventListener("click", OnCopyToRainClicked);
      this.effectsDropUI.addEventListener("wa-select", OnEffectSelected);
      document.addEventListener("mouseup", () => {
        if (this.draggingColorUI && this.hoveringColorUI) {
          this.hoveringColorUI.SetRGBValue(this.draggingColorUI.GetRGBValue());
          requestAnimationFrame(OnPaletteInputChanged);
        }
        if (this.draggingColorVisual) {
          this.draggingColorVisual.remove();
        }
        this.draggingColorUI = null;
      });
      document.addEventListener("mousemove", (e10) => {
        if (this.draggingColorVisual) {
          this.draggingColorVisual.style.left = e10.clientX + 4;
          this.draggingColorVisual.style.top = e10.clientY + 4;
        }
      });
      mainDiv.addEventListener("dragover", function(e10) {
        e10.preventDefault();
        e10.dataTransfer.dropEffect = "copy";
      });
      mainDiv.addEventListener("drop", OnFileDrop);
      this.paletteInputs.ReadIntoData(this.normalPaletteData);
      this.paletteInputs.ReadIntoData(this.rainPaletteData);
      const paletteInitBlob = await ImportedImageToBlob(palette0_default);
      const effectColorsBlob = await ImportedImageToBlob(effectcolors_default);
      const paletteInitBitmap = await createImageBitmap(paletteInitBlob);
      const effectColorsBitmap = await createImageBitmap(effectColorsBlob);
      this.LoadPaletteFromBitmap(paletteInitBitmap);
      this.effectColorGroup.LoadFromBitmap(effectColorsBitmap);
      this.roomTexture.SetEffectColorA(this.effectColorGroup.effectColors[0]);
      this.roomTexture.SetEffectColorB(this.effectColorGroup.effectColors[3]);
      this.roomTexture.grime = this.grime;
      this.UpdateColorUIs();
      this.SwitchPaletteTab("normal");
      requestAnimationFrame(OnUpdate);
    }
    OnColorUIDragging(colorUI) {
      this.draggingColorUI = colorUI;
      const div = document.createElement("div");
      div.classList.add("draggingColor");
      div.style.background = colorUI.colorUI.value;
      mainDiv.appendChild(div);
      this.draggingColorVisual = div;
    }
    UpdateColorPalette() {
      const normalPainter = new PaletteSectionPainter(this.normalPaletteData);
      const rainPainter = new PaletteSectionPainter(this.rainPaletteData);
      normalPainter.Paint(this.palette, 0, true);
      rainPainter.Paint(this.palette, 8, true);
      this.postProcessedPalette.CopyFromPalette(this.palette);
      this.effects.ApplyEffects(this.postProcessedPalette);
      this.paletteTexture.LoadFromPalette(this.postProcessedPalette);
    }
    UpdateColorUIs() {
    }
    SwitchPaletteTab(name) {
      if (name == "normal") {
        this.paletteData = this.normalPaletteData;
        this.roomTexture.rainMode = false;
        this.copyToRainUI.classList.remove("hidden");
        this.viewingSection = "normal";
      } else if (name == "rain") {
        this.paletteData = this.rainPaletteData;
        this.roomTexture.rainMode = true;
        this.copyToRainUI.classList.add("hidden");
        this.viewingSection = "rain";
      }
      this.paletteInputs.ReadFromData(this.paletteData);
      this.UpdateColorPalette();
    }
    LoadPaletteFromBitmap(imgBitmap) {
      this.palette.LoadFromBitmap(imgBitmap);
      this.normalPaletteData.PredictFromPalette(app.palette, false);
      this.rainPaletteData.PredictFromPalette(app.palette, true);
      this.SwitchPaletteTab(app.viewingSection);
      this.UpdateColorPalette();
    }
    SelectEffect(effect) {
      this.effectsTabUI.active = "editEffect";
      if (this.showingEffectPanel != null) {
        this.showingEffectPanel.div.remove();
      }
      this.editEffectUI.appendChild(effect.effectPanelUI.div);
      this.showingEffectPanel = effect.effectPanelUI;
    }
    Update() {
      if (this.palette.changed) {
        this.palette.changed = false;
        this.roomTexture.BakeRoomAndShow();
      }
    }
  };
  function OnEffectSelected(e10) {
    const effect = app.effects.AddEffect(e10.detail.item.value);
    app.UpdateColorPalette();
  }
  function OnPaletteTabSwitched(e10) {
    app.SwitchPaletteTab(e10.detail.name);
  }
  function OnCopyToRainClicked(e10) {
    app.rainPaletteData.CopyFromData(app.normalPaletteData);
    app.UpdateColorPalette();
  }
  var GhostButtonUI = class {
    constructor(parent, text) {
      this.button = document.createElement("wa-button");
      this.button.size = "xs";
      this.button.appearance = "plain";
      this.button.textContent = text;
      parent.appendChild(this.button);
    }
  };
  var IconButtonUI = class extends GhostButtonUI {
    constructor(parent, iconName) {
      super(parent, "");
      this.icon = document.createElement("wa-icon");
      this.icon.name = iconName;
      this.button.appendChild(this.icon);
    }
  };
  var EffectUI = class {
    constructor(parent, effect) {
      this.parent = parent;
      this.div = document.createElement("div");
      this.div.classList.add("rowDiv");
      this.showBtn = new IconButtonUI(this.div, "eye");
      this.deleteBtn = new IconButtonUI(this.div, "trash");
      this.effectBtn = new GhostButtonUI(this.div, effect.FX.name);
      this.moveUpBtn = new IconButtonUI(this.div, "arrow-up");
      this.moveDownBtn = new IconButtonUI(this.div, "arrow-down");
      this.effectBtn.button.classList.add("effectItem");
      this.deleteBtn.button.addEventListener("click", () => {
        app.effects.RemoveEffect(effect.FX);
        app.UpdateColorPalette();
      });
      this.showBtn.button.addEventListener("click", () => {
        effect.FX.disabled = !effect.FX.disabled;
        this.showBtn.icon.name = effect.FX.disabled ? "eye-slash" : "eye";
        app.UpdateColorPalette();
      });
      this.effectBtn.button.addEventListener("click", () => {
        app.SelectEffect(effect);
      });
      this.moveUpBtn.button.addEventListener("click", () => {
        app.effects.MoveEffect(effect.FX, true);
        app.UpdateColorPalette();
      });
      this.moveDownBtn.button.addEventListener("click", () => {
        app.effects.MoveEffect(effect.FX, false);
        app.UpdateColorPalette();
      });
      parent.appendChild(this.div);
    }
    Destroy() {
      this.div.remove();
    }
  };
  var RGBInterpolationMap = class {
    constructor() {
      this.colors = [];
      this.blendMode = true;
      this.blendRadius = 0.4;
    }
    Add(rgb, position) {
      this.colors.push({
        "color": rgb,
        "position": position
      });
      this.colors.sort(function(a4, b3) {
        return a4.position - b3.position;
      });
    }
    Get(position) {
      let startI = 0;
      for (let i9 = 0; i9 < this.colors.length; i9++) {
        if (position >= this.colors[i9].position) {
          startI = i9;
        } else {
          break;
        }
      }
      if (startI == this.colors.length - 1) {
        return this.colors[startI].color;
      }
      let endI = startI + 1;
      const startColor = this.colors[startI];
      const endColor = this.colors[endI];
      const range = endColor.position - startColor.position;
      let weight = (position - startColor.position) / range;
      if (this.blendMode) {
        const blendStart = 0.5 - this.blendRadius / 2;
        const blendEnd = weight < 0.5 + this.blendRadius / 2;
        if (weight > blendStart && blendEnd) {
          weight = (weight - blendStart) / this.blendRadius;
        } else if (weight < blendStart) {
          weight = 0;
        } else if (weight > blendEnd) {
          weight = 1;
        }
      }
      return InterpolateLinear3(startColor.color, endColor.color, weight);
    }
  };
  function HexToRGB(hex) {
    hex = hex.replace("#", "");
    const r8 = parseInt(hex.slice(0, 2), 16);
    const g2 = parseInt(hex.slice(2, 4), 16);
    const b3 = parseInt(hex.slice(4, 6), 16);
    return [r8, g2, b3];
  }
  var PaletteTerrainPainter = class {
    constructor(rgbs) {
      this.map = new RGBInterpolationMap();
      this.map.Add(rgbs[0], 0);
      this.map.Add(rgbs[1], 0.44);
      this.map.Add(rgbs[2], 0.58);
      this.map.Add(rgbs[3], 4 / 5);
    }
    Paint(palette, y3) {
      const startIndex = PALETTE_WIDTH * y3 * 3;
      for (let i9 = 0; i9 < 30; i9++) {
        palette.ChangeColorAtIndex(startIndex + i9 * 3, this.map.Get(i9 / 29));
      }
    }
  };
  async function OnFileDrop(e10) {
    e10.preventDefault();
    for (const file of e10.dataTransfer.files) {
      try {
        const imgBitmap = await createImageBitmap(file);
        if (imgBitmap.width == 32 && imgBitmap.height == 16) {
          app.LoadPaletteFromBitmap(imgBitmap);
        } else {
          app.roomTexture.LoadFromBitmap(imgBitmap);
          app.instructionsUI.style.display = "none";
        }
      } catch (error) {
        console.log(error);
      }
    }
  }
  function OnUpdate() {
    app.Update();
    requestAnimationFrame(OnUpdate);
  }
  app = new App();
})();
/*! Bundled license information:

@awesome.me/webawesome/dist/chunks/chunk.R7QX4M6R.js:
@awesome.me/webawesome/dist/chunks/chunk.VC3BPUZJ.js:
@awesome.me/webawesome/dist/chunks/chunk.7VGCIHDG.js:
@awesome.me/webawesome/dist/chunks/chunk.AOKMSJXD.js:
@awesome.me/webawesome/dist/chunks/chunk.QZIJJDLY.js:
@awesome.me/webawesome/dist/chunks/chunk.RPQJAXXR.js:
@awesome.me/webawesome/dist/chunks/chunk.RWNXKUCF.js:
@awesome.me/webawesome/dist/chunks/chunk.G5ZZIGWB.js:
@awesome.me/webawesome/dist/chunks/chunk.XNTP7DEQ.js:
@awesome.me/webawesome/dist/chunks/chunk.FXSW5TAK.js:
@awesome.me/webawesome/dist/chunks/chunk.PZAN6FPN.js:
@awesome.me/webawesome/dist/chunks/chunk.6A2QCYWV.js:
@awesome.me/webawesome/dist/chunks/chunk.I44XFDAB.js:
@awesome.me/webawesome/dist/chunks/chunk.UTUZX7MH.js:
@awesome.me/webawesome/dist/chunks/chunk.W7A2VLCT.js:
@awesome.me/webawesome/dist/chunks/chunk.F5GCMWEA.js:
@awesome.me/webawesome/dist/chunks/chunk.Q3VTLUCL.js:
@awesome.me/webawesome/dist/chunks/chunk.PM4OOGCP.js:
@awesome.me/webawesome/dist/chunks/chunk.NX2QTWKA.js:
@awesome.me/webawesome/dist/chunks/chunk.VTRXK6S6.js:
@awesome.me/webawesome/dist/chunks/chunk.NRKYOGEO.js:
@awesome.me/webawesome/dist/chunks/chunk.IBWPWE2X.js:
@awesome.me/webawesome/dist/chunks/chunk.GQC6SCH2.js:
@awesome.me/webawesome/dist/chunks/chunk.YDQCS2HK.js:
@awesome.me/webawesome/dist/chunks/chunk.WDIIGUNP.js:
@awesome.me/webawesome/dist/chunks/chunk.GLCHG5AS.js:
@awesome.me/webawesome/dist/components/button/button.js:
@awesome.me/webawesome/dist/chunks/chunk.HEEBTYY6.js:
@awesome.me/webawesome/dist/chunks/chunk.3H2FQERJ.js:
@awesome.me/webawesome/dist/chunks/chunk.TWUR23FC.js:
@awesome.me/webawesome/dist/chunks/chunk.LLYR675Q.js:
@awesome.me/webawesome/dist/chunks/chunk.KNJT7KBU.js:
@awesome.me/webawesome/dist/chunks/chunk.GWSUX3V5.js:
@awesome.me/webawesome/dist/chunks/chunk.JPBXG7RE.js:
@awesome.me/webawesome/dist/chunks/chunk.F25QOBDY.js:
@awesome.me/webawesome/dist/chunks/chunk.JATN5J6W.js:
@awesome.me/webawesome/dist/chunks/chunk.FAKQ4NNK.js:
@awesome.me/webawesome/dist/chunks/chunk.JTOY5KP3.js:
@awesome.me/webawesome/dist/chunks/chunk.MHRYUHI3.js:
@awesome.me/webawesome/dist/chunks/chunk.2BWTNB33.js:
@awesome.me/webawesome/dist/chunks/chunk.NEAHAQTP.js:
@awesome.me/webawesome/dist/chunks/chunk.ZWQCGLB5.js:
@awesome.me/webawesome/dist/chunks/chunk.HS5AYC6E.js:
@awesome.me/webawesome/dist/chunks/chunk.VPYLFBIX.js:
@awesome.me/webawesome/dist/chunks/chunk.LPUW7RMN.js:
@awesome.me/webawesome/dist/chunks/chunk.7MDK5UKJ.js:
@awesome.me/webawesome/dist/components/color-picker/color-picker.js:
@awesome.me/webawesome/dist/chunks/chunk.WKHSZB7X.js:
@awesome.me/webawesome/dist/chunks/chunk.4LIBWWJL.js:
@awesome.me/webawesome/dist/chunks/chunk.JYURNV6K.js:
@awesome.me/webawesome/dist/chunks/chunk.DJLBC7Q4.js:
@awesome.me/webawesome/dist/chunks/chunk.4ZAKP7NY.js:
@awesome.me/webawesome/dist/chunks/chunk.MS7V3TZI.js:
@awesome.me/webawesome/dist/chunks/chunk.3NKIHICW.js:
@awesome.me/webawesome/dist/chunks/chunk.PX3HMKF7.js:
@awesome.me/webawesome/dist/chunks/chunk.YCAMRFQL.js:
@awesome.me/webawesome/dist/components/slider/slider.js:
@awesome.me/webawesome/dist/chunks/chunk.DWWFIQKG.js:
@awesome.me/webawesome/dist/chunks/chunk.F4HB5ZKG.js:
@awesome.me/webawesome/dist/components/switch/switch.js:
@awesome.me/webawesome/dist/chunks/chunk.YBFCQDTA.js:
@awesome.me/webawesome/dist/chunks/chunk.SKLR37OM.js:
@awesome.me/webawesome/dist/chunks/chunk.NMA53WZH.js:
@awesome.me/webawesome/dist/chunks/chunk.GJHWGHPP.js:
@awesome.me/webawesome/dist/chunks/chunk.MGHK2ONR.js:
@awesome.me/webawesome/dist/chunks/chunk.WRIHAZWX.js:
@awesome.me/webawesome/dist/chunks/chunk.PFTS3JFA.js:
@awesome.me/webawesome/dist/chunks/chunk.R2GHHEHL.js:
@awesome.me/webawesome/dist/chunks/chunk.4FOSDR4V.js:
@awesome.me/webawesome/dist/components/tab-group/tab-group.js:
@awesome.me/webawesome/dist/chunks/chunk.Q5SV6XNO.js:
@awesome.me/webawesome/dist/chunks/chunk.RB4C7JY5.js:
@awesome.me/webawesome/dist/components/divider/divider.js:
@awesome.me/webawesome/dist/chunks/chunk.2LXKNNNE.js:
@awesome.me/webawesome/dist/chunks/chunk.XACHVULF.js:
@awesome.me/webawesome/dist/chunks/chunk.DXTFJTZJ.js:
@awesome.me/webawesome/dist/chunks/chunk.GHVTQNR4.js:
@awesome.me/webawesome/dist/chunks/chunk.O2UJEIYG.js:
@awesome.me/webawesome/dist/components/dropdown/dropdown.js:
@awesome.me/webawesome/dist/chunks/chunk.UBRX6U4K.js:
@awesome.me/webawesome/dist/chunks/chunk.FATQNETP.js:
@awesome.me/webawesome/dist/chunks/chunk.HPULLNVR.js:
@awesome.me/webawesome/dist/chunks/chunk.DC5HFJMQ.js:
@awesome.me/webawesome/dist/chunks/chunk.JLZLYRTM.js:
@awesome.me/webawesome/dist/chunks/chunk.C3KOHXUM.js:
@awesome.me/webawesome/dist/chunks/chunk.HH5Q3HIM.js:
@awesome.me/webawesome/dist/components/select/select.js:
  (*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *)

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/unsafe-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
lit-html/directives/if-defined.js:
lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/static.js:
lit-html/directive-helpers.js:
lit-html/directives/live.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
