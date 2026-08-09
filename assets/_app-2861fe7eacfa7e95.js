(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [636],
  {
    24: (e, t, n) => {
      "use strict";
      function r() {
        return (r = Object.assign
          ? Object.assign.bind()
          : function (e) {
              for (var t = 1; t < arguments.length; t++) {
                var n = arguments[t];
                for (var r in n)
                  ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
              }
              return e;
            }).apply(null, arguments);
      }
      n.d(t, { A: () => m });
      var a = n(4232),
        o = n(1945),
        i =
          /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,
        s = (0, o.A)(function (e) {
          return (
            i.test(e) ||
            (111 === e.charCodeAt(0) &&
              110 === e.charCodeAt(1) &&
              91 > e.charCodeAt(2))
          );
        }),
        l = n(4326),
        c = function (e, t, n) {
          var r = e.key + "-" + t.name;
          !1 === n &&
            void 0 === e.registered[r] &&
            (e.registered[r] = t.styles);
        },
        u = function (e, t, n) {
          c(e, t, n);
          var r = e.key + "-" + t.name;
          if (void 0 === e.inserted[t.name]) {
            var a = t;
            do (e.insert(t === a ? "." + r : "", a, e.sheet, !0), (a = a.next));
            while (void 0 !== a);
          }
        },
        d = n(7955),
        f = n(8455),
        p = function (e) {
          return "theme" !== e;
        },
        h = function (e) {
          return "string" == typeof e && e.charCodeAt(0) > 96 ? s : p;
        },
        v = function (e, t, n) {
          var r;
          if (t) {
            var a = t.shouldForwardProp;
            r =
              e.__emotion_forwardProp && a
                ? function (t) {
                    return e.__emotion_forwardProp(t) && a(t);
                  }
                : a;
          }
          return (
            "function" != typeof r && n && (r = e.__emotion_forwardProp),
            r
          );
        },
        b = function (e) {
          var t = e.cache,
            n = e.serialized,
            r = e.isStringTag;
          return (
            c(t, n, r),
            (0, f.s)(function () {
              return u(t, n, r);
            }),
            null
          );
        },
        m = function e(t, n) {
          var o,
            i,
            s = t.__emotion_real === t,
            c = (s && t.__emotion_base) || t;
          void 0 !== n && ((o = n.label), (i = n.target));
          var u = v(t, n, s),
            f = u || h(c),
            p = !f("as");
          return function () {
            var m = arguments,
              y =
                s && void 0 !== t.__emotion_styles
                  ? t.__emotion_styles.slice(0)
                  : [];
            if (
              (void 0 !== o && y.push("label:" + o + ";"),
              null == m[0] || void 0 === m[0].raw)
            )
              y.push.apply(y, m);
            else {
              y.push(m[0][0]);
              for (var g = m.length, k = 1; k < g; k++) y.push(m[k], m[0][k]);
            }
            var x = (0, l.w)(function (e, t, n) {
              var r,
                o,
                s,
                v = (p && e.as) || c,
                m = "",
                g = [],
                k = e;
              if (null == e.theme) {
                for (var x in ((k = {}), e)) k[x] = e[x];
                k.theme = a.useContext(l.T);
              }
              "string" == typeof e.className
                ? ((r = t.registered),
                  (o = e.className),
                  (s = ""),
                  o.split(" ").forEach(function (e) {
                    void 0 !== r[e] ? g.push(r[e] + ";") : e && (s += e + " ");
                  }),
                  (m = s))
                : null != e.className && (m = e.className + " ");
              var w = (0, d.J)(y.concat(g), t.registered, k);
              ((m += t.key + "-" + w.name), void 0 !== i && (m += " " + i));
              var O = p && void 0 === u ? h(v) : f,
                j = {};
              for (var T in e) (!p || "as" !== T) && O(T) && (j[T] = e[T]);
              return (
                (j.className = m),
                (j.ref = n),
                a.createElement(
                  a.Fragment,
                  null,
                  a.createElement(b, {
                    cache: t,
                    serialized: w,
                    isStringTag: "string" == typeof v,
                  }),
                  a.createElement(v, j),
                )
              );
            });
            return (
              (x.displayName =
                void 0 !== o
                  ? o
                  : "Styled(" +
                    ("string" == typeof c
                      ? c
                      : c.displayName || c.name || "Component") +
                    ")"),
              (x.defaultProps = t.defaultProps),
              (x.__emotion_real = x),
              (x.__emotion_base = c),
              (x.__emotion_styles = y),
              (x.__emotion_forwardProp = u),
              Object.defineProperty(x, "toString", {
                value: function () {
                  return "." + i;
                },
              }),
              (x.withComponent = function (t, a) {
                return e(
                  t,
                  r({}, n, a, { shouldForwardProp: v(x, a, !0) }),
                ).apply(void 0, y);
              }),
              x
            );
          };
        }.bind();
      [
        "a",
        "abbr",
        "address",
        "area",
        "article",
        "aside",
        "audio",
        "b",
        "base",
        "bdi",
        "bdo",
        "big",
        "blockquote",
        "body",
        "br",
        "button",
        "canvas",
        "caption",
        "cite",
        "code",
        "col",
        "colgroup",
        "data",
        "datalist",
        "dd",
        "del",
        "details",
        "dfn",
        "dialog",
        "div",
        "dl",
        "dt",
        "em",
        "embed",
        "fieldset",
        "figcaption",
        "figure",
        "footer",
        "form",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "head",
        "header",
        "hgroup",
        "hr",
        "html",
        "i",
        "iframe",
        "img",
        "input",
        "ins",
        "kbd",
        "keygen",
        "label",
        "legend",
        "li",
        "link",
        "main",
        "map",
        "mark",
        "marquee",
        "menu",
        "menuitem",
        "meta",
        "meter",
        "nav",
        "noscript",
        "object",
        "ol",
        "optgroup",
        "option",
        "output",
        "p",
        "param",
        "picture",
        "pre",
        "progress",
        "q",
        "rp",
        "rt",
        "ruby",
        "s",
        "samp",
        "script",
        "section",
        "select",
        "small",
        "source",
        "span",
        "strong",
        "style",
        "sub",
        "summary",
        "sup",
        "table",
        "tbody",
        "td",
        "textarea",
        "tfoot",
        "th",
        "thead",
        "time",
        "title",
        "tr",
        "track",
        "u",
        "ul",
        "var",
        "video",
        "wbr",
        "circle",
        "clipPath",
        "defs",
        "ellipse",
        "foreignObject",
        "g",
        "image",
        "line",
        "linearGradient",
        "mask",
        "path",
        "pattern",
        "polygon",
        "polyline",
        "radialGradient",
        "rect",
        "stop",
        "svg",
        "text",
        "tspan",
      ].forEach(function (e) {
        m[e] = m(e);
      });
    },
    92: (e, t, n) => {
      (window.__NEXT_P = window.__NEXT_P || []).push([
        "/_app",
        function () {
          return n(8060);
        },
      ]);
    },
    188: (e, t, n) => {
      "use strict";
      n.d(t, { _$: () => h, ez: () => p });
      var r = n(7876),
        a = n(4232),
        o = n(7084);
      let i = { mouthpad: 1, "mouthpad-bundle": 1 },
        s = ["mouthpad", "mouthpad-bundle"],
        l = (e) => s.includes(e),
        c = "aug_cart_v2",
        u = (0, a.createContext)(void 0);
      function d(e, t) {
        return Math.max(0, Math.min(Math.floor(t) || 0, i[e]));
      }
      function f(e) {
        try {
          window.localStorage.setItem(c, JSON.stringify(e));
        } catch (e) {}
        return e;
      }
      let p = (e) => {
        let { children: t } = e,
          [n, i] = (0, a.useState)([]);
        (0, a.useEffect)(() => {
          i(
            (function () {
              try {
                let e = window.localStorage.getItem(c);
                if (!e) return [];
                let t = JSON.parse(e);
                if (!Array.isArray(t)) return [];
                return t
                  .map((e) => {
                    var t;
                    return {
                      ...e,
                      qty: d(e.sku, null != (t = e.qty) ? t : 1) || 1,
                      ...("vox" === e.sku
                        ? {
                            amount: o.uy,
                            note: o.Mu,
                            shipWindow: o.k4,
                            refundTerms: o.IP,
                          }
                        : { amount: e.amount }),
                    };
                  })
                  .filter((e) => e.qty > 0)
                  .filter(
                    (e, t, n) =>
                      !l(e.sku) || n.findIndex((e) => l(e.sku)) === t,
                  );
              } catch (e) {
                return [];
              }
            })(),
          );
        }, []);
        let s = (0, a.useCallback)((e) => {
            i((t) =>
              t.find((t) => t.sku === e.sku)
                ? t
                : f([
                    ...(l(e.sku) ? t.filter((e) => !l(e.sku)) : t),
                    { ...e, qty: 1 },
                  ]),
            );
          }, []),
          p = (0, a.useCallback)((e, t) => {
            i((n) => {
              let r = d(e, t);
              return 0 === r
                ? f(n.filter((t) => t.sku !== e))
                : f(n.map((t) => (t.sku === e ? { ...t, qty: r } : t)));
            });
          }, []),
          h = (0, a.useCallback)((e) => {
            i((t) => f(t.filter((t) => t.sku !== e)));
          }, []),
          v = (0, a.useCallback)(() => i(f([])), []),
          b = (0, a.useMemo)(
            () => ({
              items: n,
              count: n.reduce((e, t) => e + t.qty, 0),
              subtotal: n.reduce((e, t) => e + (t.amount || 0) * t.qty, 0),
              addItem: s,
              setQty: p,
              removeItem: h,
              clear: v,
            }),
            [n, s, p, h, v],
          );
        return (0, r.jsx)(u.Provider, { value: b, children: t });
      };
      function h() {
        let e = (0, a.useContext)(u);
        if (!e) throw Error("useCart must be used within a CartProvider");
        return e;
      }
    },
    828: () => {},
    1091: (e, t, n) => {
      "use strict";
      n.d(t, {
        AL: () => a,
        BY: () => i,
        F0: () => c,
        RG: () => o,
        cK: () => r,
        fU: () => s,
        lj: () => l,
      });
      let r = "/mouthpad-knowledge-center",
        a = [{ href: "/", label: "MouthPad" }],
        o = [
          { href: "/our-users", label: "Наши пользователи" },
          { href: "/news", label: "Новости" },
          { href: "/about", label: "О нас" },
          { href: "/contact-us", label: "Контакты" },
        ],
        i = [
          { href: r, label: "Инструкция MouthPad" },
          { href: "/mailing-list", label: "Рассылка" },
        ],
        s = [
          { href: "/terms-of-use", label: "Условия использования" },
          { href: "/privacy-policy", label: "Политика конфиденциальности" },
          { href: "/mouthpad-terms-of-use", label: "Условия MouthPad" },
        ],
        l = [
          {
            href: "https://twitter.com/mouthpad",
            icon: "twitter-black",
            label: "Twitter",
          },
          {
            href: "https://www.instagram.com/mouthpad/",
            icon: "instagram-black",
            label: "Instagram",
          },
          {
            href: "https://www.facebook.com/profile.php?id=100090279191198",
            icon: "facebook-black",
            label: "Facebook",
          },
          {
            href: "https://www.linkedin.com/company/mouthpad/",
            icon: "linkedin-black",
            label: "LinkedIn",
          },
          {
            href: "mailto:contact@mouthpad.example",
            icon: "mail-black",
            label: "Почта",
          },
        ],
        c = [...a.map((e) => ({ href: e.href, label: e.label })), ...o];
    },
    1254: () => {},
    1762: (e) => {
      e.exports = {
        style: {
          fontFamily: "'Inter Tight', 'Inter Tight Fallback'",
          fontStyle: "normal",
        },
        className: "__className_eb7c85",
        variable: "__variable_eb7c85",
      };
    },
    1945: (e, t, n) => {
      "use strict";
      function r(e) {
        var t = Object.create(null);
        return function (n) {
          return (void 0 === t[n] && (t[n] = e(n)), t[n]);
        };
      }
      n.d(t, { A: () => r });
    },
    3063: (e, t, n) => {
      "use strict";
      n.d(t, { A: () => a });
      var r = n(7876);
      let a = (e) => {
        let { plural: t = !1 } = e;
        return (0, r.jsxs)(r.Fragment, {
          children: ["MouthPad", t ? " devices" : ""],
        });
      };
    },
    3351: (e, t, n) => {
      "use strict";
      (n.r(t), n.d(t, { createFocusTrap: () => m }));
      var r = n(9130);
      function a(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      function o(e, t) {
        var n =
          ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
          e["@@iterator"];
        if (!n) {
          if (Array.isArray(e) || (n = l(e)) || t) {
            n && (e = n);
            var r = 0,
              a = function () {};
            return {
              s: a,
              n: function () {
                return r >= e.length
                  ? { done: !0 }
                  : { done: !1, value: e[r++] };
              },
              e: function (e) {
                throw e;
              },
              f: a,
            };
          }
          throw TypeError(
            "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
          );
        }
        var o,
          i = !0,
          s = !1;
        return {
          s: function () {
            n = n.call(e);
          },
          n: function () {
            var e = n.next();
            return ((i = e.done), e);
          },
          e: function (e) {
            ((s = !0), (o = e));
          },
          f: function () {
            try {
              i || null == n.return || n.return();
            } finally {
              if (s) throw o;
            }
          },
        };
      }
      function i(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function s(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? i(Object(n), !0).forEach(function (t) {
                var r, a;
                ((r = t),
                  (a = n[t]),
                  (r = (function (e) {
                    var t = (function (e, t) {
                      if ("object" != typeof e || !e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, t);
                        if ("object" != typeof r) return r;
                        throw TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return ("string" === t ? String : Number)(e);
                    })(e, "string");
                    return "symbol" == typeof t ? t : t + "";
                  })(r)) in e
                    ? Object.defineProperty(e, r, {
                        value: a,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (e[r] = a));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : i(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      function l(e, t) {
        if (e) {
          if ("string" == typeof e) return a(e, t);
          var n = {}.toString.call(e).slice(8, -1);
          return (
            "Object" === n && e.constructor && (n = e.constructor.name),
            "Map" === n || "Set" === n
              ? Array.from(e)
              : "Arguments" === n ||
                  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                ? a(e, t)
                : void 0
          );
        }
      }
      var c = {
          getActiveTrap: function (e) {
            return (null == e ? void 0 : e.length) > 0 ? e[e.length - 1] : null;
          },
          activateTrap: function (e, t) {
            t !== c.getActiveTrap(e) && c.pauseTrap(e);
            var n = e.indexOf(t);
            (-1 === n || e.splice(n, 1), e.push(t));
          },
          deactivateTrap: function (e, t) {
            var n = e.indexOf(t);
            (-1 !== n && e.splice(n, 1), c.unpauseTrap(e));
          },
          pauseTrap: function (e) {
            var t = c.getActiveTrap(e);
            null == t || t._setPausedState(!0);
          },
          unpauseTrap: function (e) {
            var t = c.getActiveTrap(e);
            t && !t._isManuallyPaused() && t._setPausedState(!1);
          },
        },
        u = function (e) {
          return (
            (null == e ? void 0 : e.key) === "Tab" ||
            (null == e ? void 0 : e.keyCode) === 9
          );
        },
        d = function (e) {
          return u(e) && !e.shiftKey;
        },
        f = function (e) {
          return u(e) && e.shiftKey;
        },
        p = function (e) {
          return setTimeout(e, 0);
        },
        h = function (e) {
          for (
            var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1;
            r < t;
            r++
          )
            n[r - 1] = arguments[r];
          return "function" == typeof e ? e.apply(void 0, n) : e;
        },
        v = function (e) {
          return e.target.shadowRoot && "function" == typeof e.composedPath
            ? e.composedPath()[0]
            : e.target;
        },
        b = [],
        m = function (e, t) {
          var n,
            i = (null == t ? void 0 : t.document) || document,
            m = (null == t ? void 0 : t.trapStack) || b,
            y = s(
              {
                returnFocusOnDeactivate: !0,
                escapeDeactivates: !0,
                delayInitialFocus: !0,
                isolateSubtrees: !1,
                isKeyForward: d,
                isKeyBackward: f,
              },
              t,
            ),
            g = {
              containers: [],
              containerGroups: [],
              tabbableGroups: [],
              adjacentElements: new Set(),
              alreadySilent: new Set(),
              nodeFocusedBeforeActivation: null,
              mostRecentlyFocusedNode: null,
              active: !1,
              paused: !1,
              manuallyPaused: !1,
              delayInitialFocusTimer: void 0,
              recentNavEvent: void 0,
            },
            k = function (e, t, n) {
              return e && void 0 !== e[t] ? e[t] : y[n || t];
            },
            x = function (e, t) {
              var n =
                "function" == typeof (null == t ? void 0 : t.composedPath)
                  ? t.composedPath()
                  : void 0;
              return g.containerGroups.findIndex(function (t) {
                var r = t.container,
                  a = t.tabbableNodes;
                return (
                  r.contains(e) ||
                  (null == n ? void 0 : n.includes(r)) ||
                  a.find(function (t) {
                    return t === e;
                  })
                );
              });
            },
            w = function (e) {
              var t,
                n =
                  arguments.length > 1 && void 0 !== arguments[1]
                    ? arguments[1]
                    : {},
                r = n.hasFallback,
                o = n.params,
                s = y[e];
              if (
                ("function" == typeof s &&
                  (s = s.apply(
                    void 0,
                    (function (e) {
                      if (Array.isArray(e)) return a(e);
                    })((t = void 0 === o ? [] : o)) ||
                      (function (e) {
                        if (
                          ("undefined" != typeof Symbol &&
                            null != e[Symbol.iterator]) ||
                          null != e["@@iterator"]
                        )
                          return Array.from(e);
                      })(t) ||
                      l(t) ||
                      (function () {
                        throw TypeError(
                          "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                        );
                      })(),
                  )),
                !0 === s && (s = void 0),
                !s)
              ) {
                if (void 0 === s || !1 === s) return s;
                throw Error(
                  "`".concat(
                    e,
                    "` was specified but was not a node, or did not return a node",
                  ),
                );
              }
              var c = s;
              if ("string" == typeof s) {
                try {
                  c = i.querySelector(s);
                } catch (t) {
                  throw Error(
                    "`"
                      .concat(e, '` appears to be an invalid selector; error="')
                      .concat(t.message, '"'),
                  );
                }
                if (!c && !(void 0 !== r && r))
                  throw Error(
                    "`".concat(e, "` as selector refers to no known node"),
                  );
              }
              return c;
            },
            O = function () {
              var e = w("initialFocus", { hasFallback: !0 });
              if (!1 === e) return !1;
              if (
                void 0 === e ||
                (e && !(0, r.isFocusable)(e, y.tabbableOptions))
              )
                if (x(i.activeElement) >= 0) e = i.activeElement;
                else {
                  var t = g.tabbableGroups[0];
                  e = (t && t.firstTabbableNode) || w("fallbackFocus");
                }
              else null === e && (e = w("fallbackFocus"));
              if (!e)
                throw Error(
                  "Your focus-trap needs to have at least one focusable element",
                );
              return e;
            },
            j = function () {
              if (
                ((g.containerGroups = g.containers.map(function (e) {
                  var t = (0, r.tabbable)(e, y.tabbableOptions),
                    n = (0, r.focusable)(e, y.tabbableOptions),
                    a = t.length > 0 ? t[0] : void 0,
                    o = t.length > 0 ? t[t.length - 1] : void 0,
                    i = n.find(function (e) {
                      return (0, r.isTabbable)(e);
                    }),
                    s = n
                      .slice()
                      .reverse()
                      .find(function (e) {
                        return (0, r.isTabbable)(e);
                      }),
                    l = !!t.find(function (e) {
                      return (0, r.getTabIndex)(e) > 0;
                    });
                  return {
                    container: e,
                    tabbableNodes: t,
                    focusableNodes: n,
                    posTabIndexesFound: l,
                    firstTabbableNode: a,
                    lastTabbableNode: o,
                    firstDomTabbableNode: i,
                    lastDomTabbableNode: s,
                    nextTabbableNode: function (e) {
                      var a =
                          !(arguments.length > 1) ||
                          void 0 === arguments[1] ||
                          arguments[1],
                        o = t.indexOf(e);
                      return o < 0
                        ? a
                          ? n.slice(n.indexOf(e) + 1).find(function (e) {
                              return (0, r.isTabbable)(e);
                            })
                          : n
                              .slice(0, n.indexOf(e))
                              .reverse()
                              .find(function (e) {
                                return (0, r.isTabbable)(e);
                              })
                        : t[o + (a ? 1 : -1)];
                    },
                  };
                })),
                (g.tabbableGroups = g.containerGroups.filter(function (e) {
                  return e.tabbableNodes.length > 0;
                })),
                g.tabbableGroups.length <= 0 && !w("fallbackFocus"))
              )
                throw Error(
                  "Your focus-trap must have at least one container with at least one tabbable node in it at all times",
                );
              if (
                g.containerGroups.find(function (e) {
                  return e.posTabIndexesFound;
                }) &&
                g.containerGroups.length > 1
              )
                throw Error(
                  "At least one node with a positive tabindex was found in one of your focus-trap's multiple containers. Positive tabindexes are only supported in single-container focus-traps.",
                );
            },
            T = function (e) {
              var t = e.activeElement;
              if (t)
                return t.shadowRoot && null !== t.shadowRoot.activeElement
                  ? T(t.shadowRoot)
                  : t;
            },
            S = function (e) {
              if (!1 !== e && e !== T(document)) {
                if (!e || !e.focus) return void S(O());
                (e.focus({ preventScroll: !!y.preventScroll }),
                  (g.mostRecentlyFocusedNode = e),
                  e.tagName &&
                    "input" === e.tagName.toLowerCase() &&
                    "function" == typeof e.select &&
                    e.select());
              }
            },
            P = function (e) {
              var t = w("setReturnFocus", { params: [e] });
              return t || (!1 !== t && e);
            },
            E = function (e) {
              var t = e.target,
                n = e.event,
                a = e.isBackward,
                o = void 0 !== a && a;
              ((t = t || v(n)), j());
              var i = null;
              if (g.tabbableGroups.length > 0) {
                var s = x(t, n),
                  l = s >= 0 ? g.containerGroups[s] : void 0;
                if (s < 0)
                  i = o
                    ? g.tabbableGroups[g.tabbableGroups.length - 1]
                        .lastTabbableNode
                    : g.tabbableGroups[0].firstTabbableNode;
                else if (o) {
                  var c = g.tabbableGroups.findIndex(function (e) {
                    var n = e.firstTabbableNode;
                    return t === n;
                  });
                  if (
                    (c < 0 &&
                      (l.container === t ||
                        ((0, r.isFocusable)(t, y.tabbableOptions) &&
                          !(0, r.isTabbable)(t, y.tabbableOptions) &&
                          !l.nextTabbableNode(t, !1))) &&
                      (c = s),
                    c >= 0)
                  ) {
                    var d = 0 === c ? g.tabbableGroups.length - 1 : c - 1,
                      f = g.tabbableGroups[d];
                    i =
                      (0, r.getTabIndex)(t) >= 0
                        ? f.lastTabbableNode
                        : f.lastDomTabbableNode;
                  } else u(n) || (i = l.nextTabbableNode(t, !1));
                } else {
                  var p = g.tabbableGroups.findIndex(function (e) {
                    var n = e.lastTabbableNode;
                    return t === n;
                  });
                  if (
                    (p < 0 &&
                      (l.container === t ||
                        ((0, r.isFocusable)(t, y.tabbableOptions) &&
                          !(0, r.isTabbable)(t, y.tabbableOptions) &&
                          !l.nextTabbableNode(t))) &&
                      (p = s),
                    p >= 0)
                  ) {
                    var h = p === g.tabbableGroups.length - 1 ? 0 : p + 1,
                      b = g.tabbableGroups[h];
                    i =
                      (0, r.getTabIndex)(t) >= 0
                        ? b.firstTabbableNode
                        : b.firstDomTabbableNode;
                  } else u(n) || (i = l.nextTabbableNode(t));
                }
              } else i = w("fallbackFocus");
              return i;
            },
            N = function (e) {
              if (!(x(v(e), e) >= 0)) {
                if (h(y.clickOutsideDeactivates, e))
                  return void n.deactivate({
                    returnFocus: y.returnFocusOnDeactivate,
                  });
                h(y.allowOutsideClick, e) || e.preventDefault();
              }
            },
            C = function (e) {
              var t = v(e),
                n = x(t, e) >= 0;
              if (n || t instanceof Document)
                n && (g.mostRecentlyFocusedNode = t);
              else {
                e.stopImmediatePropagation();
                var a,
                  o = !0;
                if (g.mostRecentlyFocusedNode)
                  if ((0, r.getTabIndex)(g.mostRecentlyFocusedNode) > 0) {
                    var i = x(g.mostRecentlyFocusedNode),
                      s = g.containerGroups[i].tabbableNodes;
                    if (s.length > 0) {
                      var l = s.findIndex(function (e) {
                        return e === g.mostRecentlyFocusedNode;
                      });
                      l >= 0 &&
                        (y.isKeyForward(g.recentNavEvent)
                          ? l + 1 < s.length && ((a = s[l + 1]), (o = !1))
                          : l - 1 >= 0 && ((a = s[l - 1]), (o = !1)));
                    }
                  } else
                    g.containerGroups.some(function (e) {
                      return e.tabbableNodes.some(function (e) {
                        return (0, r.getTabIndex)(e) > 0;
                      });
                    }) || (o = !1);
                else o = !1;
                (o &&
                  (a = E({
                    target: g.mostRecentlyFocusedNode,
                    isBackward: y.isKeyBackward(g.recentNavEvent),
                  })),
                  a ? S(a) : S(g.mostRecentlyFocusedNode || O()));
              }
              g.recentNavEvent = void 0;
            },
            _ = function (e) {
              var t =
                arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
              g.recentNavEvent = e;
              var n = E({ event: e, isBackward: t });
              n && (u(e) && e.preventDefault(), S(n));
            },
            A = function (e) {
              (y.isKeyForward(e) || y.isKeyBackward(e)) &&
                _(e, y.isKeyBackward(e));
            },
            R = function (e) {
              ((null == e ? void 0 : e.key) === "Escape" ||
                (null == e ? void 0 : e.key) === "Esc" ||
                (null == e ? void 0 : e.keyCode) === 27) &&
                !1 !== h(y.escapeDeactivates, e) &&
                (e.preventDefault(), n.deactivate());
            },
            F = function (e) {
              !(x(v(e), e) >= 0 || h(y.clickOutsideDeactivates, e)) &&
                (h(y.allowOutsideClick, e) ||
                  (e.preventDefault(), e.stopImmediatePropagation()));
            },
            D = function () {
              if (g.active)
                return (
                  c.activateTrap(m, n),
                  (g.delayInitialFocusTimer = y.delayInitialFocus
                    ? p(function () {
                        S(O());
                      })
                    : S(O())),
                  i.addEventListener("focusin", C, !0),
                  i.addEventListener("mousedown", N, {
                    capture: !0,
                    passive: !1,
                  }),
                  i.addEventListener("touchstart", N, {
                    capture: !0,
                    passive: !1,
                  }),
                  i.addEventListener("click", F, { capture: !0, passive: !1 }),
                  i.addEventListener("keydown", A, {
                    capture: !0,
                    passive: !1,
                  }),
                  i.addEventListener("keydown", R),
                  n
                );
            },
            I = function (e) {
              (g.active && !g.paused && n._setSubtreeIsolation(!1),
                g.adjacentElements.clear(),
                g.alreadySilent.clear());
              var t,
                r = new Set(),
                a = new Set(),
                i = o(e);
              try {
                for (i.s(); !(t = i.n()).done;) {
                  var s = t.value;
                  r.add(s);
                  for (
                    var l =
                        "undefined" != typeof ShadowRoot &&
                        s.getRootNode() instanceof ShadowRoot,
                      c = s;
                    c;
                  ) {
                    r.add(c);
                    var u = c.parentElement,
                      d = [];
                    u
                      ? (d = u.children)
                      : !u &&
                        l &&
                        ((d = c.getRootNode().children),
                        (u = c.getRootNode().host),
                        (l =
                          "undefined" != typeof ShadowRoot &&
                          u.getRootNode() instanceof ShadowRoot));
                    var f,
                      p = o(d);
                    try {
                      for (p.s(); !(f = p.n()).done;) {
                        var h = f.value;
                        a.add(h);
                      }
                    } catch (e) {
                      p.e(e);
                    } finally {
                      p.f();
                    }
                    c = u;
                  }
                }
              } catch (e) {
                i.e(e);
              } finally {
                i.f();
              }
              (r.forEach(function (e) {
                a.delete(e);
              }),
                (g.adjacentElements = a));
            },
            M = function () {
              if (g.active)
                return (
                  i.removeEventListener("focusin", C, !0),
                  i.removeEventListener("mousedown", N, !0),
                  i.removeEventListener("touchstart", N, !0),
                  i.removeEventListener("click", F, !0),
                  i.removeEventListener("keydown", A, !0),
                  i.removeEventListener("keydown", R),
                  n
                );
            },
            L =
              "undefined" != typeof window && "MutationObserver" in window
                ? new MutationObserver(function (e) {
                    e.some(function (e) {
                      return Array.from(e.removedNodes).some(function (e) {
                        return e === g.mostRecentlyFocusedNode;
                      });
                    }) && S(O());
                  })
                : void 0,
            B = function () {
              L &&
                (L.disconnect(),
                g.active &&
                  !g.paused &&
                  g.containers.map(function (e) {
                    L.observe(e, { subtree: !0, childList: !0 });
                  }));
            };
          return (
            Object.defineProperties(
              (n = {
                get active() {
                  return g.active;
                },
                get paused() {
                  return g.paused;
                },
                activate: function (e) {
                  if (g.active) return this;
                  var t,
                    r,
                    a = k(e, "onActivate"),
                    o = k(e, "onPostActivate"),
                    s = k(e, "checkCanFocusTrap"),
                    l = c.getActiveTrap(m),
                    u = !1;
                  l &&
                    !l.paused &&
                    (null == (t = l._setSubtreeIsolation) || t.call(l, !1),
                    (u = !0));
                  try {
                    (s || j(),
                      (g.active = !0),
                      (g.paused = !1),
                      (g.nodeFocusedBeforeActivation = T(i)),
                      null == a || a());
                    var d = function () {
                      (s && j(),
                        D(),
                        B(),
                        y.isolateSubtrees && n._setSubtreeIsolation(!0),
                        null == o || o());
                    };
                    if (s) return (s(g.containers.concat()).then(d, d), this);
                    d();
                  } catch (e) {
                    throw (
                      l === c.getActiveTrap(m) &&
                        u &&
                        (null == (r = l._setSubtreeIsolation) || r.call(l, !0)),
                      e
                    );
                  }
                  return this;
                },
                deactivate: function (e) {
                  if (!g.active) return this;
                  var t = s(
                    {
                      onDeactivate: y.onDeactivate,
                      onPostDeactivate: y.onPostDeactivate,
                      checkCanReturnFocus: y.checkCanReturnFocus,
                    },
                    e,
                  );
                  (clearTimeout(g.delayInitialFocusTimer),
                    (g.delayInitialFocusTimer = void 0),
                    g.paused || n._setSubtreeIsolation(!1),
                    g.alreadySilent.clear(),
                    M(),
                    (g.active = !1),
                    (g.paused = !1),
                    B(),
                    c.deactivateTrap(m, n));
                  var r = k(t, "onDeactivate"),
                    a = k(t, "onPostDeactivate"),
                    o = k(t, "checkCanReturnFocus"),
                    i = k(t, "returnFocus", "returnFocusOnDeactivate");
                  null == r || r();
                  var l = function () {
                    p(function () {
                      (i && S(P(g.nodeFocusedBeforeActivation)),
                        null == a || a());
                    });
                  };
                  return (
                    i && o
                      ? o(P(g.nodeFocusedBeforeActivation)).then(l, l)
                      : l(),
                    this
                  );
                },
                pause: function (e) {
                  return g.active
                    ? ((g.manuallyPaused = !0), this._setPausedState(!0, e))
                    : this;
                },
                unpause: function (e) {
                  return g.active
                    ? ((g.manuallyPaused = !1), m[m.length - 1] !== this)
                      ? this
                      : this._setPausedState(!1, e)
                    : this;
                },
                updateContainerElements: function (e) {
                  return (
                    (g.containers = []
                      .concat(e)
                      .filter(Boolean)
                      .map(function (e) {
                        return "string" == typeof e ? i.querySelector(e) : e;
                      })),
                    y.isolateSubtrees && I(g.containers),
                    g.active &&
                      (j(),
                      y.isolateSubtrees &&
                        !g.paused &&
                        n._setSubtreeIsolation(!0)),
                    B(),
                    this
                  );
                },
              }),
              {
                _isManuallyPaused: {
                  value: function () {
                    return g.manuallyPaused;
                  },
                },
                _setPausedState: {
                  value: function (e, t) {
                    if (g.paused === e) return this;
                    if (((g.paused = e), e)) {
                      var r = k(t, "onPause"),
                        a = k(t, "onPostPause");
                      (null == r || r(),
                        M(),
                        B(),
                        n._setSubtreeIsolation(!1),
                        null == a || a());
                    } else {
                      var o = k(t, "onUnpause"),
                        i = k(t, "onPostUnpause");
                      (null == o || o(),
                        n._setSubtreeIsolation(!0),
                        j(),
                        D(),
                        B(),
                        null == i || i());
                    }
                    return this;
                  },
                },
                _setSubtreeIsolation: {
                  value: function (e) {
                    y.isolateSubtrees &&
                      g.adjacentElements.forEach(function (t) {
                        var n;
                        e
                          ? "aria-hidden" === y.isolateSubtrees
                            ? (("true" === t.ariaHidden ||
                                (null == (n = t.getAttribute("aria-hidden"))
                                  ? void 0
                                  : n.toLowerCase()) === "true") &&
                                g.alreadySilent.add(t),
                              t.setAttribute("aria-hidden", "true"))
                            : ((t.inert || t.hasAttribute("inert")) &&
                                g.alreadySilent.add(t),
                              t.setAttribute("inert", !0))
                          : g.alreadySilent.has(t) ||
                            ("aria-hidden" === y.isolateSubtrees
                              ? t.removeAttribute("aria-hidden")
                              : t.removeAttribute("inert"));
                      });
                  },
                },
              },
            ),
            n.updateContainerElements(e),
            n
          );
        };
    },
    3717: (e) => {
      "use strict";
      e.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
    },
    3750: (e) => {
      e.exports = {
        style: {
          fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback'",
          fontStyle: "normal",
        },
        className: "__className_6d24ac",
        variable: "__variable_6d24ac",
      };
    },
    3786: (e, t, n) => {
      "use strict";
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "useIntersection", {
          enumerable: !0,
          get: function () {
            return l;
          },
        }));
      let r = n(4232),
        a = n(3273),
        o = "function" == typeof IntersectionObserver,
        i = new Map(),
        s = [];
      function l(e) {
        let { rootRef: t, rootMargin: n, disabled: l } = e,
          c = l || !o,
          [u, d] = (0, r.useState)(!1),
          f = (0, r.useRef)(null),
          p = (0, r.useCallback)((e) => {
            f.current = e;
          }, []);
        return (
          (0, r.useEffect)(() => {
            if (o) {
              if (c || u) return;
              let e = f.current;
              if (e && e.tagName)
                return (function (e, t, n) {
                  let {
                    id: r,
                    observer: a,
                    elements: o,
                  } = (function (e) {
                    let t,
                      n = { root: e.root || null, margin: e.rootMargin || "" },
                      r = s.find(
                        (e) => e.root === n.root && e.margin === n.margin,
                      );
                    if (r && (t = i.get(r))) return t;
                    let a = new Map();
                    return (
                      (t = {
                        id: n,
                        observer: new IntersectionObserver((e) => {
                          e.forEach((e) => {
                            let t = a.get(e.target),
                              n = e.isIntersecting || e.intersectionRatio > 0;
                            t && n && t(n);
                          });
                        }, e),
                        elements: a,
                      }),
                      s.push(n),
                      i.set(n, t),
                      t
                    );
                  })(n);
                  return (
                    o.set(e, t),
                    a.observe(e),
                    function () {
                      if ((o.delete(e), a.unobserve(e), 0 === o.size)) {
                        (a.disconnect(), i.delete(r));
                        let e = s.findIndex(
                          (e) => e.root === r.root && e.margin === r.margin,
                        );
                        e > -1 && s.splice(e, 1);
                      }
                    }
                  );
                })(e, (e) => e && d(e), {
                  root: null == t ? void 0 : t.current,
                  rootMargin: n,
                });
            } else if (!u) {
              let e = (0, a.requestIdleCallback)(() => d(!0));
              return () => (0, a.cancelIdleCallback)(e);
            }
          }, [c, n, t, u, f.current]),
          [
            p,
            u,
            (0, r.useCallback)(() => {
              d(!1);
            }, []),
          ]
        );
      }
      ("function" == typeof t.default ||
        ("object" == typeof t.default && null !== t.default)) &&
        void 0 === t.default.__esModule &&
        (Object.defineProperty(t.default, "__esModule", { value: !0 }),
        Object.assign(t.default, t),
        (e.exports = t.default));
    },
    3904: (e, t, n) => {
      "use strict";
      n.d(t, { A: () => q });
      var r = (function () {
          function e(e) {
            var t = this;
            ((this._insertTag = function (e) {
              var n;
              ((n =
                0 === t.tags.length
                  ? t.insertionPoint
                    ? t.insertionPoint.nextSibling
                    : t.prepend
                      ? t.container.firstChild
                      : t.before
                  : t.tags[t.tags.length - 1].nextSibling),
                t.container.insertBefore(e, n),
                t.tags.push(e));
            }),
              (this.isSpeedy = void 0 === e.speedy || e.speedy),
              (this.tags = []),
              (this.ctr = 0),
              (this.nonce = e.nonce),
              (this.key = e.key),
              (this.container = e.container),
              (this.prepend = e.prepend),
              (this.insertionPoint = e.insertionPoint),
              (this.before = null));
          }
          var t = e.prototype;
          return (
            (t.hydrate = function (e) {
              e.forEach(this._insertTag);
            }),
            (t.insert = function (e) {
              this.ctr % (this.isSpeedy ? 65e3 : 1) == 0 &&
                this._insertTag(
                  ((t = document.createElement("style")).setAttribute(
                    "data-emotion",
                    this.key,
                  ),
                  void 0 !== this.nonce && t.setAttribute("nonce", this.nonce),
                  t.appendChild(document.createTextNode("")),
                  t.setAttribute("data-s", ""),
                  t),
                );
              var t,
                n = this.tags[this.tags.length - 1];
              if (this.isSpeedy) {
                var r = (function (e) {
                  if (e.sheet) return e.sheet;
                  for (var t = 0; t < document.styleSheets.length; t++)
                    if (document.styleSheets[t].ownerNode === e)
                      return document.styleSheets[t];
                })(n);
                try {
                  r.insertRule(e, r.cssRules.length);
                } catch (e) {}
              } else n.appendChild(document.createTextNode(e));
              this.ctr++;
            }),
            (t.flush = function () {
              (this.tags.forEach(function (e) {
                var t;
                return null == (t = e.parentNode) ? void 0 : t.removeChild(e);
              }),
                (this.tags = []),
                (this.ctr = 0));
            }),
            e
          );
        })(),
        a = Math.abs,
        o = String.fromCharCode,
        i = Object.assign;
      function s(e, t, n) {
        return e.replace(t, n);
      }
      function l(e, t) {
        return e.indexOf(t);
      }
      function c(e, t) {
        return 0 | e.charCodeAt(t);
      }
      function u(e, t, n) {
        return e.slice(t, n);
      }
      function d(e) {
        return e.length;
      }
      function f(e, t) {
        return (t.push(e), e);
      }
      var p = 1,
        h = 1,
        v = 0,
        b = 0,
        m = 0,
        y = "";
      function g(e, t, n, r, a, o, i) {
        return {
          value: e,
          root: t,
          parent: n,
          type: r,
          props: a,
          children: o,
          line: p,
          column: h,
          length: i,
          return: "",
        };
      }
      function k(e, t) {
        return i(
          g("", null, null, "", null, null, 0),
          e,
          { length: -e.length },
          t,
        );
      }
      function x() {
        return (
          (m = b < v ? c(y, b++) : 0),
          h++,
          10 === m && ((h = 1), p++),
          m
        );
      }
      function w() {
        return c(y, b);
      }
      function O(e) {
        switch (e) {
          case 0:
          case 9:
          case 10:
          case 13:
          case 32:
            return 5;
          case 33:
          case 43:
          case 44:
          case 47:
          case 62:
          case 64:
          case 126:
          case 59:
          case 123:
          case 125:
            return 4;
          case 58:
            return 3;
          case 34:
          case 39:
          case 40:
          case 91:
            return 2;
          case 41:
          case 93:
            return 1;
        }
        return 0;
      }
      function j(e) {
        return ((p = h = 1), (v = d((y = e))), (b = 0), []);
      }
      function T(e) {
        var t, n;
        return ((t = b - 1),
        (n = (function e(t) {
          for (; x();)
            switch (m) {
              case t:
                return b;
              case 34:
              case 39:
                34 !== t && 39 !== t && e(m);
                break;
              case 40:
                41 === t && e(t);
                break;
              case 92:
                x();
            }
          return b;
        })(91 === e ? e + 2 : 40 === e ? e + 1 : e)),
        u(y, t, n)).trim();
      }
      var S = "-ms-",
        P = "-moz-",
        E = "-webkit-",
        N = "comm",
        C = "rule",
        _ = "decl",
        A = "@keyframes";
      function R(e, t) {
        for (var n = "", r = e.length, a = 0; a < r; a++)
          n += t(e[a], a, e, t) || "";
        return n;
      }
      function F(e, t, n, r) {
        switch (e.type) {
          case "@layer":
            if (e.children.length) break;
          case "@import":
          case _:
            return (e.return = e.return || e.value);
          case N:
            return "";
          case A:
            return (e.return = e.value + "{" + R(e.children, r) + "}");
          case C:
            e.value = e.props.join(",");
        }
        return d((n = R(e.children, r)))
          ? (e.return = e.value + "{" + n + "}")
          : "";
      }
      function D(e, t, n, r, o, i, l, c, d, f, p) {
        for (
          var h = o - 1,
            v = 0 === o ? i : [""],
            b = v.length,
            m = 0,
            y = 0,
            k = 0;
          m < r;
          ++m
        )
          for (
            var x = 0, w = u(e, h + 1, (h = a((y = l[m])))), O = e;
            x < b;
            ++x
          )
            (O = (y > 0 ? v[x] + " " + w : s(w, /&\f/g, v[x])).trim()) &&
              (d[k++] = O);
        return g(e, t, n, 0 === o ? C : c, d, f, p);
      }
      function I(e, t, n, r) {
        return g(e, t, n, _, u(e, 0, r), u(e, r + 1, -1), r);
      }
      var M = function (e, t, n) {
          for (
            var r = 0, a = 0;
            (r = a), (a = w()), 38 === r && 12 === a && (t[n] = 1), !O(a);
          )
            x();
          return u(y, e, b);
        },
        L = function (e, t) {
          var n = -1,
            r = 44;
          do
            switch (O(r)) {
              case 0:
                (38 === r && 12 === w() && (t[n] = 1),
                  (e[n] += M(b - 1, t, n)));
                break;
              case 2:
                e[n] += T(r);
                break;
              case 4:
                if (44 === r) {
                  ((e[++n] = 58 === w() ? "&\f" : ""), (t[n] = e[n].length));
                  break;
                }
              default:
                e[n] += o(r);
            }
          while ((r = x()));
          return e;
        },
        B = function (e, t) {
          var n;
          return ((n = L(j(e), t)), (y = ""), n);
        },
        $ = new WeakMap(),
        G = function (e) {
          if ("rule" === e.type && e.parent && !(e.length < 1)) {
            for (
              var t = e.value,
                n = e.parent,
                r = e.column === n.column && e.line === n.line;
              "rule" !== n.type;
            )
              if (!(n = n.parent)) return;
            if (
              (1 !== e.props.length || 58 === t.charCodeAt(0) || $.get(n)) &&
              !r
            ) {
              $.set(e, !0);
              for (
                var a = [], o = B(t, a), i = n.props, s = 0, l = 0;
                s < o.length;
                s++
              )
                for (var c = 0; c < i.length; c++, l++)
                  e.props[l] = a[s]
                    ? o[s].replace(/&\f/g, i[c])
                    : i[c] + " " + o[s];
            }
          }
        },
        U = function (e) {
          if ("decl" === e.type) {
            var t = e.value;
            108 === t.charCodeAt(0) &&
              98 === t.charCodeAt(2) &&
              ((e.return = ""), (e.value = ""));
          }
        },
        z = [
          function (e, t, n, r) {
            if (e.length > -1 && !e.return)
              switch (e.type) {
                case _:
                  e.return = (function e(t, n) {
                    switch (
                      45 ^ c(t, 0)
                        ? (((((((n << 2) ^ c(t, 0)) << 2) ^ c(t, 1)) << 2) ^
                            c(t, 2)) <<
                            2) ^
                          c(t, 3)
                        : 0
                    ) {
                      case 5103:
                        return E + "print-" + t + t;
                      case 5737:
                      case 4201:
                      case 3177:
                      case 3433:
                      case 1641:
                      case 4457:
                      case 2921:
                      case 5572:
                      case 6356:
                      case 5844:
                      case 3191:
                      case 6645:
                      case 3005:
                      case 6391:
                      case 5879:
                      case 5623:
                      case 6135:
                      case 4599:
                      case 4855:
                      case 4215:
                      case 6389:
                      case 5109:
                      case 5365:
                      case 5621:
                      case 3829:
                        return E + t + t;
                      case 5349:
                      case 4246:
                      case 4810:
                      case 6968:
                      case 2756:
                        return E + t + P + t + S + t + t;
                      case 6828:
                      case 4268:
                        return E + t + S + t + t;
                      case 6165:
                        return E + t + S + "flex-" + t + t;
                      case 5187:
                        return (
                          E +
                          t +
                          s(
                            t,
                            /(\w+).+(:[^]+)/,
                            E + "box-$1$2" + S + "flex-$1$2",
                          ) +
                          t
                        );
                      case 5443:
                        return (
                          E + t + S + "flex-item-" + s(t, /flex-|-self/, "") + t
                        );
                      case 4675:
                        return (
                          E +
                          t +
                          S +
                          "flex-line-pack" +
                          s(t, /align-content|flex-|-self/, "") +
                          t
                        );
                      case 5548:
                        return E + t + S + s(t, "shrink", "negative") + t;
                      case 5292:
                        return E + t + S + s(t, "basis", "preferred-size") + t;
                      case 6060:
                        return (
                          E +
                          "box-" +
                          s(t, "-grow", "") +
                          E +
                          t +
                          S +
                          s(t, "grow", "positive") +
                          t
                        );
                      case 4554:
                        return (
                          E + s(t, /([^-])(transform)/g, "$1" + E + "$2") + t
                        );
                      case 6187:
                        return (
                          s(
                            s(
                              s(t, /(zoom-|grab)/, E + "$1"),
                              /(image-set)/,
                              E + "$1",
                            ),
                            t,
                            "",
                          ) + t
                        );
                      case 5495:
                      case 3959:
                        return s(t, /(image-set\([^]*)/, E + "$1$`$1");
                      case 4968:
                        return (
                          s(
                            s(
                              t,
                              /(.+:)(flex-)?(.*)/,
                              E + "box-pack:$3" + S + "flex-pack:$3",
                            ),
                            /s.+-b[^;]+/,
                            "justify",
                          ) +
                          E +
                          t +
                          t
                        );
                      case 4095:
                      case 3583:
                      case 4068:
                      case 2532:
                        return s(t, /(.+)-inline(.+)/, E + "$1$2") + t;
                      case 8116:
                      case 7059:
                      case 5753:
                      case 5535:
                      case 5445:
                      case 5701:
                      case 4933:
                      case 4677:
                      case 5533:
                      case 5789:
                      case 5021:
                      case 4765:
                        if (d(t) - 1 - n > 6)
                          switch (c(t, n + 1)) {
                            case 109:
                              if (45 !== c(t, n + 4)) break;
                            case 102:
                              return (
                                s(
                                  t,
                                  /(.+:)(.+)-([^]+)/,
                                  "$1" +
                                    E +
                                    "$2-$3$1" +
                                    P +
                                    (108 == c(t, n + 3) ? "$3" : "$2-$3"),
                                ) + t
                              );
                            case 115:
                              return ~l(t, "stretch")
                                ? e(s(t, "stretch", "fill-available"), n) + t
                                : t;
                          }
                        break;
                      case 4949:
                        if (115 !== c(t, n + 1)) break;
                      case 6444:
                        switch (c(t, d(t) - 3 - (~l(t, "!important") && 10))) {
                          case 107:
                            return s(t, ":", ":" + E) + t;
                          case 101:
                            return (
                              s(
                                t,
                                /(.+:)([^;!]+)(;|!.+)?/,
                                "$1" +
                                  E +
                                  (45 === c(t, 14) ? "inline-" : "") +
                                  "box$3$1" +
                                  E +
                                  "$2$3$1" +
                                  S +
                                  "$2box$3",
                              ) + t
                            );
                        }
                        break;
                      case 5936:
                        switch (c(t, n + 11)) {
                          case 114:
                            return (
                              E + t + S + s(t, /[svh]\w+-[tblr]{2}/, "tb") + t
                            );
                          case 108:
                            return (
                              E +
                              t +
                              S +
                              s(t, /[svh]\w+-[tblr]{2}/, "tb-rl") +
                              t
                            );
                          case 45:
                            return (
                              E + t + S + s(t, /[svh]\w+-[tblr]{2}/, "lr") + t
                            );
                        }
                        return E + t + S + t + t;
                    }
                    return t;
                  })(e.value, e.length);
                  break;
                case A:
                  return R([k(e, { value: s(e.value, "@", "@" + E) })], r);
                case C:
                  if (e.length) {
                    var a, o;
                    return (
                      (a = e.props),
                      (o = function (t) {
                        var n;
                        switch (
                          ((n = t),
                          (n = /(::plac\w+|:read-\w+)/.exec(n)) ? n[0] : n)
                        ) {
                          case ":read-only":
                          case ":read-write":
                            return R(
                              [
                                k(e, {
                                  props: [s(t, /:(read-\w+)/, ":" + P + "$1")],
                                }),
                              ],
                              r,
                            );
                          case "::placeholder":
                            return R(
                              [
                                k(e, {
                                  props: [
                                    s(t, /:(plac\w+)/, ":" + E + "input-$1"),
                                  ],
                                }),
                                k(e, {
                                  props: [s(t, /:(plac\w+)/, ":" + P + "$1")],
                                }),
                                k(e, {
                                  props: [s(t, /:(plac\w+)/, S + "input-$1")],
                                }),
                              ],
                              r,
                            );
                        }
                        return "";
                      }),
                      a.map(o).join("")
                    );
                  }
              }
          },
        ],
        q = function (e) {
          var t,
            n,
            a,
            i,
            v,
            k = e.key;
          if ("css" === k) {
            var S = document.querySelectorAll(
              "style[data-emotion]:not([data-s])",
            );
            Array.prototype.forEach.call(S, function (e) {
              -1 !== e.getAttribute("data-emotion").indexOf(" ") &&
                (document.head.appendChild(e), e.setAttribute("data-s", ""));
            });
          }
          var P = e.stylisPlugins || z,
            E = {},
            C = [];
          ((i = e.container || document.head),
            Array.prototype.forEach.call(
              document.querySelectorAll('style[data-emotion^="' + k + ' "]'),
              function (e) {
                for (
                  var t = e.getAttribute("data-emotion").split(" "), n = 1;
                  n < t.length;
                  n++
                )
                  E[t[n]] = !0;
                C.push(e);
              },
            ));
          var _ =
              ((n = (t = [G, U].concat(P, [
                F,
                ((a = function (e) {
                  v.insert(e);
                }),
                function (e) {
                  !e.root && (e = e.return) && a(e);
                }),
              ])).length),
              function (e, r, a, o) {
                for (var i = "", s = 0; s < n; s++) i += t[s](e, r, a, o) || "";
                return i;
              }),
            A = function (e) {
              var t, n;
              return R(
                ((n = (function e(t, n, r, a, i, v, k, j, S) {
                  for (
                    var P,
                      E = 0,
                      C = 0,
                      _ = k,
                      A = 0,
                      R = 0,
                      F = 0,
                      M = 1,
                      L = 1,
                      B = 1,
                      $ = 0,
                      G = "",
                      U = i,
                      z = v,
                      q = a,
                      K = G;
                    L;
                  )
                    switch (((F = $), ($ = x()))) {
                      case 40:
                        if (108 != F && 58 == c(K, _ - 1)) {
                          -1 != l((K += s(T($), "&", "&\f")), "&\f") &&
                            (B = -1);
                          break;
                        }
                      case 34:
                      case 39:
                      case 91:
                        K += T($);
                        break;
                      case 9:
                      case 10:
                      case 13:
                      case 32:
                        K += (function (e) {
                          for (; (m = w());)
                            if (m < 33) x();
                            else break;
                          return O(e) > 2 || O(m) > 3 ? "" : " ";
                        })(F);
                        break;
                      case 92:
                        K += (function (e, t) {
                          for (
                            var n;
                            --t &&
                            x() &&
                            !(m < 48) &&
                            !(m > 102) &&
                            (!(m > 57) || !(m < 65)) &&
                            (!(m > 70) || !(m < 97));
                          );
                          return (
                            (n = b + (t < 6 && 32 == w() && 32 == x())),
                            u(y, e, n)
                          );
                        })(b - 1, 7);
                        continue;
                      case 47:
                        switch (w()) {
                          case 42:
                          case 47:
                            f(
                              ((P = (function (e, t) {
                                for (; x();)
                                  if (e + m === 57) break;
                                  else if (e + m === 84 && 47 === w()) break;
                                return (
                                  "/*" +
                                  u(y, t, b - 1) +
                                  "*" +
                                  o(47 === e ? e : x())
                                );
                              })(x(), b)),
                              g(P, n, r, N, o(m), u(P, 2, -2), 0)),
                              S,
                            );
                            break;
                          default:
                            K += "/";
                        }
                        break;
                      case 123 * M:
                        j[E++] = d(K) * B;
                      case 125 * M:
                      case 59:
                      case 0:
                        switch ($) {
                          case 0:
                          case 125:
                            L = 0;
                          case 59 + C:
                            (-1 == B && (K = s(K, /\f/g, "")),
                              R > 0 &&
                                d(K) - _ &&
                                f(
                                  R > 32
                                    ? I(K + ";", a, r, _ - 1)
                                    : I(s(K, " ", "") + ";", a, r, _ - 2),
                                  S,
                                ));
                            break;
                          case 59:
                            K += ";";
                          default:
                            if (
                              (f(
                                (q = D(
                                  K,
                                  n,
                                  r,
                                  E,
                                  C,
                                  i,
                                  j,
                                  G,
                                  (U = []),
                                  (z = []),
                                  _,
                                )),
                                v,
                              ),
                              123 === $)
                            )
                              if (0 === C) e(K, n, q, q, U, v, _, j, z);
                              else
                                switch (99 === A && 110 === c(K, 3) ? 100 : A) {
                                  case 100:
                                  case 108:
                                  case 109:
                                  case 115:
                                    e(
                                      t,
                                      q,
                                      q,
                                      a &&
                                        f(
                                          D(
                                            t,
                                            q,
                                            q,
                                            0,
                                            0,
                                            i,
                                            j,
                                            G,
                                            i,
                                            (U = []),
                                            _,
                                          ),
                                          z,
                                        ),
                                      i,
                                      z,
                                      _,
                                      j,
                                      a ? U : z,
                                    );
                                    break;
                                  default:
                                    e(K, q, q, q, [""], z, 0, j, z);
                                }
                        }
                        ((E = C = R = 0), (M = B = 1), (G = K = ""), (_ = k));
                        break;
                      case 58:
                        ((_ = 1 + d(K)), (R = F));
                      default:
                        if (M < 1) {
                          if (123 == $) --M;
                          else if (
                            125 == $ &&
                            0 == M++ &&
                            125 ==
                              ((m = b > 0 ? c(y, --b) : 0),
                              h--,
                              10 === m && ((h = 1), p--),
                              m)
                          )
                            continue;
                        }
                        switch (((K += o($)), $ * M)) {
                          case 38:
                            B = C > 0 ? 1 : ((K += "\f"), -1);
                            break;
                          case 44:
                            ((j[E++] = (d(K) - 1) * B), (B = 1));
                            break;
                          case 64:
                            (45 === w() && (K += T(x())),
                              (A = w()),
                              (C = _ =
                                d(
                                  (G = K +=
                                    (function (e) {
                                      for (; !O(w());) x();
                                      return u(y, e, b);
                                    })(b)),
                                )),
                              $++);
                            break;
                          case 45:
                            45 === F && 2 == d(K) && (M = 0);
                        }
                    }
                  return v;
                })("", null, null, null, [""], (t = j((t = e))), 0, [0], t)),
                (y = ""),
                n),
                _,
              );
            },
            M = {
              key: k,
              sheet: new r({
                key: k,
                container: i,
                nonce: e.nonce,
                speedy: e.speedy,
                prepend: e.prepend,
                insertionPoint: e.insertionPoint,
              }),
              nonce: e.nonce,
              inserted: E,
              registered: {},
              insert: function (e, t, n, r) {
                ((v = n),
                  A(e ? e + "{" + t.styles + "}" : t.styles),
                  r && (M.inserted[t.name] = !0));
              },
            };
          return (M.sheet.hydrate(C), M);
        };
    },
    4009: (e, t, n) => {
      "use strict";
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        !(function (e, t) {
          for (var n in t)
            Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
        })(t, {
          default: function () {
            return w;
          },
          useLinkStatus: function () {
            return x;
          },
        }));
      let r = n(8365),
        a = n(7876),
        o = r._(n(4232)),
        i = n(4727),
        s = n(1623),
        l = n(170),
        c = n(464),
        u = n(125),
        d = n(242),
        f = n(3786),
        p = n(4327),
        h = n(9094),
        v = n(9203);
      n(5785);
      let b = new Set();
      function m(e, t, n, r) {
        if ((0, s.isLocalURL)(t)) {
          if (!r.bypassPrefetchedCheck) {
            let a =
              t +
              "%" +
              n +
              "%" +
              (void 0 !== r.locale
                ? r.locale
                : "locale" in e
                  ? e.locale
                  : void 0);
            if (b.has(a)) return;
            b.add(a);
          }
          e.prefetch(t, n, r).catch((e) => {});
        }
      }
      function y(e) {
        return "string" == typeof e ? e : (0, l.formatUrl)(e);
      }
      let g = o.default.forwardRef(function (e, t) {
          let n,
            r,
            {
              href: l,
              as: b,
              children: g,
              prefetch: k = null,
              passHref: x,
              replace: w,
              shallow: O,
              scroll: j,
              locale: T,
              onClick: S,
              onNavigate: P,
              onMouseEnter: E,
              onTouchStart: N,
              legacyBehavior: C = !1,
              ..._
            } = e;
          ((n = g),
            C &&
              ("string" == typeof n || "number" == typeof n) &&
              (n = (0, a.jsx)("a", { children: n })));
          let A = o.default.useContext(d.RouterContext),
            R = !1 !== k,
            { href: F, as: D } = o.default.useMemo(() => {
              if (!A) {
                let e = y(l);
                return { href: e, as: b ? y(b) : e };
              }
              let [e, t] = (0, i.resolveHref)(A, l, !0);
              return { href: e, as: b ? (0, i.resolveHref)(A, b) : t || e };
            }, [A, l, b]),
            I = o.default.useRef(F),
            M = o.default.useRef(D);
          C && (r = o.default.Children.only(n));
          let L = C ? r && "object" == typeof r && r.ref : t,
            [B, $, G] = (0, f.useIntersection)({ rootMargin: "200px" }),
            U = o.default.useCallback(
              (e) => {
                ((M.current !== D || I.current !== F) &&
                  (G(), (M.current = D), (I.current = F)),
                  B(e));
              },
              [D, F, G, B],
            ),
            z = (0, v.useMergedRef)(U, L);
          o.default.useEffect(() => {
            A && $ && R && m(A, F, D, { locale: T });
          }, [D, F, $, T, R, null == A ? void 0 : A.locale, A]);
          let q = {
            ref: z,
            onClick(e) {
              (C || "function" != typeof S || S(e),
                C &&
                  r.props &&
                  "function" == typeof r.props.onClick &&
                  r.props.onClick(e),
                A &&
                  (e.defaultPrevented ||
                    (function (e, t, n, r, a, o, i, l, c) {
                      let { nodeName: u } = e.currentTarget;
                      if (!(
                        ("A" === u.toUpperCase() &&
                          (function (e) {
                            let t = e.currentTarget.getAttribute("target");
                            return (
                              (t && "_self" !== t) ||
                              e.metaKey ||
                              e.ctrlKey ||
                              e.shiftKey ||
                              e.altKey ||
                              (e.nativeEvent && 2 === e.nativeEvent.which)
                            );
                          })(e)) ||
                        e.currentTarget.hasAttribute("download")
                      )) {
                        if (!(0, s.isLocalURL)(n)) {
                          a && (e.preventDefault(), location.replace(n));
                          return;
                        }
                        (e.preventDefault(),
                          (() => {
                            if (c) {
                              let e = !1;
                              if (
                                (c({
                                  preventDefault: () => {
                                    e = !0;
                                  },
                                }),
                                e)
                              )
                                return;
                            }
                            let e = null == i || i;
                            "beforePopState" in t
                              ? t[a ? "replace" : "push"](n, r, {
                                  shallow: o,
                                  locale: l,
                                  scroll: e,
                                })
                              : t[a ? "replace" : "push"](r || n, {
                                  scroll: e,
                                });
                          })());
                      }
                    })(e, A, F, D, w, O, j, T, P)));
            },
            onMouseEnter(e) {
              (C || "function" != typeof E || E(e),
                C &&
                  r.props &&
                  "function" == typeof r.props.onMouseEnter &&
                  r.props.onMouseEnter(e),
                A &&
                  m(A, F, D, {
                    locale: T,
                    priority: !0,
                    bypassPrefetchedCheck: !0,
                  }));
            },
            onTouchStart: function (e) {
              (C || "function" != typeof N || N(e),
                C &&
                  r.props &&
                  "function" == typeof r.props.onTouchStart &&
                  r.props.onTouchStart(e),
                A &&
                  m(A, F, D, {
                    locale: T,
                    priority: !0,
                    bypassPrefetchedCheck: !0,
                  }));
            },
          };
          if ((0, c.isAbsoluteUrl)(D)) q.href = D;
          else if (!C || x || ("a" === r.type && !("href" in r.props))) {
            let e = void 0 !== T ? T : null == A ? void 0 : A.locale;
            q.href =
              ((null == A ? void 0 : A.isLocaleDomain) &&
                (0, p.getDomainLocale)(
                  D,
                  e,
                  null == A ? void 0 : A.locales,
                  null == A ? void 0 : A.domainLocales,
                )) ||
              (0, h.addBasePath)(
                (0, u.addLocale)(D, e, null == A ? void 0 : A.defaultLocale),
              );
          }
          return C
            ? o.default.cloneElement(r, q)
            : (0, a.jsx)("a", { ..._, ...q, children: n });
        }),
        k = (0, o.createContext)({ pending: !1 }),
        x = () => (0, o.useContext)(k),
        w = g;
      ("function" == typeof t.default ||
        ("object" == typeof t.default && null !== t.default)) &&
        void 0 === t.default.__esModule &&
        (Object.defineProperty(t.default, "__esModule", { value: !0 }),
        Object.assign(t.default, t),
        (e.exports = t.default));
    },
    4326: (e, t, n) => {
      "use strict";
      n.d(t, { C: () => i, T: () => l, w: () => s });
      var r = n(4232),
        a = n(3904);
      (n(7955), n(8455));
      var o = r.createContext(
          "undefined" != typeof HTMLElement ? (0, a.A)({ key: "css" }) : null,
        ),
        i = o.Provider,
        s = function (e) {
          return (0, r.forwardRef)(function (t, n) {
            return e(t, (0, r.useContext)(o), n);
          });
        },
        l = r.createContext({});
    },
    4327: (e, t, n) => {
      "use strict";
      function r(e, t, n, r) {
        return !1;
      }
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "getDomainLocale", {
          enumerable: !0,
          get: function () {
            return r;
          },
        }),
        n(9783),
        ("function" == typeof t.default ||
          ("object" == typeof t.default && null !== t.default)) &&
          void 0 === t.default.__esModule &&
          (Object.defineProperty(t.default, "__esModule", { value: !0 }),
          Object.assign(t.default, t),
          (e.exports = t.default)));
    },
    4882: (e, t, n) => {
      "use strict";
      n.d(t, { A: () => a });
      var r = n(7876);
      let a = () =>
        (0, r.jsxs)("svg", {
          className: "ed-ext-arrow",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 2,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": "true",
          focusable: "false",
          children: [
            (0, r.jsx)("path", { d: "M7 7h10v10" }),
            (0, r.jsx)("path", { d: "M7 17 17 7" }),
          ],
        });
    },
    5062: (e, t, n) => {
      e.exports = n(9706)();
    },
    5785: (e, t) => {
      "use strict";
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "errorOnce", {
          enumerable: !0,
          get: function () {
            return n;
          },
        }));
      let n = (e) => {};
    },
    6894: (e, t, n) => {
      "use strict";
      function r(e) {
        return (r =
          "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
            ? function (e) {
                return typeof e;
              }
            : function (e) {
                return e &&
                  "function" == typeof Symbol &&
                  e.constructor === Symbol &&
                  e !== Symbol.prototype
                  ? "symbol"
                  : typeof e;
              })(e);
      }
      function a(e, t) {
        return (a = Object.setPrototypeOf
          ? Object.setPrototypeOf.bind()
          : function (e, t) {
              return ((e.__proto__ = t), e);
            })(e, t);
      }
      function o(e) {
        if (void 0 === e)
          throw ReferenceError(
            "this hasn't been initialised - super() hasn't been called",
          );
        return e;
      }
      function i(e) {
        return (i = Object.setPrototypeOf
          ? Object.getPrototypeOf.bind()
          : function (e) {
              return e.__proto__ || Object.getPrototypeOf(e);
            })(e);
      }
      function s(e) {
        var t = (function (e, t) {
          if ("object" !== r(e) || null === e) return e;
          var n = e[Symbol.toPrimitive];
          if (void 0 !== n) {
            var a = n.call(e, t || "default");
            if ("object" !== r(a)) return a;
            throw TypeError("@@toPrimitive must return a primitive value.");
          }
          return ("string" === t ? String : Number)(e);
        })(e, "string");
        return "symbol" === r(t) ? t : String(t);
      }
      var l = n(4232),
        c = n(5062),
        u = n(3351).createFocusTrap,
        d = n(9130).isFocusable,
        f = (function (e) {
          if ("function" != typeof e && null !== e)
            throw TypeError(
              "Super expression must either be null or a function",
            );
          ((u.prototype = Object.create(e && e.prototype, {
            constructor: { value: u, writable: !0, configurable: !0 },
          })),
            Object.defineProperty(u, "prototype", { writable: !1 }),
            e && a(u, e));
          var t,
            n,
            c =
              ((t = (function () {
                if (
                  "undefined" == typeof Reflect ||
                  !Reflect.construct ||
                  Reflect.construct.sham
                )
                  return !1;
                if ("function" == typeof Proxy) return !0;
                try {
                  return (
                    Boolean.prototype.valueOf.call(
                      Reflect.construct(Boolean, [], function () {}),
                    ),
                    !0
                  );
                } catch (e) {
                  return !1;
                }
              })()),
              function () {
                var e,
                  n = i(u);
                return (
                  (e = t
                    ? Reflect.construct(n, arguments, i(this).constructor)
                    : n.apply(this, arguments)),
                  (function (e, t) {
                    if (t && ("object" === r(t) || "function" == typeof t))
                      return t;
                    if (void 0 !== t)
                      throw TypeError(
                        "Derived constructors may only return object or undefined",
                      );
                    return o(e);
                  })(this, e)
                );
              });
          function u(e) {
            if (!(this instanceof u))
              throw TypeError("Cannot call a class as a function");
            ((t = o((a = c.call(this, e)))),
              (n = "getNodeForOption"),
              (r = function (e) {
                var t,
                  n,
                  r =
                    null != (t = this.internalOptions[e])
                      ? t
                      : this.originalOptions[e];
                if ("function" == typeof r) {
                  for (
                    var a = arguments.length,
                      o = Array(a > 1 ? a - 1 : 0),
                      i = 1;
                    i < a;
                    i++
                  )
                    o[i - 1] = arguments[i];
                  r = r.apply(void 0, o);
                }
                if ((!0 === r && (r = void 0), !r)) {
                  if (void 0 === r || !1 === r) return r;
                  throw Error(
                    "`".concat(
                      e,
                      "` was specified but was not a node, or did not return a node",
                    ),
                  );
                }
                var s = r;
                if (
                  "string" == typeof r &&
                  !(s =
                    null == (n = this.getDocument())
                      ? void 0
                      : n.querySelector(r))
                )
                  throw Error(
                    "`".concat(e, "` as selector refers to no known node"),
                  );
                return s;
              }),
              (n = s(n)) in t
                ? Object.defineProperty(t, n, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                  })
                : (t[n] = r),
              (a.handleDeactivate = a.handleDeactivate.bind(o(a))),
              (a.handlePostDeactivate = a.handlePostDeactivate.bind(o(a))),
              (a.handleClickOutsideDeactivates =
                a.handleClickOutsideDeactivates.bind(o(a))),
              (a.internalOptions = {
                returnFocusOnDeactivate: !1,
                checkCanReturnFocus: null,
                onDeactivate: a.handleDeactivate,
                onPostDeactivate: a.handlePostDeactivate,
                clickOutsideDeactivates: a.handleClickOutsideDeactivates,
              }),
              (a.originalOptions = {
                returnFocusOnDeactivate: !0,
                onDeactivate: null,
                onPostDeactivate: null,
                checkCanReturnFocus: null,
                clickOutsideDeactivates: !1,
              }));
            var t,
              n,
              r,
              a,
              i = e.focusTrapOptions;
            for (var l in i)
              if (Object.prototype.hasOwnProperty.call(i, l)) {
                if (
                  "returnFocusOnDeactivate" === l ||
                  "onDeactivate" === l ||
                  "onPostDeactivate" === l ||
                  "checkCanReturnFocus" === l ||
                  "clickOutsideDeactivates" === l
                ) {
                  a.originalOptions[l] = i[l];
                  continue;
                }
                a.internalOptions[l] = i[l];
              }
            return (
              (a.outsideClick = null),
              (a.focusTrapElements = e.containerElements || []),
              a.updatePreviousElement(),
              a
            );
          }
          return (
            (n = [
              {
                key: "getDocument",
                value: function () {
                  return (
                    this.props.focusTrapOptions.document ||
                    ("undefined" != typeof document ? document : void 0)
                  );
                },
              },
              {
                key: "getReturnFocusNode",
                value: function () {
                  var e = this.getNodeForOption(
                    "setReturnFocus",
                    this.previouslyFocusedElement,
                  );
                  return e || (!1 !== e && this.previouslyFocusedElement);
                },
              },
              {
                key: "updatePreviousElement",
                value: function () {
                  var e = this.getDocument();
                  e && (this.previouslyFocusedElement = e.activeElement);
                },
              },
              {
                key: "deactivateTrap",
                value: function () {
                  this.focusTrap &&
                    this.focusTrap.active &&
                    this.focusTrap.deactivate({
                      returnFocus: !1,
                      checkCanReturnFocus: null,
                      onDeactivate: this.originalOptions.onDeactivate,
                    });
                },
              },
              {
                key: "handleClickOutsideDeactivates",
                value: function (e) {
                  var t =
                    "function" ==
                    typeof this.originalOptions.clickOutsideDeactivates
                      ? this.originalOptions.clickOutsideDeactivates.call(
                          null,
                          e,
                        )
                      : this.originalOptions.clickOutsideDeactivates;
                  return (
                    t &&
                      (this.outsideClick = {
                        target: e.target,
                        allowDeactivation: t,
                      }),
                    t
                  );
                },
              },
              {
                key: "handleDeactivate",
                value: function () {
                  (this.originalOptions.onDeactivate &&
                    this.originalOptions.onDeactivate.call(null),
                    this.deactivateTrap());
                },
              },
              {
                key: "handlePostDeactivate",
                value: function () {
                  var e = this,
                    t = function () {
                      var t = e.getReturnFocusNode(),
                        n = !!(
                          e.originalOptions.returnFocusOnDeactivate &&
                          null != t &&
                          t.focus &&
                          (!e.outsideClick ||
                            (e.outsideClick.allowDeactivation &&
                              !d(
                                e.outsideClick.target,
                                e.internalOptions.tabbableOptions,
                              )))
                        ),
                        r = e.internalOptions.preventScroll;
                      (n && t.focus({ preventScroll: void 0 !== r && r }),
                        e.originalOptions.onPostDeactivate &&
                          e.originalOptions.onPostDeactivate.call(null),
                        (e.outsideClick = null));
                    };
                  this.originalOptions.checkCanReturnFocus
                    ? this.originalOptions.checkCanReturnFocus
                        .call(null, this.getReturnFocusNode())
                        .then(t, t)
                    : t();
                },
              },
              {
                key: "setupFocusTrap",
                value: function () {
                  this.focusTrap
                    ? this.props.active &&
                      !this.focusTrap.active &&
                      (this.focusTrap.activate(),
                      this.props.paused && this.focusTrap.pause())
                    : this.focusTrapElements.some(Boolean) &&
                      ((this.focusTrap = this.props._createFocusTrap(
                        this.focusTrapElements,
                        this.internalOptions,
                      )),
                      this.props.active && this.focusTrap.activate(),
                      this.props.paused && this.focusTrap.pause());
                },
              },
              {
                key: "componentDidMount",
                value: function () {
                  this.props.active && this.setupFocusTrap();
                },
              },
              {
                key: "componentDidUpdate",
                value: function (e) {
                  if (this.focusTrap) {
                    e.containerElements !== this.props.containerElements &&
                      this.focusTrap.updateContainerElements(
                        this.props.containerElements,
                      );
                    var t = !e.active && this.props.active,
                      n = e.active && !this.props.active,
                      r = !e.paused && this.props.paused,
                      a = e.paused && !this.props.paused;
                    if (
                      (t &&
                        (this.updatePreviousElement(),
                        this.focusTrap.activate()),
                      n)
                    )
                      return void this.deactivateTrap();
                    (r && this.focusTrap.pause(),
                      a && this.focusTrap.unpause());
                  } else
                    (e.containerElements !== this.props.containerElements &&
                      (this.focusTrapElements = this.props.containerElements),
                      this.props.active &&
                        (this.updatePreviousElement(), this.setupFocusTrap()));
                },
              },
              {
                key: "componentWillUnmount",
                value: function () {
                  this.deactivateTrap();
                },
              },
              {
                key: "render",
                value: function () {
                  var e = this,
                    t = this.props.children
                      ? l.Children.only(this.props.children)
                      : void 0;
                  if (t) {
                    if (t.type && t.type === l.Fragment)
                      throw Error(
                        "A focus-trap cannot use a Fragment as its child container. Try replacing it with a <div> element.",
                      );
                    return l.cloneElement(t, {
                      ref: function (n) {
                        var r = e.props.containerElements;
                        (t &&
                          ("function" == typeof t.ref
                            ? t.ref(n)
                            : t.ref && (t.ref.current = n)),
                          (e.focusTrapElements = r || [n]));
                      },
                    });
                  }
                  return null;
                },
              },
            ]),
            (function (e, t) {
              for (var n = 0; n < t.length; n++) {
                var r = t[n];
                ((r.enumerable = r.enumerable || !1),
                  (r.configurable = !0),
                  "value" in r && (r.writable = !0),
                  Object.defineProperty(e, s(r.key), r));
              }
            })(u.prototype, n),
            Object.defineProperty(u, "prototype", { writable: !1 }),
            u
          );
        })(l.Component),
        p = "undefined" == typeof Element ? Function : Element;
      ((f.propTypes = {
        active: c.bool,
        paused: c.bool,
        focusTrapOptions: c.shape({
          document: c.object,
          onActivate: c.func,
          onPostActivate: c.func,
          checkCanFocusTrap: c.func,
          onPause: c.func,
          onPostPause: c.func,
          onUnpause: c.func,
          onPostUnpause: c.func,
          onDeactivate: c.func,
          onPostDeactivate: c.func,
          checkCanReturnFocus: c.func,
          initialFocus: c.oneOfType([
            c.instanceOf(p),
            c.string,
            c.bool,
            c.func,
          ]),
          fallbackFocus: c.oneOfType([c.instanceOf(p), c.string, c.func]),
          escapeDeactivates: c.oneOfType([c.bool, c.func]),
          clickOutsideDeactivates: c.oneOfType([c.bool, c.func]),
          returnFocusOnDeactivate: c.bool,
          setReturnFocus: c.oneOfType([
            c.instanceOf(p),
            c.string,
            c.bool,
            c.func,
          ]),
          allowOutsideClick: c.oneOfType([c.bool, c.func]),
          preventScroll: c.bool,
          tabbableOptions: c.shape({
            displayCheck: c.oneOf([
              "full",
              "legacy-full",
              "non-zero-area",
              "none",
            ]),
            getShadowRoot: c.oneOfType([c.bool, c.func]),
          }),
          trapStack: c.array,
          isKeyForward: c.func,
          isKeyBackward: c.func,
        }),
        containerElements: c.arrayOf(c.instanceOf(p)),
        children: c.oneOfType([c.element, c.instanceOf(p)]),
      }),
        (f.defaultProps = {
          active: !0,
          paused: !1,
          focusTrapOptions: {},
          _createFocusTrap: u,
        }),
        (e.exports = f));
    },
    7084: (e, t, n) => {
      "use strict";
      n.d(t, {
        $: () => c,
        BR: () => o,
        Gc: () => l,
        IP: () => d,
        Mh: () => s,
        Mu: () => h,
        PV: () => v,
        VJ: () => r,
        hS: () => i,
        k4: () => p,
        n7: () => a,
        uK: () => f,
        uy: () => u,
      });
      let r = 140000,
        a = "через 6 месяцев после скана",
        o = "Полный возврат до начала производства",
        i =
          "Индивидуальная подгонка: пришлём инструкции по сканированию после оформления заказа",
        s = 190000,
        l = "MouthPad^ (2 шт.)",
        c = "Два устройства для одного пользователя",
        u = 20000,
        d = "Возврат в любой момент до отправки устройства",
        f = !0,
        p = "Ориентировочно в 2027",
        h = "Партия 2 \xb7 отправка в 2027",
        v = "/api/checkout";
    },
    7328: (e, t, n) => {
      e.exports = n(9269);
    },
    7955: (e, t, n) => {
      "use strict";
      n.d(t, { J: () => h });
      var r,
        a = {
          animationIterationCount: 1,
          aspectRatio: 1,
          borderImageOutset: 1,
          borderImageSlice: 1,
          borderImageWidth: 1,
          boxFlex: 1,
          boxFlexGroup: 1,
          boxOrdinalGroup: 1,
          columnCount: 1,
          columns: 1,
          flex: 1,
          flexGrow: 1,
          flexPositive: 1,
          flexShrink: 1,
          flexNegative: 1,
          flexOrder: 1,
          gridRow: 1,
          gridRowEnd: 1,
          gridRowSpan: 1,
          gridRowStart: 1,
          gridColumn: 1,
          gridColumnEnd: 1,
          gridColumnSpan: 1,
          gridColumnStart: 1,
          msGridRow: 1,
          msGridRowSpan: 1,
          msGridColumn: 1,
          msGridColumnSpan: 1,
          fontWeight: 1,
          lineHeight: 1,
          opacity: 1,
          order: 1,
          orphans: 1,
          scale: 1,
          tabSize: 1,
          widows: 1,
          zIndex: 1,
          zoom: 1,
          WebkitLineClamp: 1,
          fillOpacity: 1,
          floodOpacity: 1,
          stopOpacity: 1,
          strokeDasharray: 1,
          strokeDashoffset: 1,
          strokeMiterlimit: 1,
          strokeOpacity: 1,
          strokeWidth: 1,
        },
        o = n(1945),
        i = /[A-Z]|^ms/g,
        s = /_EMO_([^_]+?)_([^]*?)_EMO_/g,
        l = function (e) {
          return 45 === e.charCodeAt(1);
        },
        c = function (e) {
          return null != e && "boolean" != typeof e;
        },
        u = (0, o.A)(function (e) {
          return l(e) ? e : e.replace(i, "-$&").toLowerCase();
        }),
        d = function (e, t) {
          switch (e) {
            case "animation":
            case "animationName":
              if ("string" == typeof t)
                return t.replace(s, function (e, t, n) {
                  return ((r = { name: t, styles: n, next: r }), t);
                });
          }
          return 1 === a[e] || l(e) || "number" != typeof t || 0 === t
            ? t
            : t + "px";
        };
      function f(e, t, n) {
        if (null == n) return "";
        if (void 0 !== n.__emotion_styles) return n;
        switch (typeof n) {
          case "boolean":
            return "";
          case "object":
            if (1 === n.anim)
              return (
                (r = { name: n.name, styles: n.styles, next: r }),
                n.name
              );
            if (void 0 !== n.styles) {
              var a = n.next;
              if (void 0 !== a)
                for (; void 0 !== a;)
                  ((r = { name: a.name, styles: a.styles, next: r }),
                    (a = a.next));
              return n.styles + ";";
            }
            return (function (e, t, n) {
              var r = "";
              if (Array.isArray(n))
                for (var a = 0; a < n.length; a++) r += f(e, t, n[a]) + ";";
              else
                for (var o in n) {
                  var i = n[o];
                  if ("object" != typeof i)
                    null != t && void 0 !== t[i]
                      ? (r += o + "{" + t[i] + "}")
                      : c(i) && (r += u(o) + ":" + d(o, i) + ";");
                  else if (
                    Array.isArray(i) &&
                    "string" == typeof i[0] &&
                    (null == t || void 0 === t[i[0]])
                  )
                    for (var s = 0; s < i.length; s++)
                      c(i[s]) && (r += u(o) + ":" + d(o, i[s]) + ";");
                  else {
                    var l = f(e, t, i);
                    switch (o) {
                      case "animation":
                      case "animationName":
                        r += u(o) + ":" + l + ";";
                        break;
                      default:
                        r += o + "{" + l + "}";
                    }
                  }
                }
              return r;
            })(e, t, n);
          case "function":
            if (void 0 !== e) {
              var o = r,
                i = n(e);
              return ((r = o), f(e, t, i));
            }
        }
        if (null == t) return n;
        var s = t[n];
        return void 0 !== s ? s : n;
      }
      var p = /label:\s*([^\s;{]+)\s*(;|$)/g;
      function h(e, t, n) {
        if (
          1 === e.length &&
          "object" == typeof e[0] &&
          null !== e[0] &&
          void 0 !== e[0].styles
        )
          return e[0];
        var a,
          o = !0,
          i = "";
        r = void 0;
        var s = e[0];
        null == s || void 0 === s.raw
          ? ((o = !1), (i += f(n, t, s)))
          : (i += s[0]);
        for (var l = 1; l < e.length; l++)
          ((i += f(n, t, e[l])), o && (i += s[l]));
        p.lastIndex = 0;
        for (var c = ""; null !== (a = p.exec(i));) c += "-" + a[1];
        return {
          name:
            (function (e) {
              for (var t, n = 0, r = 0, a = e.length; a >= 4; ++r, a -= 4)
                ((t =
                  (65535 &
                    (t =
                      (255 & e.charCodeAt(r)) |
                      ((255 & e.charCodeAt(++r)) << 8) |
                      ((255 & e.charCodeAt(++r)) << 16) |
                      ((255 & e.charCodeAt(++r)) << 24))) *
                    0x5bd1e995 +
                  (((t >>> 16) * 59797) << 16)),
                  (t ^= t >>> 24),
                  (n =
                    ((65535 & t) * 0x5bd1e995 + (((t >>> 16) * 59797) << 16)) ^
                    ((65535 & n) * 0x5bd1e995 + (((n >>> 16) * 59797) << 16))));
              switch (a) {
                case 3:
                  n ^= (255 & e.charCodeAt(r + 2)) << 16;
                case 2:
                  n ^= (255 & e.charCodeAt(r + 1)) << 8;
                case 1:
                  ((n ^= 255 & e.charCodeAt(r)),
                    (n =
                      (65535 & n) * 0x5bd1e995 + (((n >>> 16) * 59797) << 16)));
              }
              return (
                (n ^= n >>> 13),
                (
                  ((n =
                    (65535 & n) * 0x5bd1e995 + (((n >>> 16) * 59797) << 16)) ^
                    (n >>> 15)) >>>
                  0
                ).toString(36)
              );
            })(i) + c,
          styles: i,
          next: r,
        };
      }
    },
    8060: (e, t, n) => {
      "use strict";
      (n.r(t), n.d(t, { default: () => D }));
      var r = n(7876),
        a = n(4232),
        o = n(7328),
        i = n.n(o),
        s = n(1762),
        l = n.n(s),
        c = n(3750),
        u = n.n(c),
        d = n(3904),
        f = n(4326),
        p = n(188),
        h = n(8888),
        v = n(24),
        b = n(8230),
        m = n.n(b),
        y = n(9099),
        g = n(3063);
      let k = (0, r.jsxs)(r.Fragment, {
        children: [
          "The ",
          (0, r.jsx)(g.A, {}),
          " не является медицинским изделием и не предназначен для диагностики, лечения или профилактики каких-либо заболеваний, а также не управляет медицинскими устройствами и не поддерживает их. Он создан для взаимодействия без помощи рук и не предназначен для воздействия на структуру или функции организма.",
        ],
      });
      var x = n(1091),
        w = n(4882);
      let O = (e) => {
          let { title: t, links: n } = e;
          return (0, r.jsxs)("nav", {
            "aria-label": t,
            className: "ed-foot-col",
            children: [
              (0, r.jsx)("h2", { className: "ed-label-s", children: t }),
              (0, r.jsx)("ul", {
                children: n.map((e) => {
                  let { href: t, label: n, external: a } = e;
                  return (0, r.jsx)(
                    "li",
                    {
                      children: (0, r.jsxs)(m(), {
                        href: t,
                        className: "ed-foot-link",
                        ...(a
                          ? { target: "_blank", rel: "noreferrer noopener" }
                          : {}),
                        children: [
                          n,
                          a &&
                            (0, r.jsxs)(r.Fragment, {
                              children: [
                                (0, r.jsx)("span", {
                                  "aria-hidden": "true",
                                  className: "ed-foot-ext",
                                  children: (0, r.jsx)(w.A, {}),
                                }),
                                (0, r.jsx)("span", {
                                  className: "sr-only",
                                  children: " (открывается в новой вкладке)",
                                }),
                              ],
                            }),
                        ],
                      }),
                    },
                    n,
                  );
                }),
              }),
            ],
          });
        },
        j = () => {
          let e = (0, y.useRouter)().pathname,
            t = "/cart" === e,
            n = e.startsWith("/vox"),
            a = x.RG.find((e) => "/contact-us" === e.href),
            o = x.RG.filter((e) => "/contact-us" !== e.href),
            i = a ? [x.BY[0], a, ...x.BY.slice(1)] : x.BY;
          return (0, r.jsx)("footer", {
            className: "ed-footer",
            children: (0, r.jsxs)("div", {
              className: "ed-wrap",
              children: [
                !t &&
                  (0, r.jsxs)("div", {
                    className: "ed-foot-next",
                    children: [
                      (0, r.jsxs)("div", {
                        className: "ed-foot-buys",
                        children: [
                          (0, r.jsx)(m(), {
                            href: "/#buy",
                            className: "ed-btn",
                            children: "Купить MouthPad",
                          }),
                        ],
                      }),
                      (0, r.jsx)(m(), {
                        href: "/mailing-list",
                        className: "ed-secondary",
                        children: "или подпишитесь на рассылку",
                      }),
                    ],
                  }),
                (0, r.jsxs)("div", {
                  className: "ed-foot-grid",
                  children: [
                    (0, r.jsx)(O, { title: "Продукты", links: x.AL }),
                    (0, r.jsx)(O, { title: "Компания", links: o }),
                    (0, r.jsx)(O, { title: "Поддержка", links: i }),
                    (0, r.jsxs)("div", {
                      className: "ed-foot-col",
                      children: [
                        (0, r.jsx)("h2", {
                          className: "ed-label-s",
                          children: "Мы в соцсетях",
                        }),
                        (0, r.jsx)("ul", {
                          className: "ed-foot-social",
                          children: x.lj.map((e) => {
                            let { href: t, icon: n, label: a } = e;
                            return (0, r.jsx)(
                              "li",
                              {
                                children: (0, r.jsx)("a", {
                                  href: t,
                                  "aria-label": "".concat(
                                    a,
                                    " (открывается в новой вкладке)",
                                  ),
                                  target: "_blank",
                                  rel: "noreferrer noopener",
                                  children: (0, r.jsx)("img", {
                                    src: "/assets/svg/".concat(n, ".svg"),
                                    alt: "",
                                    height: 22,
                                    width: 22,
                                  }),
                                }),
                              },
                              a,
                            );
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, r.jsxs)("div", {
                  className: "ed-foot-legal",
                  children: [
                    (0, r.jsxs)("span", {
                      children: [
                        "\xa9 ",
                        new Date().getFullYear(),
                        " MouthPad, Сан-Франциско",
                      ],
                    }),
                    (0, r.jsx)("span", {
                      className: "ed-foot-legal-links",
                      children: x.fU.map((e) => {
                        let { href: t, label: n } = e;
                        return (0, r.jsx)(
                          m(),
                          { href: t, className: "ed-foot-link", children: n },
                          t,
                        );
                      }),
                    }),
                  ],
                }),
                (0, r.jsxs)("p", {
                  className: "ed-foot-fineprint",
                  children: [
                    "Изображения приведены для иллюстрации и могут не полностью соответствовать реальному продукту. ",
                    k,
                  ],
                }),
              ],
            }),
          });
        },
        T = (e) => {
          let { toggleSideNav: t } = e,
            n = (0, y.useRouter)(),
            { count: o } = (0, p._$)(),
            [i, s] = (0, a.useState)(!1),
            l = (0, a.useRef)(null),
            c = n.pathname.startsWith("/vox");
          ((0, a.useEffect)(() => {
            let e = () => s(window.scrollY > 8);
            return (
              e(),
              window.addEventListener("scroll", e, { passive: !0 }),
              () => window.removeEventListener("scroll", e)
            );
          }, []),
            (0, a.useEffect)(() => {
              var e;
              let t = l.current;
              if (!t) return;
              let n = () => {
                t.querySelectorAll(".nav-link").forEach((e) => {
                  let t = e.getBoundingClientRect().width;
                  if (!t) return;
                  let n = Math.max(0.15, t / 185);
                  e.style.setProperty(
                    "--nav-underline-dur",
                    "".concat(n.toFixed(3), "s"),
                  );
                });
              };
              return (
                n(),
                window.addEventListener("resize", n),
                null == (e = document.fonts) || e.ready.then(n).catch(() => {}),
                () => window.removeEventListener("resize", n)
              );
            }, []));
          let u = "Купить MouthPad",
            d = (e) => ("/vox" === e ? c : "/" === n.pathname);
          return (0, r.jsx)("header", {
            className: "ed-header".concat(i ? " ed-scrolled" : ""),
            children: (0, r.jsxs)("div", {
              className: "ed-header-inner",
              ref: l,
              children: [
                (0, r.jsx)(m(), {
                  href: "/",
                  className: "ed-brand",
                  "aria-label": "MouthPad — главная",
                  children: (0, r.jsx)("img", {
                    src: "/assets/Logo.png",
                    alt: "MouthPad",
                  }),
                }),
                (0, r.jsx)("nav", {
                  "aria-label": "Продукты",
                  className: "ed-tabs-nav",
                  children: (0, r.jsx)("ul", {
                    className: "ed-tabs",
                    children: x.AL.map((e) => {
                      let { href: t, label: n } = e;
                      return (0, r.jsx)(
                        "li",
                        {
                          children: (0, r.jsx)(m(), {
                            href: t,
                            className: "nav-link ed-tab ".concat(
                              d(t) ? "active" : "",
                            ),
                            "aria-current": d(t) ? "page" : void 0,
                            children: n,
                          }),
                        },
                        t,
                      );
                    }),
                  }),
                }),
                (0, r.jsx)("span", {
                  className: "ed-nav-divider",
                  "aria-hidden": "true",
                }),
                (0, r.jsx)("nav", {
                  "aria-label": "Страницы",
                  className: "ed-context-nav",
                  children: (0, r.jsx)("ul", {
                    className: "ed-context-list",
                    children: x.RG.map((e) => {
                      let { href: t, label: a, external: o } = e;
                      return (0, r.jsx)(
                        "li",
                        {
                          children: (0, r.jsx)(m(), {
                            href: t,
                            className: "nav-link ed-context-link ".concat(
                              n.pathname === t ? "active" : "",
                            ),
                            "aria-current": n.pathname === t ? "page" : void 0,
                            ...(o
                              ? { target: "_blank", rel: "noreferrer noopener" }
                              : {}),
                            children: a,
                          }),
                        },
                        a,
                      );
                    }),
                  }),
                }),
                (0, r.jsxs)("div", {
                  className: "ed-row1-actions",
                  children: [
                    (0, r.jsxs)(m(), {
                      href: "/#buy",
                      className: "ed-btn ed-btn--nav",
                      "aria-label": u,
                      children: [
                        (0, r.jsx)("span", {
                          className: "ed-btn-full",
                          "aria-hidden": "true",
                          children: u,
                        }),
                        (0, r.jsx)("span", {
                          className: "ed-btn-short",
                          "aria-hidden": "true",
                          children: "Купить",
                        }),
                      ],
                    }),
                    (0, r.jsxs)(m(), {
                      href: "/cart",
                      className: "cart-link",
                      "aria-label":
                        o > 0 ? "Корзина, товаров: ".concat(o) : "Корзина",
                      children: [
                        (0, r.jsxs)("svg", {
                          width: "21",
                          height: "21",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "1.6",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          "aria-hidden": "true",
                          children: [
                            (0, r.jsx)("circle", {
                              cx: "9",
                              cy: "20.5",
                              r: "1.1",
                            }),
                            (0, r.jsx)("circle", {
                              cx: "18.5",
                              cy: "20.5",
                              r: "1.1",
                            }),
                            (0, r.jsx)("path", {
                              d: "M2 3h2.2l2.4 12.1a1.4 1.4 0 0 0 1.4 1.1h8.7a1.4 1.4 0 0 0 1.4-1.1L21 7H6",
                            }),
                          ],
                        }),
                        o > 0 &&
                          (0, r.jsx)("span", {
                            className: "cart-badge",
                            children: o,
                          }),
                      ],
                    }),
                    (0, r.jsxs)("button", {
                      "aria-label": "Открыть меню",
                      "aria-haspopup": "dialog",
                      onClick: t,
                      className: "ed-menu-toggle navfull:hidden",
                      children: [
                        (0, r.jsx)("span", { "aria-hidden": "true" }),
                        (0, r.jsx)("span", { "aria-hidden": "true" }),
                        (0, r.jsx)("span", { "aria-hidden": "true" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          });
        };
      var S = n(6894),
        P = n.n(S);
      let E = (e) => {
        let { closeSideNav: t, sideNavActive: n } = e,
          o = (0, y.useRouter)(),
          { count: i } = (0, p._$)();
        return (
          (0, a.useEffect)(() => {
            if (!n) return;
            let e = (e) => {
              "Escape" === e.key && t();
            };
            return (
              document.addEventListener("keydown", e),
              (document.body.style.overflow = "hidden"),
              () => {
                (document.removeEventListener("keydown", e),
                  (document.body.style.overflow = ""));
              }
            );
          }, [n, t]),
          (0, r.jsx)(P(), {
            active: n,
            focusTrapOptions: { allowOutsideClick: !0, escapeDeactivates: !1 },
            children: (0, r.jsxs)("aside", {
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "Меню",
              "aria-hidden": !n,
              className: "ed-sheet".concat(n ? " is-open" : ""),
              children: [
                (0, r.jsxs)("div", {
                  className: "ed-sheet-top",
                  children: [
                    (0, r.jsx)("img", {
                      src: "/assets/Logo.png",
                      alt: "MouthPad",
                      className: "ed-sheet-brand",
                    }),
                    (0, r.jsxs)("button", {
                      onClick: t,
                      "aria-label": "Закрыть меню",
                      className: "ed-sheet-close",
                      children: [
                        (0, r.jsx)("span", { "aria-hidden": "true" }),
                        (0, r.jsx)("span", { "aria-hidden": "true" }),
                      ],
                    }),
                  ],
                }),
                (0, r.jsx)("nav", {
                  "aria-label": "Навигация по сайту",
                  children: (0, r.jsxs)("ul", {
                    className: "ed-sheet-list",
                    children: [
                      x.F0.map((e) => {
                        let { href: a, label: i } = e;
                        return (0, r.jsx)(
                          "li",
                          {
                            children: (0, r.jsx)(m(), {
                              className: "ed-sheet-link".concat(
                                o.pathname === a ? " active" : "",
                              ),
                              href: a,
                              onClick: t,
                              "aria-current":
                                o.pathname === a ? "page" : void 0,
                              tabIndex: n ? 0 : -1,
                              children: i,
                            }),
                          },
                          i,
                        );
                      }),
                      (0, r.jsx)("li", {
                        children: (0, r.jsxs)(m(), {
                          className: "ed-sheet-link".concat(
                            "/cart" === o.pathname ? " active" : "",
                          ),
                          href: "/cart",
                          onClick: t,
                          "aria-current":
                            "/cart" === o.pathname ? "page" : void 0,
                          tabIndex: n ? 0 : -1,
                          children: [
                            "Корзина",
                            i > 0 ? " (".concat(i, ")") : "",
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
          })
        );
      };
      function N() {
        let e = (0, h._)([
          "\n  position: fixed;\n  z-index: 10;\n  top: 0;\n  left: 0;\n  width: 100%;\n",
        ]);
        return (
          (N = function () {
            return e;
          }),
          e
        );
      }
      function C() {
        let e = (0, h._)([
          "\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  min-height: 100vh;\n\n  &:focus {\n    outline: none;\n  }\n",
        ]);
        return (
          (C = function () {
            return e;
          }),
          e
        );
      }
      let _ = v.A.div(N()),
        A = v.A.main(C()),
        R = (e) => {
          let { children: t } = e,
            [n, o] = (0, a.useState)(!1);
          return (0, r.jsxs)("div", {
            className: "relative",
            children: [
              (0, r.jsx)("a", {
                href: "#content",
                className: "skipNavigationLink absolute",
                children: "Перейти к основному содержимому",
              }),
              (0, r.jsx)(_, {
                children: (0, r.jsx)(T, { toggleSideNav: () => o((e) => !e) }),
              }),
              (0, r.jsx)(A, { id: "content", tabIndex: -1, children: t }),
              (0, r.jsx)(j, {}),
              (0, r.jsx)(E, { closeSideNav: () => o(!1), sideNavActive: n }),
            ],
          });
        };
      (n(828), n(1254));
      let F = (0, d.A)({ key: "next" }),
        D = (e) => {
          var t;
          let { Component: n, pageProps: a } = e,
            o =
              null != (t = n.getLayout)
                ? t
                : (e) => (0, r.jsx)(R, { children: e });
          return (0, r.jsx)(f.C, {
            value: F,
            children: (0, r.jsxs)(p.ez, {
              children: [
                (0, r.jsxs)(i(), {
                  children: [
                    (0, r.jsx)("meta", {
                      name: "viewport",
                      content: "width=device-width, initial-scale=1",
                    }),
                    (0, r.jsx)("meta", {
                      name: "theme-color",
                      content: "#ffffff",
                    }),
                  ],
                }),
                (0, r.jsx)("div", {
                  className: ""
                    .concat(l().className, " ")
                    .concat(l().variable, " ")
                    .concat(u().variable),
                  children: o((0, r.jsx)(n, { ...a })),
                }),
              ],
            }),
          });
        };
    },
    8230: (e, t, n) => {
      e.exports = n(4009);
    },
    8455: (e, t, n) => {
      "use strict";
      n.d(t, { s: () => i });
      var r,
        a = n(4232),
        o =
          !!(r || (r = n.t(a, 2))).useInsertionEffect &&
          (r || (r = n.t(a, 2))).useInsertionEffect,
        i =
          o ||
          function (e) {
            return e();
          };
      o || a.useLayoutEffect;
    },
    8888: (e, t, n) => {
      "use strict";
      function r(e, t) {
        return (
          t || (t = e.slice(0)),
          Object.freeze(
            Object.defineProperties(e, { raw: { value: Object.freeze(t) } }),
          )
        );
      }
      n.d(t, { _: () => r });
    },
    9099: (e, t, n) => {
      e.exports = n(6296);
    },
    9130: (e, t, n) => {
      "use strict";
      (n.r(t),
        n.d(t, {
          focusable: () => N,
          getTabIndex: () => p,
          isFocusable: () => A,
          isTabbable: () => C,
          tabbable: () => E,
        }));
      var r = [
          "input:not([inert]):not([inert] *)",
          "select:not([inert]):not([inert] *)",
          "textarea:not([inert]):not([inert] *)",
          "a[href]:not([inert]):not([inert] *)",
          "button:not([inert]):not([inert] *)",
          "[tabindex]:not(slot):not([inert]):not([inert] *)",
          "audio[controls]:not([inert]):not([inert] *)",
          "video[controls]:not([inert]):not([inert] *)",
          '[contenteditable]:not([contenteditable="false"]):not([inert]):not([inert] *)',
          "details>summary:first-of-type:not([inert]):not([inert] *)",
          "details:not([inert]):not([inert] *)",
        ],
        a = r.join(","),
        o = "undefined" == typeof Element,
        i = o
          ? function () {}
          : Element.prototype.matches ||
            Element.prototype.msMatchesSelector ||
            Element.prototype.webkitMatchesSelector,
        s =
          !o && Element.prototype.getRootNode
            ? function (e) {
                var t;
                return null == e || null == (t = e.getRootNode)
                  ? void 0
                  : t.call(e);
              }
            : function (e) {
                return null == e ? void 0 : e.ownerDocument;
              },
        l = function (e, t) {
          void 0 === t && (t = !0);
          var n,
            r =
              null == e || null == (n = e.getAttribute)
                ? void 0
                : n.call(e, "inert");
          return (
            "" === r ||
            "true" === r ||
            (t &&
              e &&
              ("function" == typeof e.closest
                ? e.closest("[inert]")
                : l(e.parentNode)))
          );
        },
        c = function (e) {
          var t,
            n =
              null == e || null == (t = e.getAttribute)
                ? void 0
                : t.call(e, "contenteditable");
          return "" === n || "true" === n;
        },
        u = function (e, t, n) {
          if (l(e)) return [];
          var r = Array.prototype.slice.apply(e.querySelectorAll(a));
          return (t && i.call(e, a) && r.unshift(e), (r = r.filter(n)));
        },
        d = function (e, t, n) {
          for (var r = [], o = Array.from(e); o.length;) {
            var s = o.shift();
            if (!l(s, !1))
              if ("SLOT" === s.tagName) {
                var c = s.assignedElements(),
                  u = d(c.length ? c : s.children, !0, n);
                n.flatten
                  ? r.push.apply(r, u)
                  : r.push({ scopeParent: s, candidates: u });
              } else {
                i.call(s, a) &&
                  n.filter(s) &&
                  (t || !e.includes(s)) &&
                  r.push(s);
                var f =
                    s.shadowRoot ||
                    ("function" == typeof n.getShadowRoot &&
                      n.getShadowRoot(s)),
                  p =
                    !l(f, !1) && (!n.shadowRootFilter || n.shadowRootFilter(s));
                if (f && p) {
                  var h = d(!0 === f ? s.children : f.children, !0, n);
                  n.flatten
                    ? r.push.apply(r, h)
                    : r.push({ scopeParent: s, candidates: h });
                } else o.unshift.apply(o, s.children);
              }
          }
          return r;
        },
        f = function (e) {
          return !isNaN(parseInt(e.getAttribute("tabindex"), 10));
        },
        p = function (e) {
          if (!e) throw Error("No node provided");
          return e.tabIndex < 0 &&
            (/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName) || c(e)) &&
            !f(e)
            ? 0
            : e.tabIndex;
        },
        h = function (e, t) {
          var n = p(e);
          return n < 0 && t && !f(e) ? 0 : n;
        },
        v = function (e, t) {
          return e.tabIndex === t.tabIndex
            ? e.documentOrder - t.documentOrder
            : e.tabIndex - t.tabIndex;
        },
        b = function (e) {
          return "INPUT" === e.tagName;
        },
        m = function (e, t) {
          for (var n = 0; n < e.length; n++)
            if (e[n].checked && e[n].form === t) return e[n];
        },
        y = function (e) {
          if (!e.name) return !0;
          var t,
            n = e.form || s(e),
            r = function (e) {
              return n.querySelectorAll(
                'input[type="radio"][name="' + e + '"]',
              );
            };
          if (
            "undefined" != typeof window &&
            void 0 !== window.CSS &&
            "function" == typeof window.CSS.escape
          )
            t = r(window.CSS.escape(e.name));
          else
            try {
              t = r(e.name);
            } catch (e) {
              return (
                console.error(
                  "Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s",
                  e.message,
                ),
                !1
              );
            }
          var a = m(t, e.form);
          return !a || a === e;
        },
        g = function (e) {
          return b(e) && "radio" === e.type && !y(e);
        },
        k = function (e) {
          var t,
            n,
            r,
            a,
            o,
            i,
            l,
            c = e && s(e),
            u = null == (t = c) ? void 0 : t.host,
            d = !1;
          if (c && c !== e)
            for (
              d = !!(
                (null != (n = u) &&
                  null != (r = n.ownerDocument) &&
                  r.contains(u)) ||
                (null != e && null != (a = e.ownerDocument) && a.contains(e))
              );
              !d && u;
            )
              d = !!(
                null != (i = u = null == (o = c = s(u)) ? void 0 : o.host) &&
                null != (l = i.ownerDocument) &&
                l.contains(u)
              );
          return d;
        },
        x = function (e) {
          var t = e.getBoundingClientRect(),
            n = t.width,
            r = t.height;
          return 0 === n && 0 === r;
        },
        w = function (e, t) {
          var n = t.displayCheck,
            r = t.getShadowRoot;
          if ("full-native" === n && "checkVisibility" in e)
            return !e.checkVisibility({
              checkOpacity: !1,
              opacityProperty: !1,
              contentVisibilityAuto: !0,
              visibilityProperty: !0,
              checkVisibilityCSS: !0,
            });
          if ("hidden" === getComputedStyle(e).visibility) return !0;
          var a = i.call(e, "details>summary:first-of-type")
            ? e.parentElement
            : e;
          if (i.call(a, "details:not([open]) *")) return !0;
          if (n && "full" !== n && "full-native" !== n && "legacy-full" !== n) {
            if ("non-zero-area" === n) return x(e);
          } else {
            if ("function" == typeof r) {
              for (var o = e; e;) {
                var l = e.parentElement,
                  c = s(e);
                if (l && !l.shadowRoot && !0 === r(l)) return x(e);
                e = e.assignedSlot
                  ? e.assignedSlot
                  : l || c === e.ownerDocument
                    ? l
                    : c.host;
              }
              e = o;
            }
            if (k(e)) return !e.getClientRects().length;
            if ("legacy-full" !== n) return !0;
          }
          return !1;
        },
        O = function (e) {
          if (/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName))
            for (var t = e.parentElement; t;) {
              if ("FIELDSET" === t.tagName && t.disabled) {
                for (var n = 0; n < t.children.length; n++) {
                  var r = t.children.item(n);
                  if ("LEGEND" === r.tagName)
                    return (
                      !!i.call(t, "fieldset[disabled] *") || !r.contains(e)
                    );
                }
                return !0;
              }
              t = t.parentElement;
            }
          return !1;
        },
        j = function (e, t) {
          return !(
            t.disabled ||
            (b(t) && "hidden" === t.type) ||
            w(t, e) ||
            ("DETAILS" === t.tagName &&
              Array.prototype.slice.apply(t.children).some(function (e) {
                return "SUMMARY" === e.tagName;
              })) ||
            O(t)
          );
        },
        T = function (e, t) {
          return !(g(t) || 0 > p(t)) && !!j(e, t);
        },
        S = function (e) {
          var t = parseInt(e.getAttribute("tabindex"), 10);
          return !!isNaN(t) || !!(t >= 0);
        },
        P = function (e) {
          var t = [],
            n = [];
          return (
            e.forEach(function (e, r) {
              var a = !!e.scopeParent,
                o = a ? e.scopeParent : e,
                i = h(o, a),
                s = a ? P(e.candidates) : o;
              0 === i
                ? a
                  ? t.push.apply(t, s)
                  : t.push(o)
                : n.push({
                    documentOrder: r,
                    tabIndex: i,
                    item: e,
                    isScope: a,
                    content: s,
                  });
            }),
            n
              .sort(v)
              .reduce(function (e, t) {
                return (
                  t.isScope ? e.push.apply(e, t.content) : e.push(t.content),
                  e
                );
              }, [])
              .concat(t)
          );
        },
        E = function (e, t) {
          return P(
            (t = t || {}).getShadowRoot
              ? d([e], t.includeContainer, {
                  filter: T.bind(null, t),
                  flatten: !1,
                  getShadowRoot: t.getShadowRoot,
                  shadowRootFilter: S,
                })
              : u(e, t.includeContainer, T.bind(null, t)),
          );
        },
        N = function (e, t) {
          return (t = t || {}).getShadowRoot
            ? d([e], t.includeContainer, {
                filter: j.bind(null, t),
                flatten: !0,
                getShadowRoot: t.getShadowRoot,
              })
            : u(e, t.includeContainer, j.bind(null, t));
        },
        C = function (e, t) {
          if (((t = t || {}), !e)) throw Error("No node provided");
          return !1 !== i.call(e, a) && T(t, e);
        },
        _ = r.concat("iframe:not([inert]):not([inert] *)").join(","),
        A = function (e, t) {
          if (((t = t || {}), !e)) throw Error("No node provided");
          return !1 !== i.call(e, _) && j(t, e);
        };
    },
    9203: (e, t, n) => {
      "use strict";
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        Object.defineProperty(t, "useMergedRef", {
          enumerable: !0,
          get: function () {
            return a;
          },
        }));
      let r = n(4232);
      function a(e, t) {
        let n = (0, r.useRef)(null),
          a = (0, r.useRef)(null);
        return (0, r.useCallback)(
          (r) => {
            if (null === r) {
              let e = n.current;
              e && ((n.current = null), e());
              let t = a.current;
              t && ((a.current = null), t());
            } else (e && (n.current = o(e, r)), t && (a.current = o(t, r)));
          },
          [e, t],
        );
      }
      function o(e, t) {
        if ("function" != typeof e)
          return (
            (e.current = t),
            () => {
              e.current = null;
            }
          );
        {
          let n = e(t);
          return "function" == typeof n ? n : () => e(null);
        }
      }
      ("function" == typeof t.default ||
        ("object" == typeof t.default && null !== t.default)) &&
        void 0 === t.default.__esModule &&
        (Object.defineProperty(t.default, "__esModule", { value: !0 }),
        Object.assign(t.default, t),
        (e.exports = t.default));
    },
    9706: (e, t, n) => {
      "use strict";
      var r = n(3717);
      function a() {}
      function o() {}
      ((o.resetWarningCache = a),
        (e.exports = function () {
          function e(e, t, n, a, o, i) {
            if (i !== r) {
              var s = Error(
                "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types",
              );
              throw ((s.name = "Invariant Violation"), s);
            }
          }
          function t() {
            return e;
          }
          e.isRequired = e;
          var n = {
            array: e,
            bigint: e,
            bool: e,
            func: e,
            number: e,
            object: e,
            string: e,
            symbol: e,
            any: e,
            arrayOf: t,
            element: e,
            elementType: e,
            instanceOf: t,
            node: e,
            objectOf: t,
            oneOf: t,
            oneOfType: t,
            shape: t,
            exact: t,
            checkPropTypes: o,
            resetWarningCache: a,
          };
          return ((n.PropTypes = n), n);
        }));
    },
  },
  (e) => {
    var t = (t) => e((e.s = t));
    (e.O(0, [593, 792], () => (t(92), t(6296))), (_N_E = e.O()));
  },
]);
