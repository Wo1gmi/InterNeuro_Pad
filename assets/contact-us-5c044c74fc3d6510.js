(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [649],
  {
    854: (e, t, a) => {
      (window.__NEXT_P = window.__NEXT_P || []).push([
        "/contact-us",
        function () {
          return a(2041);
        },
      ]);
    },
    1731: (e, t, a) => {
      "use strict";
      a.d(t, { i: () => l });
      var s = a(8888),
        n = a(7876);
      function i() {
        let e = (0, s._)([
          "\n  display: flex;\n  flex-direction: column;\n  max-width: ",
          ";\n  width: 100%;\n  padding-top: 74px;\n  min-height: 100%;\n  flex-grow: 1;\n\n  @media screen and (min-width: 768px) {\n    padding-top: 84px;\n  }\n",
        ]);
        return (
          (i = function () {
            return e;
          }),
          e
        );
      }
      let o = a(24).A.div(i(), (e) => {
          let { maxWidth: t } = e;
          return null != t ? t : "none";
        }),
        l = (e) => {
          let { maxWidth: t, children: a } = e;
          return (0, n.jsx)(o, { maxWidth: t, children: a });
        };
    },
    2041: (e, t, a) => {
      "use strict";
      (a.r(t), a.d(t, { default: () => v }));
      var s = a(7876),
        n = a(5961),
        i = a.n(n),
        o = a(4232),
        l = a(7328),
        c = a.n(l),
        r = a(8230),
        d = a.n(r),
        m = a(4587),
        h = a.n(m),
        u = a(6894),
        x = a.n(u),
        f = a(6621);
      let p = (e) => {
        let { handleOnCloseContactModal: t, modalRef: a } = e,
          [n, i] = (0, o.useState)("notSent"),
          [l, c] = (0, o.useState)("");
        return (
          (0, o.useEffect)(() => {
            let e = (e) => {
              let { key: a } = e;
              "Escape" === a && t();
            };
            return (
              window.addEventListener("keydown", e),
              (window.document.body.style.overflow = "hidden"),
              () => {
                (window.removeEventListener("keydown", e),
                  (window.document.body.style.overflow = "unset"));
              }
            );
          }, []),
          (0, s.jsx)(x(), {
            focusTrapOptions: { initialFocus: "#mlf-email" },
            children: (0, s.jsxs)("div", {
              "aria-labelledby": "contact-us-dialog-title",
              "aria-modal": "true",
              role: "dialog",
              children: [
                (0, s.jsx)("div", { className: "contact-us__modal__filter" }),
                (0, s.jsxs)("div", {
                  ref: a,
                  className: "contact-us__modal",
                  children: [
                    (0, s.jsx)("button", {
                      type: "button",
                      className: "contact-us__modal__close",
                      "aria-label": "Close",
                      onClick: t,
                      children: (0, s.jsx)(h(), {
                        className: "contact-us__modal__close__img",
                        src: "/assets/svg/close.svg",
                        height: 24,
                        width: 24,
                        alt: "",
                      }),
                    }),
                    "notSent" === n
                      ? (0, s.jsxs)(s.Fragment, {
                          children: [
                            (0, s.jsx)("h2", {
                              id: "contact-us-dialog-title",
                              className: "contact-us__modal__title",
                              children: "Подпишитесь на новости о продукте.",
                            }),
                            (0, s.jsx)(f.A, {
                              handleOnSubmitValidForm: () => i("sent"),
                              handleOnSubmitErrorForm: (e) => {
                                (c(null != e ? e : ""), i("error"));
                              },
                            }),
                          ],
                        })
                      : (0, s.jsxs)("div", {
                          className: "contact-us__modal__result",
                          role: "status",
                          children: [
                            (0, s.jsx)("h2", {
                              id: "contact-us-dialog-title",
                              className: "contact-us__modal__title",
                              children:
                                "sent" === n
                                  ? "Thanks."
                                  : "Что-то пошло не так.",
                            }),
                            (0, s.jsx)("p", {
                              className: "contact-us__modal__result-body",
                              children:
                                "sent" === n
                                  ? "Вы в списке. Мы напишем, когда появятся важные новости."
                                  : l ||
                                    "Данные не сохранились. Попробуйте ещё раз.",
                            }),
                            "sent" === n
                              ? (0, s.jsx)("button", {
                                  type: "button",
                                  className: "ed-btn",
                                  onClick: t,
                                  children: "Перейти на сайт",
                                })
                              : (0, s.jsx)("button", {
                                  type: "button",
                                  className: "ed-btn",
                                  onClick: () => i("notSent"),
                                  children: "Попробовать снова",
                                }),
                          ],
                        }),
                  ],
                }),
              ],
            }),
          })
        );
      };
      var j = a(1731),
        g = a(3063),
        b = a(1091);
      let v = () => {
        let e = (0, o.useRef)(null),
          [t, a] = (0, o.useState)(!1);
        return (
          ((e, t) => {
            (0, o.useEffect)(() => {
              let a = (a) => {
                !e.current || e.current.contains(a.target) || t();
              };
              return (
                document.addEventListener("mousedown", a),
                document.addEventListener("touchstart", a),
                () => {
                  (document.removeEventListener("mousedown", a),
                    document.removeEventListener("touchstart", a));
                }
              );
            }, [e, t]);
          })(e, () => a(!1)),
          (0, s.jsxs)(j.i, {
            maxWidth: "none",
            children: [
              (0, s.jsxs)(c(), {
                children: [
                  (0, s.jsx)("title", {
                    className: "jsx-198a542032344af",
                    children: "Контакты MouthPad",
                  }),
                  (0, s.jsx)("meta", {
                    name: "description",
                    content:
                      "Свяжитесь с MouthPad: напишите нам о своей идее, предложении о партнёрстве или вопросе, найдите помощь в инструкции или подпишитесь на новости о продукте.",
                    className: "jsx-198a542032344af",
                  }),
                  (0, s.jsx)("link", {
                    rel: "canonical",
                    href: "https://www.mouthpad.example/contact-us",
                    className: "jsx-198a542032344af",
                  }),
                  (0, s.jsx)("meta", {
                    property: "og:type",
                    content: "website",
                    className: "jsx-198a542032344af",
                  }),
                  (0, s.jsx)("meta", {
                    property: "og:title",
                    content: "Контакты MouthPad",
                    className: "jsx-198a542032344af",
                  }),
                  (0, s.jsx)("meta", {
                    property: "og:description",
                    content:
                      "Свяжитесь с MouthPad: напишите нам о своей идее, предложении о партнёрстве или вопросе, найдите помощь в инструкции или подпишитесь на новости о продукте.",
                    className: "jsx-198a542032344af",
                  }),
                  (0, s.jsx)("meta", {
                    property: "og:url",
                    content: "https://www.mouthpad.example/contact-us",
                    className: "jsx-198a542032344af",
                  }),
                  (0, s.jsx)("meta", {
                    property: "og:image",
                    content: "https://www.mouthpad.example/og/home.jpg",
                    className: "jsx-198a542032344af",
                  }),
                  (0, s.jsx)("meta", {
                    name: "twitter:card",
                    content: "summary_large_image",
                    className: "jsx-198a542032344af",
                  }),
                  (0, s.jsx)("meta", {
                    property: "og:image:width",
                    content: "1200",
                    className: "jsx-198a542032344af",
                  }),
                  (0, s.jsx)("meta", {
                    property: "og:image:height",
                    content: "630",
                    className: "jsx-198a542032344af",
                  }),
                  (0, s.jsx)("meta", {
                    property: "og:image:type",
                    content: "image/jpeg",
                    className: "jsx-198a542032344af",
                  }),
                  (0, s.jsx)("meta", {
                    name: "twitter:image",
                    content: "https://www.mouthpad.example/og/home.jpg",
                    className: "jsx-198a542032344af",
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className: "jsx-198a542032344af contact-page ed-wrap",
                children: [
                  (0, s.jsx)("div", {
                    className: "jsx-198a542032344af ed-chapter",
                    children: (0, s.jsx)("span", {
                      className: "jsx-198a542032344af ed-label",
                      children: "Contact",
                    }),
                  }),
                  (0, s.jsx)("h1", {
                    className: "jsx-198a542032344af contact-title",
                    children: "Поговорите с нами.",
                  }),
                  (0, s.jsxs)("p", {
                    className: "jsx-198a542032344af contact-body",
                    children: [
                      "Мы стремимся использовать технологии, чтобы улучшать жизнь людей. Если у вас есть идея, предложение о партнёрстве или вопрос — расскажите нам. Если нужна помощь с ",
                      (0, s.jsx)(g.A, {}),
                      ", начните с инструкции.",
                    ],
                  }),
                  (0, s.jsxs)("p", {
                    className: "jsx-198a542032344af contact-give",
                    children: [
                      "Хотите оплатить ",
                      (0, s.jsx)(g.A, {}),
                      " для того, кто не может себе его позволить?",
                      " ",
                      (0, s.jsx)("a", {
                        href: "mailto:contact@mouthpad.example",
                        className: "jsx-198a542032344af ed-link",
                        children: "Свяжитесь с нами",
                      }),
                      ".",
                    ],
                  }),
                  (0, s.jsxs)("ul", {
                    className: "jsx-198a542032344af contact-paths",
                    children: [
                      (0, s.jsxs)("li", {
                        className: "jsx-198a542032344af contact-path",
                        children: [
                          (0, s.jsx)("span", {
                            className: "jsx-198a542032344af ed-label",
                            children: "Email",
                          }),
                          (0, s.jsx)("a", {
                            href: "mailto:contact@mouthpad.example",
                            className: "jsx-198a542032344af ed-link",
                            children: "contact@mouthpad.example",
                          }),
                        ],
                      }),
                      (0, s.jsxs)("li", {
                        className: "jsx-198a542032344af contact-path",
                        children: [
                          (0, s.jsx)("span", {
                            className: "jsx-198a542032344af ed-label",
                            children: "Support",
                          }),
                          (0, s.jsxs)(d(), {
                            className: "ed-link",
                            href: b.cK,
                            children: [(0, s.jsx)(g.A, {}), " Manual"],
                          }),
                        ],
                      }),
                      (0, s.jsxs)("li", {
                        className: "jsx-198a542032344af contact-path",
                        children: [
                          (0, s.jsx)("span", {
                            className: "jsx-198a542032344af ed-label",
                            children: "Updates",
                          }),
                          (0, s.jsx)("button", {
                            type: "button",
                            onClick: () => a(!0),
                            className: "jsx-198a542032344af contact-modal-open",
                            children: "Подпишитесь на новости о продукте",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              t &&
                (0, s.jsx)(p, {
                  handleOnCloseContactModal: () => a(!1),
                  modalRef: e,
                }),
              (0, s.jsx)(i(), {
                id: "198a542032344af",
                children:
                  ".contact-page.jsx-198a542032344af{text-align:left;padding-block:clamp(2rem,6vw,4rem)clamp(4rem,10vw,7rem)}.contact-title.jsx-198a542032344af{margin-top:clamp(1.75rem,4vw,3rem);font-size:var(--t-section-size);font-weight:600;line-height:var(--t-section-leading);letter-spacing:var(--t-section-track)}.contact-body.jsx-198a542032344af{margin-top:var(--page-body-gap);max-width:46ch;font-size:var(--t-body-size);line-height:var(--t-body-leading);letter-spacing:var(--t-body-track);color:var(--ink-72)}.contact-give.jsx-198a542032344af{margin-top:1.1rem;max-width:46ch;font-size:var(--t-body-size);line-height:var(--t-body-leading);letter-spacing:var(--t-body-track);color:var(--ink-72)}.contact-paths.jsx-198a542032344af{list-style:none;margin-top:clamp(2.5rem,6vw,4rem);padding:0;max-width:640px}.contact-path.jsx-198a542032344af{display:flex;flex-wrap:wrap;align-items:baseline;gap:.5rem 2rem;border-top:1px solid var(--hair);padding-block:1.4rem}.contact-path.jsx-198a542032344af:last-child{border-bottom:1px solid var(--hair)}.contact-path.jsx-198a542032344af .ed-label.jsx-198a542032344af{min-width:6.5rem}.contact-modal-open.jsx-198a542032344af{background:transparent;border:0;border-bottom:1px solid var(--ink-72);border-radius:0;padding:0;font:inherit;text-align:left;color:var(--ink);cursor:pointer;transition:border-color.2s var(--ease)}.contact-modal-open.jsx-198a542032344af:hover{border-bottom-color:var(--ink)}",
              }),
            ],
          })
        );
      };
    },
    3918: (e, t, a) => {
      "use strict";
      a.d(t, {
        RM: () => c,
        ec: () => m,
        mh: () => r,
        tJ: () => l,
        yB: () => d,
      });
      let s = {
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
        n = {
          "mouthpad-existing": {
            item_id: "mouthpad-existing",
            item_name: "MouthPad^ (existing user)",
            item_category: "MouthPad",
          },
        };
      function i(e, t) {
        return (
          "function" == typeof window.gtag &&
          (window.gtag("event", e, null != t ? t : {}), !0)
        );
      }
      let o = (e) =>
        e
          .map((e) => {
            var t;
            return null != (t = s[e]) ? t : n[e];
          })
          .filter((e) => !!e);
      function l(e) {
        i("view_item", { items: [s[e]] });
      }
      function c(e) {
        i("add_to_cart", { items: [s[e]] });
      }
      function r(e, t) {
        let a = !1,
          s = () => {
            a || ((a = !0), window.clearTimeout(n), t());
          },
          n = window.setTimeout(s, 2e3);
        (i("begin_checkout", {
          items: o(e),
          event_callback: s,
          event_timeout: 2e3,
        }) &&
          !0 === window.googleAnalyticsReady) ||
          s();
      }
      function d(e, t) {
        i("purchase", { transaction_id: e, items: o(t) });
      }
      function m(e) {
        i("generate_lead", {
          method: "mailing_list",
          lead_interests: e.join(","),
        });
      }
    },
    6621: (e, t, a) => {
      "use strict";
      a.d(t, { A: () => d });
      var s = a(7876),
        n = a(5961),
        i = a.n(n),
        o = a(4232),
        l = a(3918);
      let c = /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        r = (e) => ({ mouthpad: "vox" !== e, vox: "mouthpad" !== e }),
        d = (e) => {
          let {
              defaultProduct: t,
              handleOnSubmitValidForm: a,
              handleOnSubmitErrorForm: n,
            } = e,
            [d, m] = (0, o.useState)(""),
            [h, u] = (0, o.useState)(() => r(t)),
            [x, f] = (0, o.useState)(!1),
            [p, j] = (0, o.useState)(""),
            [g, b] = (0, o.useState)(""),
            [v, w] = (0, o.useState)(!1);
          (0, o.useEffect)(() => {
            x || u(r(t));
          }, [t, x]);
          let y = async (e) => {
            if ((e.preventDefault(), !d.trim()))
              return void b("Введите email.");
            if (!c.test(d.trim())) return void b("Похоже, это неверный email.");
            (b(""), w(!0));
            let t = Object.entries(h)
              .filter((e) => {
                let [, t] = e;
                return t;
              })
              .map((e) => {
                let [t] = e;
                return t;
              });
            try {
              let e = await fetch("/api/mailing-list", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    email: d.trim(),
                    interests: t,
                    note: p.trim(),
                  }),
                }),
                s = await e.json().catch(() => null);
              e.ok && (null == s ? void 0 : s.success)
                ? ((0, l.ec)(t), a())
                : n(null == s ? void 0 : s.message);
            } catch (e) {
              n();
            } finally {
              w(!1);
            }
          };
          return (0, s.jsxs)("form", {
            onSubmit: y,
            noValidate: !0,
            className: "jsx-c576521bd37e818f mlf",
            children: [
              (0, s.jsxs)("div", {
                className: "jsx-c576521bd37e818f mlf-field",
                children: [
                  (0, s.jsx)("label", {
                    htmlFor: "mlf-email",
                    className: "jsx-c576521bd37e818f",
                    children: "Email",
                  }),
                  (0, s.jsx)("input", {
                    id: "mlf-email",
                    name: "email",
                    type: "email",
                    autoComplete: "email",
                    placeholder: "you@example.com",
                    value: d,
                    onChange: (e) => {
                      (m(e.target.value), g && b(""));
                    },
                    "aria-describedby": g ? "mlf-error" : void 0,
                    "aria-invalid": !!g || void 0,
                    className: "jsx-c576521bd37e818f",
                  }),
                ],
              }),
              (0, s.jsxs)("fieldset", {
                className: "jsx-c576521bd37e818f mlf-fieldset",
                children: [
                  (0, s.jsx)("legend", {
                    className: "jsx-c576521bd37e818f",
                    children: "Держите меня в курсе о",
                  }),
                  (0, s.jsxs)("div", {
                    className: "jsx-c576521bd37e818f mlf-checks",
                    children: [
                      (0, s.jsxs)("label", {
                        className: "jsx-c576521bd37e818f mlf-check",
                        children: [
                          (0, s.jsx)("input", {
                            type: "checkbox",
                            checked: h.mouthpad,
                            onChange: (e) => {
                              (f(!0),
                                u((t) => ({
                                  ...t,
                                  mouthpad: e.target.checked,
                                })));
                            },
                            className: "jsx-c576521bd37e818f",
                          }),
                          (0, s.jsx)("span", {
                            className: "jsx-c576521bd37e818f",
                            children: "MouthPad",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className: "jsx-c576521bd37e818f mlf-field",
                children: [
                  (0, s.jsxs)("label", {
                    htmlFor: "mlf-note",
                    className: "jsx-c576521bd37e818f",
                    children: [
                      "Что бы вы хотели нам сообщить?",
                      " ",
                      (0, s.jsx)("span", {
                        className: "jsx-c576521bd37e818f mlf-opt",
                        children: "Optional",
                      }),
                    ],
                  }),
                  (0, s.jsx)("textarea", {
                    id: "mlf-note",
                    name: "note",
                    rows: 3,
                    value: p,
                    onChange: (e) => j(e.target.value),
                    className: "jsx-c576521bd37e818f",
                  }),
                ],
              }),
              (0, s.jsx)("p", {
                id: "mlf-error",
                role: "status",
                "aria-live": "polite",
                className: "jsx-c576521bd37e818f mlf-error",
                children: g,
              }),
              (0, s.jsx)("button", {
                type: "submit",
                disabled: v,
                className: "jsx-c576521bd37e818f ed-btn ed-btn--noarrow",
                children: v ? "Подписываем…" : "Подписаться на рассылку",
              }),
              (0, s.jsx)("p", {
                className: "jsx-c576521bd37e818f mlf-fine",
                children:
                  "Несколько писем в год. Отписаться можно в любой момент.",
              }),
              (0, s.jsx)(i(), {
                id: "c576521bd37e818f",
                children:
                  '.mlf.jsx-c576521bd37e818f{display:flex;flex-direction:column;align-items:flex-start;gap:1.75rem}.mlf-field.jsx-c576521bd37e818f{width:100%;display:flex;flex-direction:column;gap:.6rem}label.jsx-c576521bd37e818f,legend.jsx-c576521bd37e818f{font-size:var(--caps-size);font-weight:500;text-transform:uppercase;letter-spacing:var(--caps-track);color:var(--ink-58)}.mlf-opt.jsx-c576521bd37e818f{color:var(--ink-58);font-weight:500}input[type="email"].jsx-c576521bd37e818f,textarea.jsx-c576521bd37e818f{width:100%;max-width:30rem;background:transparent;border:0;border-bottom:1px solid var(--ink-40);padding:.35rem 0 .55rem;font:inherit;font-size:var(--t-body-size);color:var(--ink);border-radius:0;transition:border-color.2s var(--ease)}textarea.jsx-c576521bd37e818f{border:1px solid var(--ink-40);padding:.75rem;resize:vertical}input[type="email"].jsx-c576521bd37e818f:focus-visible,textarea.jsx-c576521bd37e818f:focus-visible{outline:none;border-color:var(--ink);box-shadow:0 1px 0 0 var(--ink)}textarea.jsx-c576521bd37e818f:focus-visible{box-shadow:inset 0 0 0 1px var(--ink)}input.jsx-c576521bd37e818f::placeholder{color:var(--ink-40)}.mlf-fieldset.jsx-c576521bd37e818f{border:0;padding:0;margin:0;width:100%}.mlf-checks.jsx-c576521bd37e818f{margin-top:.75rem;display:flex;gap:2rem}.mlf-check.jsx-c576521bd37e818f{display:inline-flex;align-items:center;gap:.6rem;font-size:var(--t-body-size);font-weight:500;letter-spacing:-.01em;text-transform:none;color:var(--ink);cursor:pointer}.mlf-check.jsx-c576521bd37e818f input.jsx-c576521bd37e818f{width:1.05rem;height:1.05rem;accent-color:var(--ink)}.mlf-error.jsx-c576521bd37e818f{min-height:1.2em;font-size:.875rem;color:var(--ink);letter-spacing:-.006em}.ed-btn.jsx-c576521bd37e818f:disabled{opacity:.55;cursor:wait}.mlf-fine.jsx-c576521bd37e818f{font-size:.8125rem;color:var(--ink-58)}',
              }),
            ],
          });
        };
    },
  },
  (e) => {
    (e.O(0, [961, 587, 636, 593, 792], () => e((e.s = 854))), (_N_E = e.O()));
  },
]);
