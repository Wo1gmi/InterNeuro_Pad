(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [442],
  {
    1731: (e, t, a) => {
      "use strict";
      a.d(t, { i: () => i });
      var c = a(8888),
        r = a(7876);
      function n() {
        let e = (0, c._)([
          "\n  display: flex;\n  flex-direction: column;\n  max-width: ",
          ";\n  width: 100%;\n  padding-top: 74px;\n  min-height: 100%;\n  flex-grow: 1;\n\n  @media screen and (min-width: 768px) {\n    padding-top: 84px;\n  }\n",
        ]);
        return (
          (n = function () {
            return e;
          }),
          e
        );
      }
      let s = a(24).A.div(n(), (e) => {
          let { maxWidth: t } = e;
          return null != t ? t : "none";
        }),
        i = (e) => {
          let { maxWidth: t, children: a } = e;
          return (0, r.jsx)(s, { maxWidth: t, children: a });
        };
    },
    3918: (e, t, a) => {
      "use strict";
      a.d(t, {
        RM: () => o,
        ec: () => m,
        mh: () => d,
        tJ: () => i,
        yB: () => l,
      });
      let c = {
          mouthpad: {
            item_id: "mouthpad",
            item_name: "MouthPad^",
            item_category: "MouthPad",
          },
          "mouthpad-bundle": {
            item_id: "mouthpad-bundle",
            item_name: "MouthPad^ 2-Pack",
            item_category: "MouthPad",
          },
        },
        r = {
          "mouthpad-existing": {
            item_id: "mouthpad-existing",
            item_name: "MouthPad^ (existing user)",
            item_category: "MouthPad",
          },
        };
      function n(e, t) {
        return (
          "function" == typeof window.gtag &&
          (window.gtag("event", e, null != t ? t : {}), !0)
        );
      }
      let s = (e) =>
        e
          .map((e) => {
            var t;
            return null != (t = c[e]) ? t : r[e];
          })
          .filter((e) => !!e);
      function i(e) {
        n("view_item", { items: [c[e]] });
      }
      function o(e) {
        n("add_to_cart", { items: [c[e]] });
      }
      function d(e, t) {
        let a = !1,
          c = () => {
            a || ((a = !0), window.clearTimeout(r), t());
          },
          r = window.setTimeout(c, 2e3);
        (n("begin_checkout", {
          items: s(e),
          event_callback: c,
          event_timeout: 2e3,
        }) &&
          !0 === window.googleAnalyticsReady) ||
          c();
      }
      function l(e, t) {
        n("purchase", { transaction_id: e, items: s(t) });
      }
      function m(e) {
        n("generate_lead", {
          method: "mailing_list",
          lead_interests: e.join(","),
        });
      }
    },
    6150: (e, t, a) => {
      "use strict";
      (a.r(t), a.d(t, { default: () => b }));
      var c = a(7876),
        r = a(5961),
        n = a.n(r),
        s = a(4232),
        i = a(7328),
        o = a.n(i),
        d = a(8230),
        l = a.n(d),
        m = a(1731),
        f = a(188),
        u = a(7084),
        h = a(3918);
      let p = (e) =>
          e > 0
            ? "₽".concat(e.toLocaleString("ru-RU"))
            : "Цена при оформлении заказа",
        x = (e) => e.charAt(0).toLowerCase() + e.slice(1),
        b = () => {
          let { items: e, subtotal: t, removeItem: a } = (0, f._$)(),
            [r, i] = (0, s.useState)(!1);
          (0, s.useEffect)(() => i(!0), []);
          let d = r && 0 === e.length,
            b = e.find((e) => "mouthpad" === e.sku),
            j = e.find((e) => "mouthpad-bundle" === e.sku),
            g = e.find((e) => "vox" === e.sku),
            v = u.uK && !!g;
          return (0, c.jsxs)(m.i, {
            maxWidth: "none",
            children: [
              (0, c.jsxs)(o(), {
                children: [
                  (0, c.jsx)("title", {
                    className: "jsx-6e40ec5f9ad7bc3f",
                    children: "Cart: MouthPad",
                  }),
                  (0, c.jsx)("meta", {
                    name: "robots",
                    content: "noindex",
                    className: "jsx-6e40ec5f9ad7bc3f",
                  }),
                ],
              }),
              (0, c.jsx)("div", {
                className: "jsx-6e40ec5f9ad7bc3f cart-page ed-wrap text-left",
                children: (0, c.jsxs)("div", {
                  className: "jsx-6e40ec5f9ad7bc3f cart-wrap",
                  children: [
                    (0, c.jsx)("div", {
                      className: "jsx-6e40ec5f9ad7bc3f ed-chapter",
                      children: (0, c.jsx)("span", {
                        className: "jsx-6e40ec5f9ad7bc3f ed-label",
                        children: "Cart",
                      }),
                    }),
                    (0, c.jsx)("h1", {
                      className: "jsx-6e40ec5f9ad7bc3f cart-title",
                      children: "Ваша корзина.",
                    }),
                    !r &&
                      (0, c.jsx)("p", {
                        className: "jsx-6e40ec5f9ad7bc3f cart-muted",
                        children: "Загружаем корзину…",
                      }),
                    d &&
                      (0, c.jsxs)("div", {
                        className: "jsx-6e40ec5f9ad7bc3f cart-empty",
                        children: [
                          (0, c.jsx)("p", {
                            className: "jsx-6e40ec5f9ad7bc3f cart-muted",
                            children: "Ваша корзина пуста.",
                          }),
                          (0, c.jsxs)("div", {
                            className: "jsx-6e40ec5f9ad7bc3f cart-empty-links",
                            children: [
                              (0, c.jsx)(l(), {
                                href: "/#buy",
                                className: "ed-btn",
                                children: "Купить MouthPad",
                              }),
                            ],
                          }),
                        ],
                      }),
                    r &&
                      e.length > 0 &&
                      (0, c.jsxs)(c.Fragment, {
                        children: [
                          (0, c.jsx)("ul", {
                            className: "jsx-6e40ec5f9ad7bc3f cart-lines",
                            children: e.map((e) => {
                              let t =
                                  "mouthpad" === e.sku ||
                                  "mouthpad-bundle" === e.sku
                                    ? [
                                        "Вам понадобится стоматологический скан у своего стоматолога или местного провайдера — обычно это стоит 5\xa0000–10\xa0000\xa0₽.",
                                        "Мы вышлем инструкции по сканированию после оформления заказа.",
                                        e.shipWindow
                                          ? "Ships ".concat(
                                              x(e.shipWindow),
                                              ".",
                                            )
                                          : null,
                                      ]
                                        .filter(Boolean)
                                        .join(" ")
                                    : [
                                        e.shipWindow
                                          ? "Ships ".concat(
                                              x(e.shipWindow),
                                              ".",
                                            )
                                          : null,
                                        e.refundTerms
                                          ? "".concat(e.refundTerms, ".")
                                          : null,
                                      ]
                                        .filter(Boolean)
                                        .join(" "),
                                r =
                                  "vox" === e.sku
                                    ? "Не более одного в заказе. Бета-партия небольшая."
                                    : "mouthpad-bundle" === e.sku
                                      ? "Не более одного комплекта в заказе. Оба MouthPad подгоняются под одного человека."
                                      : "Не более одного устройства в заказе. Каждый MouthPad подгоняется под одного человека.";
                              return (0, c.jsxs)(
                                "li",
                                {
                                  className: "jsx-6e40ec5f9ad7bc3f cart-line",
                                  children: [
                                    (0, c.jsxs)("div", {
                                      className:
                                        "jsx-6e40ec5f9ad7bc3f cart-line-main",
                                      children: [
                                        (0, c.jsx)("p", {
                                          className:
                                            "jsx-6e40ec5f9ad7bc3f cart-line-name",
                                          children: e.name,
                                        }),
                                        (0, c.jsx)("p", {
                                          className:
                                            "jsx-6e40ec5f9ad7bc3f cart-line-terms",
                                          children: t,
                                        }),
                                        (0, c.jsx)("p", {
                                          className:
                                            "jsx-6e40ec5f9ad7bc3f cart-line-terms",
                                          children: r,
                                        }),
                                      ],
                                    }),
                                    (0, c.jsxs)("div", {
                                      className:
                                        "jsx-6e40ec5f9ad7bc3f cart-line-side",
                                      children: [
                                        (0, c.jsx)("span", {
                                          className:
                                            "jsx-6e40ec5f9ad7bc3f cart-line-amount",
                                          children: p(e.amount * e.qty),
                                        }),
                                        (0, c.jsx)("button", {
                                          type: "button",
                                          onClick: () => a(e.sku),
                                          className:
                                            "jsx-6e40ec5f9ad7bc3f cart-remove",
                                          children: "Remove",
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                e.sku,
                              );
                            }),
                          }),
                          (0, c.jsxs)("div", {
                            className: "jsx-6e40ec5f9ad7bc3f cart-summary",
                            children: [
                              (0, c.jsx)("span", {
                                className: "jsx-6e40ec5f9ad7bc3f ed-label",
                                children: "Subtotal",
                              }),
                              (0, c.jsx)("span", {
                                className: "jsx-6e40ec5f9ad7bc3f cart-subtotal",
                                children: p(t),
                              }),
                            ],
                          }),
                          v &&
                            (0, c.jsxs)("p", {
                              id: "cart-vox-batch-2",
                              role: "status",
                              className:
                                "jsx-6e40ec5f9ad7bc3f cart-vox-batch-2",
                              children: [
                                (0, c.jsx)("strong", {
                                  className: "jsx-6e40ec5f9ad7bc3f",
                                  children: "Бета-партия 1 VOX распродана!",
                                }),
                                " VOX в вашей корзине теперь — резервирование партии 2, отправка ориентировочно в 2027 году. Если мы добавим устройства в партию 2026 года, брони партии 2 будут переведены в неё в первую очередь. Ваш платёж в размере 20\xa0000\xa0₽ полностью возвращается в любой момент до отправки устройства.",
                              ],
                            }),
                          (0, c.jsx)("button", {
                            type: "button",
                            "aria-describedby": v ? "cart-vox-batch-2" : void 0,
                            onClick: () => {
                              let t = (() => {
                                let e = new URLSearchParams();
                                return (
                                  b && e.set("mouthpad", String(b.qty)),
                                  j && e.set("bundle", "1"),
                                  g && e.set("vox", "1"),
                                  "".concat(u.PV, "?").concat(e.toString())
                                );
                              })();
                              (0, h.mh)(
                                e.map((e) => e.sku),
                                () => {
                                  window.location.href = t;
                                },
                              );
                            },
                            className:
                              "jsx-6e40ec5f9ad7bc3f ed-btn ed-btn--noarrow cart-checkout",
                            children: "Checkout",
                          }),
                          (0, c.jsxs)("p", {
                            className:
                              "jsx-6e40ec5f9ad7bc3f cart-muted cart-checkout-note",
                            children: [
                              "Вы подтвердите доставку, оплату",
                              b || j ? " и способ использования" : "",
                              " на защищённой странице Stripe. Налоги и доставка рассчитываются при оформлении заказа.",
                            ],
                          }),
                          (0, c.jsxs)("p", {
                            className:
                              "jsx-6e40ec5f9ad7bc3f cart-muted cart-give-note",
                            children: [
                              "Хотите оплатить MouthPad для того, кто не может себе его позволить?",
                              " ",
                              (0, c.jsx)("a", {
                                href: "mailto:contact@mouthpad.example",
                                className: "jsx-6e40ec5f9ad7bc3f ed-link",
                                children: "Свяжитесь с нами",
                              }),
                              ".",
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
              }),
              (0, c.jsx)(n(), {
                id: "6e40ec5f9ad7bc3f",
                children:
                  ".cart-page.jsx-6e40ec5f9ad7bc3f{width:100%;text-align:left;padding-block:clamp(2rem,6vw,4rem)clamp(4rem,10vw,7rem)}.cart-wrap.jsx-6e40ec5f9ad7bc3f{max-width:900px}.cart-title.jsx-6e40ec5f9ad7bc3f{margin-top:clamp(1.75rem,4vw,3rem);font-size:var(--t-section-size);font-weight:600;line-height:var(--t-section-leading);letter-spacing:var(--t-section-track)}.cart-muted.jsx-6e40ec5f9ad7bc3f{color:var(--ink-58);font-size:var(--t-body-size);letter-spacing:var(--t-body-track)}.cart-empty.jsx-6e40ec5f9ad7bc3f{margin-top:clamp(2rem,5vw,3rem);border-top:1px solid var(--hair);padding-top:clamp(2rem,5vw,3rem)}.cart-vox-batch-2.jsx-6e40ec5f9ad7bc3f{margin-top:1.25rem;max-width:58ch;color:var(--ink-72);font-size:var(--t-body-size);letter-spacing:var(--t-body-track)}.cart-empty-links.jsx-6e40ec5f9ad7bc3f{margin-top:1.5rem;display:flex;flex-wrap:wrap;gap:1rem}.cart-lines.jsx-6e40ec5f9ad7bc3f{list-style:none;margin-top:clamp(2rem,5vw,3rem);padding:0}.cart-line.jsx-6e40ec5f9ad7bc3f{display:flex;justify-content:space-between;align-items:flex-start;gap:1.5rem;border-top:1px solid var(--hair);padding-block:clamp(1.5rem,3vw,2rem)}.cart-line.jsx-6e40ec5f9ad7bc3f:last-child{border-bottom:1px solid var(--hair)}.cart-line-name.jsx-6e40ec5f9ad7bc3f{font-size:var(--t-key-size);font-weight:600;letter-spacing:var(--t-key-track)}.cart-line-terms.jsx-6e40ec5f9ad7bc3f{margin-top:.65rem;max-width:46ch;color:var(--ink-72);font-size:var(--t-body-size);letter-spacing:var(--t-body-track);line-height:1.5}.cart-line-terms.jsx-6e40ec5f9ad7bc3f+.cart-line-terms.jsx-6e40ec5f9ad7bc3f{margin-top:.9rem}.cart-qty.jsx-6e40ec5f9ad7bc3f{margin-top:1rem;display:flex;align-items:center;gap:.9rem}.cart-qty-btn.jsx-6e40ec5f9ad7bc3f{width:32px;height:32px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--hair);background:transparent;color:var(--ink);font-size:var(--t-body-size);line-height:1;cursor:pointer;transition:border-color.2s var(--ease),color.2s var(--ease)}.cart-qty-btn.jsx-6e40ec5f9ad7bc3f:hover:not(:disabled){border-color:var(--ink)}.cart-qty-btn.jsx-6e40ec5f9ad7bc3f:disabled{opacity:.3;cursor:not-allowed}.cart-qty-val.jsx-6e40ec5f9ad7bc3f{min-width:1.5ch;text-align:center;font-size:var(--t-body-size);font-variant-numeric:tabular-nums}.cart-line-side.jsx-6e40ec5f9ad7bc3f{display:flex;flex-direction:column;align-items:flex-end;gap:.75rem;flex-shrink:0}.cart-line-amount.jsx-6e40ec5f9ad7bc3f{font-size:1.0625rem;font-weight:500;font-variant-numeric:tabular-nums;letter-spacing:-.015em}.cart-remove.jsx-6e40ec5f9ad7bc3f{background:transparent;border:0;padding:0;cursor:pointer;font-size:var(--caps-size);font-weight:500;text-transform:uppercase;letter-spacing:var(--caps-track);color:var(--ink-58);transition:color.2s var(--ease)}.cart-remove.jsx-6e40ec5f9ad7bc3f:hover{color:var(--ink)}.cart-summary.jsx-6e40ec5f9ad7bc3f{margin-top:clamp(2rem,4vw,2.5rem);display:flex;justify-content:space-between;align-items:baseline}.cart-subtotal.jsx-6e40ec5f9ad7bc3f{font-size:clamp(1.875rem,3vw,2.5rem);font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:-.03em}.cart-checkout.jsx-6e40ec5f9ad7bc3f{margin-top:clamp(1.75rem,3.5vw,2.5rem)}.cart-checkout-note.jsx-6e40ec5f9ad7bc3f{margin-top:1rem;font-size:.8125rem;color:var(--ink-58);max-width:52ch}.cart-give-note.jsx-6e40ec5f9ad7bc3f{margin-top:.75rem;font-size:.8125rem;color:var(--ink-58);max-width:52ch}",
              }),
            ],
          });
        };
    },
    6412: (e, t, a) => {
      (window.__NEXT_P = window.__NEXT_P || []).push([
        "/cart",
        function () {
          return a(6150);
        },
      ]);
    },
  },
  (e) => {
    (e.O(0, [961, 636, 593, 792], () => e((e.s = 6412))), (_N_E = e.O()));
  },
]);
