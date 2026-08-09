(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [332],
  {
    1701: (e, a, t) => {
      "use strict";
      (t.r(a), t.d(a, { default: () => F }));
      var s = t(7876),
        r = t(5961),
        i = t.n(r),
        n = t(4232),
        o = t(7328),
        c = t.n(o),
        d = t(4587),
        l = t.n(d),
        m = t(8230),
        f = t.n(m),
        p = t(9099),
        h = t(188),
        x = t(5313),
        u = t(3918),
        g = t(7084);
      let j = {
        src: "/_next/static/media/mouthpad-hero-7.8dd2cae0.png",
        height: 805,
        width: 1632,
        blurDataURL:
          "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAMAAACEE47CAAAAMFBMVEX09fT////n5N7i4N7w7Oj7+/zv5NXVysCcjHeuhl/j2dHS0M/j08HNrX+aTgDfrFmI+oWbAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAJ0lEQVR4nAXBiQEAIAjEsMKB+Lv/tiaYsVuagfw+FqhqnNYFTHlEfgqyAJ3ijdRSAAAAAElFTkSuQmCC",
        blurWidth: 8,
        blurHeight: 4,
      };
      var v = t(1731),
        w = t(3063);
      let b = "/assets/video/mouthpad-cursor-loop",
        y = "?v=1",
        k = "".concat(b, "_poster.jpg").concat(y),
        N = [
          {
            src: "".concat(b, "_1920_av1.mp4").concat(y),
            type: 'video/mp4; codecs="av01.0.08M.08"',
          },
          { src: "".concat(b, "_1920.webm").concat(y), type: "video/webm" },
          { src: "".concat(b, "_1920.mp4").concat(y), type: "video/mp4" },
        ],
        q = [
          { src: "".concat(b, "_1280.webm").concat(y), type: "video/webm" },
          { src: "".concat(b, "_1280.mp4").concat(y), type: "video/mp4" },
        ],
        A =
          "Томас смотрит вверх с открытым ртом, MouthPad установлен на нёбе. В другой руке — телефон с приложением MouthPad, на экране видно, как тачпад и датчик силы реагируют на движения языка, управляющие курсором.",
        z = () => {
          let e = (0, n.useRef)(null);
          return (
            (0, n.useEffect)(() => {
              let a = e.current;
              if (!a) return;
              let t = null !== a.querySelector("source"),
                s = () => {
                  if (!t) {
                    for (let { src: e, type: s } of ((t = !0),
                    window.matchMedia("(max-width: 768px)").matches ? q : N)) {
                      let t = document.createElement("source");
                      ((t.src = e), (t.type = s), a.appendChild(t));
                    }
                    ((a.muted = !0), a.load(), a.play().catch(() => {}));
                  }
                },
                r =
                  "undefined" == typeof IntersectionObserver
                    ? null
                    : new IntersectionObserver(
                        (e) => {
                          for (let a of e)
                            if (a.isIntersecting) {
                              (s(), null == r || r.disconnect());
                              break;
                            }
                        },
                        { rootMargin: "200px" },
                      ),
                i = window.matchMedia("(prefers-reduced-motion: reduce)"),
                n = () => {
                  i.matches
                    ? (r && r.unobserve(a), a.pause())
                    : t
                      ? a.play().catch(() => {})
                      : r
                        ? r.observe(a)
                        : s();
                };
              return (
                n(),
                i.addEventListener("change", n),
                () => {
                  (r && r.disconnect(), i.removeEventListener("change", n));
                }
              );
            }, []),
            (0, s.jsxs)("figure", {
              "data-reveal": !0,
              className: "jsx-623061b971adc03c mp-cursor-wrap",
              children: [
                (0, s.jsx)("video", {
                  ref: e,
                  autoPlay: !0,
                  muted: !0,
                  loop: !0,
                  playsInline: !0,
                  preload: "none",
                  poster: k,
                  "aria-label": A,
                  className: "jsx-623061b971adc03c mp-cursor",
                }),
                (0, s.jsx)("img", {
                  src: k,
                  alt: A,
                  className: "jsx-623061b971adc03c mp-cursor-fallback",
                }),
                (0, s.jsx)(i(), {
                  id: "623061b971adc03c",
                  children:
                    ".mp-cursor-wrap.jsx-623061b971adc03c{position:relative;margin-top:clamp(2.5rem,6vw,4.5rem);width:100%;overflow:hidden}.mp-cursor.jsx-623061b971adc03c,.mp-cursor-fallback.jsx-623061b971adc03c{display:block;width:100%;height:auto;aspect-ratio:1920/988;border:1px solid var(--hair);background:var(--hair-soft)}.mp-cursor-fallback.jsx-623061b971adc03c{display:none}@media(prefers-reduced-motion:reduce){.mp-cursor.jsx-623061b971adc03c{display:none}.mp-cursor-fallback.jsx-623061b971adc03c{display:block}}",
                }),
              ],
            })
          );
        };
      var M = t(5796);
      let _ = (e) => {
        let { quotes: a } = e,
          t = a.length,
          r = [...a, ...a, ...a],
          [o, c] = (0, n.useState)(t),
          [d, l] = (0, n.useState)(!0),
          [m, f] = (0, n.useState)(0),
          [p, h] = (0, n.useState)(0),
          [x, u] = (0, n.useState)(!1),
          g = (0, n.useRef)(null),
          j = (0, n.useRef)(!1),
          v = (0, n.useRef)(null),
          w = (0, n.useRef)(0),
          b = (0, n.useCallback)(() => {
            let e = g.current,
              a = null == e ? void 0 : e.children[0];
            if (!e || !a) return;
            let t = parseFloat(getComputedStyle(e).columnGap || "0") || 0;
            f(a.getBoundingClientRect().width + t);
          }, []);
        (0, n.useEffect)(
          () => (
            (j.current = window.matchMedia(
              "(prefers-reduced-motion: reduce)",
            ).matches),
            b(),
            window.addEventListener("resize", b),
            () => window.removeEventListener("resize", b)
          ),
          [b],
        );
        let y = (0, n.useCallback)((e) => {
          (l(!0), c((a) => a + e));
        }, []);
        (0, n.useEffect)(() => {
          if (!d && !x) {
            let e = requestAnimationFrame(() =>
              requestAnimationFrame(() => l(!0)),
            );
            return () => cancelAnimationFrame(e);
          }
        }, [d, x]);
        let k = d && !x && !j.current,
          N = () => {
            if (null === v.current) return;
            let e = w.current;
            ((v.current = null), u(!1), h(0));
            let a = Math.max(40, 0.18 * m);
            e <= -a ? y(1) : e >= a && y(-1);
          };
        return (0, s.jsxs)("div", {
          className: "jsx-ac86c3e9559ab202 qc",
          children: [
            (0, s.jsx)("div", {
              onPointerDown: (e) => {
                if (m) {
                  ((v.current = e.clientX), (w.current = 0), u(!0));
                  try {
                    e.currentTarget.setPointerCapture(e.pointerId);
                  } catch (e) {}
                }
              },
              onPointerMove: (e) => {
                null !== v.current &&
                  ((w.current = e.clientX - v.current), h(w.current));
              },
              onPointerUp: N,
              onPointerCancel: N,
              className:
                "jsx-ac86c3e9559ab202 " +
                "qc-viewport".concat(x ? " is-dragging" : ""),
              children: (0, s.jsx)("ul", {
                ref: g,
                style: {
                  transform: "translate3d(".concat(-o * m + p, "px, 0, 0)"),
                  transition: k
                    ? "transform 0.55s cubic-bezier(0.22, 0.61, 0.36, 1)"
                    : "none",
                },
                onTransitionEnd: () => {
                  o >= 2 * t ? (l(!1), c(o - t)) : o < t && (l(!1), c(o + t));
                },
                className: "jsx-ac86c3e9559ab202 qc-track",
                children: r.map((e, a) =>
                  (0, s.jsxs)(
                    "li",
                    {
                      className: "jsx-ac86c3e9559ab202 qc-card",
                      children: [
                        (0, s.jsxs)("p", {
                          className: "jsx-ac86c3e9559ab202",
                          children: ["“", e.quote, "”"],
                        }),
                        (0, s.jsx)("span", {
                          className: "jsx-ac86c3e9559ab202 ed-label",
                          children: e.author,
                        }),
                      ],
                    },
                    a,
                  ),
                ),
              }),
            }),
            (0, s.jsxs)("div", {
              className: "jsx-ac86c3e9559ab202 qc-nav",
              children: [
                (0, s.jsx)("button", {
                  type: "button",
                  "aria-label": "Предыдущий отзыв",
                  onClick: () => y(-1),
                  className: "jsx-ac86c3e9559ab202 qc-btn",
                  children: (0, s.jsx)("svg", {
                    width: "20",
                    height: "20",
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true",
                    className: "jsx-ac86c3e9559ab202",
                    children: (0, s.jsx)("path", {
                      d: "M15 5l-7 7 7 7",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "1.6",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      className: "jsx-ac86c3e9559ab202",
                    }),
                  }),
                }),
                (0, s.jsx)("button", {
                  type: "button",
                  "aria-label": "Следующий отзыв",
                  onClick: () => y(1),
                  className: "jsx-ac86c3e9559ab202 qc-btn",
                  children: (0, s.jsx)("svg", {
                    width: "20",
                    height: "20",
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true",
                    className: "jsx-ac86c3e9559ab202",
                    children: (0, s.jsx)("path", {
                      d: "M9 5l7 7-7 7",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "1.6",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      className: "jsx-ac86c3e9559ab202",
                    }),
                  }),
                }),
              ],
            }),
            (0, s.jsx)(i(), {
              id: "ac86c3e9559ab202",
              children:
                ".qc.jsx-ac86c3e9559ab202{margin-top:clamp(2rem,5vw,3rem)}.qc-viewport.jsx-ac86c3e9559ab202{overflow:hidden;cursor:grab;touch-action:pan-y}.qc-viewport.is-dragging.jsx-ac86c3e9559ab202{cursor:grabbing}.qc-track.jsx-ac86c3e9559ab202{list-style:none;margin:0;padding:0;display:flex;gap:1.25rem;will-change:transform;-webkit-user-select:none;user-select:none}.qc-card.jsx-ac86c3e9559ab202{flex:0 0 auto;width:clamp(280px,82vw,360px);border:1px solid var(--hair);padding:2rem;display:flex;flex-direction:column;justify-content:space-between;gap:2rem;min-height:17rem}@media(min-width:640px){.qc-card.jsx-ac86c3e9559ab202{width:clamp(340px,42vw,430px)}}@media(min-width:1e3px){.qc-card.jsx-ac86c3e9559ab202{width:calc((100% - 2.5rem)/3)}}.qc-card.jsx-ac86c3e9559ab202 p.jsx-ac86c3e9559ab202{font-size:var(--t-key-size);line-height:1.35;letter-spacing:var(--t-key-track);font-weight:500;color:var(--ink)}.qc-nav.jsx-ac86c3e9559ab202{margin-top:1.5rem;display:flex;gap:.75rem}.qc-btn.jsx-ac86c3e9559ab202{width:48px;height:48px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--ink);border-radius:999px;background:transparent;color:var(--ink);cursor:pointer;transition:background.3s var(--ease),color.3s var(--ease)}.qc-btn.jsx-ac86c3e9559ab202 svg.jsx-ac86c3e9559ab202{display:block}.qc-btn.jsx-ac86c3e9559ab202:hover{background:var(--ink);color:var(--bg)}",
            }),
          ],
        });
      };
      var C = t(5711),
        P = t(7016);
      let E = () => (0, s.jsx)(P.A, { groups: C.eZ }),
        I = [
          {
            n: "01",
            title: (0, s.jsx)(s.Fragment, {
              children: "Выберите, как двигаться.",
            }),
            body: (0, s.jsx)(s.Fragment, {
              children:
                "Двигайте курсор языком или головой. Касание, свайп и втягивание воздуха — для кликов, перетаскивания и горячих клавиш.",
            }),
          },
          {
            n: "02",
            title: (0, s.jsx)(s.Fragment, {
              children: "Подключается как мышь.",
            }),
            body: (0, s.jsxs)(s.Fragment, {
              children: [
                "Подключите ",
                (0, s.jsx)(w.A, {}),
                " к телефону, планшету и компьютеру по Bluetooth. Мгновенно переключайтесь между устройствами.",
              ],
            }),
          },
          {
            n: "03",
            title: (0, s.jsx)(s.Fragment, {
              children: "Незаметен в использовании.",
            }),
            body: (0, s.jsxs)(s.Fragment, {
              children: [
                (0, s.jsx)(w.A, {}),
                " находится во рту, вне поля зрения, и почти не влияет на речь.",
              ],
            }),
          },
          {
            n: "04",
            title: (0, s.jsx)(s.Fragment, { children: "Сделан под ваш рот." }),
            body: (0, s.jsxs)(s.Fragment, {
              children: [
                "Каждый ",
                (0, s.jsx)(w.A, {}),
                " изготавливается индивидуально по стоматологическому скану, затем печатается на 3D-принтере и герметизируется для комфорта, безопасности и повседневного использования.",
              ],
            }),
          },
        ],
        S = [
          {
            href: "https://www.engadget.com/the-mouthpad-turns-your-tongue-into-a-mouse-for-your-phone-184541021.html",
            src: "engadget.png",
            alt: "Engadget",
          },
          {
            href: "https://www.theverge.com/23971966/ces-2024-news-announcements-products",
            src: "verge.png",
            alt: "The Verge",
          },
          {
            href: "https://news.mit.edu/2024/mouth-based-touchpad-augmental-0605",
            src: "mit.png",
            alt: "MIT News",
          },
          {
            href: "https://www.forbes.com/profile/augmental-tech/?sh=6e146eeb4fd3",
            src: "forbes.png",
            alt: "Forbes",
          },
          {
            href: "https://www.bbc.com/storyworks/the-human-component/augmental",
            src: "bbc.png",
            alt: "BBC",
          },
          {
            href: "https://www.nbcnews.com/tech/tech-news/tongue-controlled-touchscreens-hit-market-year-rcna133270",
            src: "nbc.png",
            alt: "NBC News",
          },
          {
            href: "https://techcrunch.com/2023/05/02/augmental",
            src: "techcrunch.png",
            alt: "TechCrunch",
          },
          {
            href: "https://wired.jp/magazine/vol_53/",
            src: "wired.png",
            alt: "WIRED",
          },
          {
            href: "https://www.contagious.com/news-and-views/cannes-lions-innovation-winners-2023",
            src: "lions.png",
            alt: "Cannes Lions",
          },
          {
            href: "https://www.livenowfox.com/video/1471528",
            src: "livenow.png",
            alt: "LiveNOW",
          },
          {
            href: "https://fox5sandiego.com/news/local-news/quadriplegic-among-first-users-of-tongue-driven-trackpad-invented-by-san-diego-native/",
            src: "fox5.png",
            alt: "FOX 5",
          },
          {
            href: "https://www.core77.com/posts/123080/In-Mouth-Bluetooth-Mouse-Uses-Tongue-Sensitive-Trackpad",
            src: "core77.png",
            alt: "Core77",
          },
          {
            href: "https://news.ycombinator.com/front?day=2023-04-24",
            src: "hackernews.png",
            alt: "Hacker News",
          },
          {
            href: "https://whdh.com/news/mit-graduate-develops-hands-free-tongue-controlled-computer-interface/amp/",
            src: "7news.png",
            alt: "7News",
          },
          {
            href: "https://www.zdnet.com/article/want-to-control-your-electronics-with-your-tongue-this-company-is-making-that-happen/",
            src: "zdnet.png",
            alt: "ZDNet",
          },
          {
            href: "https://open.spotify.com/episode/48BuVlkZAIS9m9t4Uph67d?si=b7f2ae8636a1405d",
            src: "npr.png",
            alt: "NPR",
          },
          {
            href: "https://www.designboom.com/technology/mouthpad-mouthpiece-trackpad-control-devices-tongue-augmental-mit-04-19-2023/",
            src: "desboom.png",
            alt: "designboom",
          },
          {
            href: "https://futurism.com/neoscope/tongue-controlled-bluetooth-mouse",
            src: "futurism.png",
            alt: "Futurism",
          },
          {
            href: "https://www.gizmodo.jp/2023/04/augmental-mouth-pad.html",
            src: "gizmodo.png",
            alt: "Gizmodo",
          },
          {
            href: "https://hypebeast.com/2023/4/mit-augmental-angular-bluetooth-smart-mouthpiece-info",
            src: "hypebeast.png",
            alt: "Hypebeast",
          },
        ],
        B = [
          {
            quote:
              "Впервые в жизни я смогла самостоятельно фотографировать и снимать видео. MouthPad изменил мою жизнь.",
            author: "Эстер К.",
          },
          {
            quote:
              "MouthPad почти не создаёт барьеров между мной и устройством. Я могу работать до десяти часов, не думая об адаптивном оборудовании.",
            author: "Майк Х.",
          },
          {
            quote:
              "Я так долго скучал по шахматам, и благодаря вам я снова могу играть.",
            author: "Джош Б.",
          },
          {
            quote:
              "С этой технологией мне больше не нужен 12-дюймовый ротовой стилус.",
            author: "Шон К.",
          },
          {
            quote:
              "MouthPad вернул мне независимость и открыл двери к возможностям, о которых я и не мечтал.",
            author: "Брайан М.",
          },
          {
            quote:
              "Он дал мне мотивацию взять свою жизнь под контроль. Он зажёг во мне искру.",
            author: "Кили Х.",
          },
          {
            quote:
              "Всё подошло с первого раза. Я не испытывал дискомфорта, нося устройство около пяти часов.",
            author: "Кит Г.",
          },
          {
            quote:
              "Это полностью изменило то, как я пользуюсь компьютером. Теперь я лучше играю, быстрее работаю, и жизнь стала проще.",
            author: "Томас Б.",
          },
          {
            quote: "Вы касаетесь кончиком языка нёба. Даже ребёнок разберётся.",
            author: "Рокки С.",
          },
          {
            quote:
              "Всё очень плавно, просто и интуитивно понятно. В итоге этим будут пользоваться все.",
            author: "Кристина Дж.",
          },
          {
            quote:
              "Это настоящий прорыв — не только для меня, но и для любого человека с ограниченной подвижностью.",
            author: "Райан Х.",
          },
          {
            quote:
              "Это ощущается инстинктивно, как вторая природа. Мне уже нравится.",
            author: "Джозеф Б.",
          },
          { quote: "Всё, чего я хотел, и даже больше.", author: "Закари Х." },
        ],
        T = [
          {
            n: "01",
            key: "Совместимость",
            cells: [
              {
                dt: "Поддерживаемые устройства",
                dd: "macOS \xb7 Windows \xb7 Linux \xb7 iOS \xb7 Android",
              },
              { dt: "Приложение-компаньон", dd: "macOS \xb7 Windows \xb7 iOS" },
            ],
          },
          {
            n: "02",
            key: "Build",
            cells: [
              { dt: "Толщина", dd: "~1\xa0mm" },
              { dt: "Вес", dd: "~10\xa0g" },
              { dt: "Материал", dd: "Стоматологическая смола" },
            ],
          },
          {
            n: "03",
            key: "Power",
            cells: [
              { dt: "Батарея", dd: "7+ часов непрерывного использования" },
              { dt: "Время зарядки", dd: "~1.5 hours" },
              { dt: "Сертификация батареи", dd: "UN 38.3 \xb7 IEC 62133" },
            ],
          },
          {
            n: "04",
            key: "В комплекте",
            cells: [
              { dt: "MouthPad", dd: "~30\xa0\xd7\xa050\xa0\xd7\xa080\xa0mm" },
              {
                dt: "Зарядный кейс",
                dd: "38\xa0\xd7\xa075\xa0\xd7\xa095\xa0mm",
              },
              { dt: "Cable", dd: "USB-C — USB-A" },
            ],
          },
        ],
        F = () => {
          let e = (0, p.useRouter)(),
            { addItem: a } = (0, h._$)(),
            t = (0, n.useRef)(null);
          return (
            (0, x.d)(t),
            (0, n.useEffect)(() => {
              (0, u.tJ)("mouthpad");
            }, []),
            (0, s.jsxs)("div", {
              ref: t,
              className: "jsx-3930581800f2fe40 w-full",
              children: [
                (0, s.jsxs)(c(), {
                  children: [
                    (0, s.jsx)("title", {
                      className: "jsx-3930581800f2fe40",
                      children: "MouthPad: the hands-free touchpad",
                    }),
                    (0, s.jsx)("meta", {
                      name: "description",
                      content:
                        "MouthPad — тачпад индивидуальной подгонки, который носят на нёбе для управления телефоном, планшетом и компьютером языком, без помощи рук.",
                      className: "jsx-3930581800f2fe40",
                    }),
                    (0, s.jsx)("link", {
                      rel: "canonical",
                      href: "https://www.mouthpad.example/",
                      className: "jsx-3930581800f2fe40",
                    }),
                    (0, s.jsx)("meta", {
                      property: "og:type",
                      content: "website",
                      className: "jsx-3930581800f2fe40",
                    }),
                    (0, s.jsx)("meta", {
                      property: "og:title",
                      content: "MouthPad: the hands-free touchpad",
                      className: "jsx-3930581800f2fe40",
                    }),
                    (0, s.jsx)("meta", {
                      property: "og:description",
                      content:
                        "Тачпад, который носят на нёбе: управление устройствами без помощи рук, силой языка.",
                      className: "jsx-3930581800f2fe40",
                    }),
                    (0, s.jsx)("meta", {
                      property: "og:image",
                      content: "https://www.mouthpad.example/og/home.jpg",
                      className: "jsx-3930581800f2fe40",
                    }),
                    (0, s.jsx)("meta", {
                      property: "og:url",
                      content: "https://www.mouthpad.example/",
                      className: "jsx-3930581800f2fe40",
                    }),
                    (0, s.jsx)("meta", {
                      name: "twitter:card",
                      content: "summary_large_image",
                      className: "jsx-3930581800f2fe40",
                    }),
                    (0, s.jsx)("meta", {
                      property: "og:image:width",
                      content: "1200",
                      className: "jsx-3930581800f2fe40",
                    }),
                    (0, s.jsx)("meta", {
                      property: "og:image:height",
                      content: "630",
                      className: "jsx-3930581800f2fe40",
                    }),
                    (0, s.jsx)("meta", {
                      property: "og:image:type",
                      content: "image/jpeg",
                      className: "jsx-3930581800f2fe40",
                    }),
                    (0, s.jsx)("meta", {
                      name: "twitter:image",
                      content: "https://www.mouthpad.example/og/home.jpg",
                      className: "jsx-3930581800f2fe40",
                    }),
                    (0, s.jsx)("meta", {
                      name: "google-site-verification",
                      content: "BhWVfhY6lnQGUMIJyAqhlXMGzBg0Uey0C1-oVyfl4sE",
                      className: "jsx-3930581800f2fe40",
                    }),
                  ],
                }),
                (0, s.jsxs)(v.i, {
                  maxWidth: "none",
                  children: [
                    (0, s.jsxs)("section", {
                      className:
                        "jsx-3930581800f2fe40 ed-wrap ed-hero w-full text-left",
                      children: [
                        (0, s.jsx)("div", {
                          className: "jsx-3930581800f2fe40 ed-chapter",
                          children: (0, s.jsx)("span", {
                            className: "jsx-3930581800f2fe40 ed-label",
                            children: "MouthPad",
                          }),
                        }),
                        (0, s.jsxs)("h1", {
                          className: "jsx-3930581800f2fe40 ed-hero-h",
                          children: [
                            "One of the wor",
                            (0, s.jsx)("span", {
                              className: "jsx-3930581800f2fe40 kern-l",
                              children: "l",
                            }),
                            "d’s first",
                            (0, s.jsx)("br", {
                              "aria-hidden": "true",
                              className: "jsx-3930581800f2fe40",
                            }),
                            "hands-free touchpad.",
                          ],
                        }),
                        (0, s.jsx)("figure", {
                          className:
                            "jsx-3930581800f2fe40 ed-plate ed-hero-figure",
                          children: (0, s.jsx)(l(), {
                            src: j,
                            alt: "MouthPad спереди: прозрачная капа индивидуальной подгонки с золотым тачпадом в центре и гибкими золотыми проводниками, идущими к боковой электронике; на одной из плат виден небольшой зелёный индикатор состояния, снято на белом фоне.",
                            sizes: "(min-width: 1320px) 700px, 92vw",
                            style: {
                              width: "min(100%, 700px)",
                              height: "auto",
                              display: "block",
                              margin: "0 auto",
                            },
                            quality: 95,
                            priority: !0,
                          }),
                        }),
                        (0, s.jsx)("div", {
                          className: "jsx-3930581800f2fe40 ed-hero-caption",
                          children: (0, s.jsxs)("p", {
                            className: "jsx-3930581800f2fe40",
                            children: [
                              (0, s.jsx)(w.A, {}),
                              " — капа индивидуальной подгонки, которая превращает едва заметные движения языка и головы в точное управление телефоном, планшетом и компьютером.",
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, s.jsxs)("section", {
                      className:
                        "jsx-3930581800f2fe40 ed-wrap ed-manifesto text-left",
                      children: [
                        (0, s.jsx)("h2", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-manifesto-h",
                          children: "Рот — это новый интерфейс.",
                        }),
                        (0, s.jsxs)("p", {
                          "data-reveal": !0,
                          style: { "--d": ".08s" },
                          className: "jsx-3930581800f2fe40 ed-manifesto-body",
                          children: [
                            (0, s.jsx)(w.A, {}),
                            " превращает небольшие естественные движения в управление курсором, клики, прокрутку и перетаскивание. Без рук. Без проводов. Незаметно носится во рту.",
                          ],
                        }),
                      ],
                    }),
                    (0, s.jsx)("section", {
                      className:
                        "jsx-3930581800f2fe40 ed-wrap ed-video text-left w-full",
                      children: (0, s.jsx)("div", {
                        "data-reveal": !0,
                        className: "jsx-3930581800f2fe40",
                        children: (0, s.jsx)(M.A, {
                          videoId: "818500537",
                          title: "MouthPad: фильм",
                          label: "Смотреть в деле",
                        }),
                      }),
                    }),
                    (0, s.jsxs)("section", {
                      className:
                        "jsx-3930581800f2fe40 ed-wrap ed-features text-left w-full",
                      children: [
                        (0, s.jsx)("div", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-chapter",
                          children: (0, s.jsx)("span", {
                            className: "jsx-3930581800f2fe40 ed-label",
                            children: "Как это работает",
                          }),
                        }),
                        (0, s.jsx)("h2", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-section-h",
                          children: "Управление курсором — с нёба.",
                        }),
                        (0, s.jsx)(z, {}),
                        (0, s.jsx)("ol", {
                          className: "jsx-3930581800f2fe40 ed-ways",
                          children: I.map((e) =>
                            (0, s.jsxs)(
                              "li",
                              {
                                "data-reveal": !0,
                                className: "jsx-3930581800f2fe40",
                                children: [
                                  (0, s.jsx)("span", {
                                    className: "jsx-3930581800f2fe40 ed-way-n",
                                    children: e.n,
                                  }),
                                  (0, s.jsx)("h3", {
                                    className: "jsx-3930581800f2fe40 ed-way-h",
                                    children: e.title,
                                  }),
                                  (0, s.jsx)("p", {
                                    className:
                                      "jsx-3930581800f2fe40 ed-way-body",
                                    children: e.body,
                                  }),
                                ],
                              },
                              e.n,
                            ),
                          ),
                        }),
                      ],
                    }),
                    (0, s.jsxs)("section", {
                      className:
                        "jsx-3930581800f2fe40 ed-wrap ed-video text-left w-full",
                      children: [
                        (0, s.jsx)("div", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-chapter",
                          children: (0, s.jsx)("span", {
                            className: "jsx-3930581800f2fe40 ed-label",
                            children: "В деле",
                          }),
                        }),
                        (0, s.jsx)("h2", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-section-h",
                          children: "Создан вместе с теми, кто им пользуется.",
                        }),
                        (0, s.jsx)("div", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-video-wrap",
                          children: (0, s.jsx)(M.A, {
                            videoId: "954533364",
                            title: "Кили пользуется MouthPad",
                            label:
                              "Посмотрите, как Кили использует MouthPad в школе",
                          }),
                        }),
                        (0, s.jsxs)("p", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-video-body",
                          children: [
                            "Мы работали с сотнями пользователей с разными возможностями, чтобы сформировать ",
                            (0, s.jsx)(w.A, {}),
                            " через реальный повседневный опыт. Первые пользователи, такие как Кили, используют его, чтобы снова быть на связи, работать, играть и увереннее ориентироваться в цифровом мире.",
                          ],
                        }),
                        (0, s.jsx)("div", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40",
                          children: (0, s.jsx)(_, { quotes: B }),
                        }),
                        (0, s.jsx)("p", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-specs-more",
                          children: (0, s.jsx)(f(), {
                            href: "/our-users",
                            className: "ed-link",
                            children: "Читать истории\xa0→",
                          }),
                        }),
                      ],
                    }),
                    (0, s.jsxs)("section", {
                      className:
                        "jsx-3930581800f2fe40 ed-wrap ed-specs text-left w-full",
                      children: [
                        (0, s.jsx)("div", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-chapter",
                          children: (0, s.jsx)("span", {
                            className: "jsx-3930581800f2fe40 ed-label",
                            children: "Характеристики",
                          }),
                        }),
                        (0, s.jsxs)("div", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-specs-head",
                          children: [
                            (0, s.jsxs)("h2", {
                              className: "jsx-3930581800f2fe40 ed-section-h",
                              children: [
                                "Более личный,",
                                (0, s.jsx)("br", {
                                  "aria-hidden": "true",
                                  className: "jsx-3930581800f2fe40",
                                }),
                                "и более точный.",
                              ],
                            }),
                            (0, s.jsx)("p", {
                              className: "jsx-3930581800f2fe40 ed-specs-lede",
                              children:
                                "Компактное устройство ввода с совместимостью беспроводной мыши и посадкой стоматологической капы.",
                            }),
                          ],
                        }),
                        (0, s.jsx)("div", {
                          className: "jsx-3930581800f2fe40 ed-spec-list",
                          children: T.map((e) =>
                            (0, s.jsxs)(
                              "div",
                              {
                                "data-reveal": !0,
                                className: "jsx-3930581800f2fe40 ed-spec-row",
                                children: [
                                  (0, s.jsx)("span", {
                                    className: "jsx-3930581800f2fe40 ed-way-n",
                                    children: e.n,
                                  }),
                                  (0, s.jsx)("h3", {
                                    className:
                                      "jsx-3930581800f2fe40 ed-spec-key",
                                    children: e.key,
                                  }),
                                  (0, s.jsx)("dl", {
                                    className:
                                      "jsx-3930581800f2fe40 ed-spec-cells",
                                    children: e.cells.map((e) =>
                                      (0, s.jsxs)(
                                        "div",
                                        {
                                          className: "jsx-3930581800f2fe40",
                                          children: [
                                            (0, s.jsx)("dt", {
                                              className:
                                                "jsx-3930581800f2fe40 ed-label",
                                              children: e.dt,
                                            }),
                                            (0, s.jsx)("dd", {
                                              className: "jsx-3930581800f2fe40",
                                              children: e.dd,
                                            }),
                                          ],
                                        },
                                        e.dt,
                                      ),
                                    ),
                                  }),
                                ],
                              },
                              e.n,
                            ),
                          ),
                        }),
                        (0, s.jsxs)("p", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-specs-more",
                          children: [
                            "Остались вопросы? Смотрите",
                            " ",
                            (0, s.jsx)(f(), {
                              href: "/#faq",
                              className: "ed-link",
                              children: "FAQ",
                            }),
                            ".",
                          ],
                        }),
                      ],
                    }),
                    (0, s.jsxs)("section", {
                      className:
                        "jsx-3930581800f2fe40 ed-wrap ed-press text-left w-full",
                      children: [
                        (0, s.jsx)("div", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-chapter",
                          children: (0, s.jsx)("span", {
                            className: "jsx-3930581800f2fe40 ed-label",
                            children: "О нас пишут",
                          }),
                        }),
                        (0, s.jsxs)("blockquote", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-pull",
                          children: [
                            "«",
                            (0, s.jsx)("span", {
                              className: "jsx-3930581800f2fe40 mp-mark",
                              children: "MouthPad",
                            }),
                            " превращает ваш язык в мышь для телефона».",
                            (0, s.jsx)("cite", {
                              className: "jsx-3930581800f2fe40",
                              children: "Engadget, 2023",
                            }),
                          ],
                        }),
                        (0, s.jsx)("div", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-press-wall",
                          children: S.map((e) =>
                            (0, s.jsx)(
                              "a",
                              {
                                href: e.href,
                                target: "_blank",
                                rel: "noreferrer noopener",
                                "aria-label": e.alt,
                                className: "jsx-3930581800f2fe40 ed-press-logo",
                                children: (0, s.jsx)("img", {
                                  alt: "".concat(e.alt, " logo"),
                                  src: "/assets/medialogos/".concat(e.src),
                                  className: "jsx-3930581800f2fe40",
                                }),
                              },
                              e.src,
                            ),
                          ),
                        }),
                        (0, s.jsx)("p", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-specs-more",
                          children: (0, s.jsx)(f(), {
                            href: "/news#press",
                            className: "ed-link",
                            children: "Вся пресса\xa0→",
                          }),
                        }),
                      ],
                    }),
                    (0, s.jsxs)("section", {
                      id: "buy",
                      className:
                        "jsx-3930581800f2fe40 ed-wrap ed-reserve text-left w-full",
                      children: [
                        (0, s.jsx)("div", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-chapter",
                          children: (0, s.jsx)("span", {
                            className: "jsx-3930581800f2fe40 ed-label",
                            children: "Уже доступно",
                          }),
                        }),
                        (0, s.jsxs)("h2", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-section-h",
                          children: [
                            "Закажите ",
                            (0, s.jsx)(w.A, {}),
                            " индивидуальной подгонки.",
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-reserve-grid",
                          children: [
                            (0, s.jsxs)("div", {
                              className:
                                "jsx-3930581800f2fe40 ed-reserve-offer",
                              children: [
                                (0, s.jsxs)("div", {
                                  className:
                                    "jsx-3930581800f2fe40 ed-price-row",
                                  children: [
                                    (0, s.jsxs)("p", {
                                      className:
                                        "jsx-3930581800f2fe40 ed-price",
                                      children: [
                                        (0, s.jsx)("span", {
                                          className:
                                            "jsx-3930581800f2fe40 ed-price-cur",
                                          children: "₽",
                                        }),
                                        g.VJ.toLocaleString("ru-RU"),
                                      ],
                                    }),
                                    (0, s.jsx)("button", {
                                      type: "button",
                                      onClick: () => {
                                        (a({
                                          sku: "mouthpad",
                                          name: "MouthPad",
                                          amount: g.VJ,
                                          note: g.hS,
                                          shipWindow: g.n7,
                                          refundTerms: g.BR,
                                        }),
                                          (0, u.RM)("mouthpad"),
                                          e.push("/cart"));
                                      },
                                      className: "jsx-3930581800f2fe40 ed-btn",
                                      children: "Купить один",
                                    }),
                                  ],
                                }),
                                (0, s.jsx)("p", {
                                  className:
                                    "jsx-3930581800f2fe40 ed-price-sub",
                                  children:
                                    "Одно устройство, изготовленное на заказ под вас.",
                                }),
                                (0, s.jsxs)("div", {
                                  className:
                                    "jsx-3930581800f2fe40 ed-price-row",
                                  children: [
                                    (0, s.jsxs)("p", {
                                      className:
                                        "jsx-3930581800f2fe40 ed-price",
                                      children: [
                                        (0, s.jsx)("span", {
                                          className:
                                            "jsx-3930581800f2fe40 ed-price-cur",
                                          children: "₽",
                                        }),
                                        g.Mh.toLocaleString("ru-RU"),
                                      ],
                                    }),
                                    (0, s.jsx)("button", {
                                      type: "button",
                                      onClick: () => {
                                        (a({
                                          sku: "mouthpad-bundle",
                                          name: g.Gc,
                                          amount: g.Mh,
                                          note: g.$,
                                          shipWindow: g.n7,
                                          refundTerms: g.BR,
                                        }),
                                          (0, u.RM)("mouthpad-bundle"),
                                          e.push("/cart"));
                                      },
                                      className: "jsx-3930581800f2fe40 ed-btn",
                                      children: "Купить два",
                                    }),
                                  ],
                                }),
                                (0, s.jsxs)("p", {
                                  className:
                                    "jsx-3930581800f2fe40 ed-price-sub",
                                  children: [
                                    "Два устройства для одного пользователя: держите запасной ",
                                    (0, s.jsx)(w.A, {}),
                                    ", и чередуйте их, чтобы продлить время автономной работы.",
                                  ],
                                }),
                              ],
                            }),
                            (0, s.jsx)("p", {
                              className:
                                "jsx-3930581800f2fe40 ed-reserve-pitch",
                              children:
                                "Доступно по всей территории США. Разрабатывается индивидуально для каждого пользователя. После покупки мы отправим инструкции, которые нужно передать вашему стоматологу или местному сервису сканирования для быстрого 3D-скана.",
                            }),
                          ],
                        }),
                        (0, s.jsxs)("ol", {
                          "data-reveal": !0,
                          "aria-label": "Как проходит покупка",
                          className: "jsx-3930581800f2fe40 ed-steps",
                          children: [
                            (0, s.jsxs)("li", {
                              className: "jsx-3930581800f2fe40",
                              children: [
                                (0, s.jsx)("span", {
                                  className: "jsx-3930581800f2fe40 ed-way-n",
                                  children: "01",
                                }),
                                (0, s.jsx)("p", {
                                  className: "jsx-3930581800f2fe40",
                                  children:
                                    "Закажите онлайн. Полный возврат средств до получения стоматологического скана.",
                                }),
                              ],
                            }),
                            (0, s.jsxs)("li", {
                              className: "jsx-3930581800f2fe40",
                              children: [
                                (0, s.jsx)("span", {
                                  className: "jsx-3930581800f2fe40 ed-way-n",
                                  children: "02",
                                }),
                                (0, s.jsxs)("p", {
                                  className: "jsx-3930581800f2fe40",
                                  children: [
                                    "Сделайте стоматологический скан у себя в городе. Поделитесь",
                                    " ",
                                    (0, s.jsx)("a", {
                                      href: "https://mouthpad.notion.site/MouthPad-Scanning-Portal-20193fbbf83e801f90f2f1640d085607",
                                      target: "_blank",
                                      rel: "noreferrer noopener",
                                      className: "jsx-3930581800f2fe40 ed-link",
                                      children: "этой инструкцией",
                                    }),
                                    " ",
                                    "со своим стоматологом или местным провайдером.",
                                  ],
                                }),
                              ],
                            }),
                            (0, s.jsxs)("li", {
                              className: "jsx-3930581800f2fe40",
                              children: [
                                (0, s.jsx)("span", {
                                  className: "jsx-3930581800f2fe40 ed-way-n",
                                  children: "03",
                                }),
                                (0, s.jsx)("p", {
                                  className: "jsx-3930581800f2fe40",
                                  children:
                                    "Мы изготовим ваше устройство и отправим его в течение шести месяцев.",
                                }),
                              ],
                            }),
                            (0, s.jsxs)("li", {
                              className: "jsx-3930581800f2fe40",
                              children: [
                                (0, s.jsx)("span", {
                                  className: "jsx-3930581800f2fe40 ed-way-n",
                                  children: "04",
                                }),
                                (0, s.jsx)("p", {
                                  className: "jsx-3930581800f2fe40",
                                  children:
                                    "Настройте устройство на нашей онлайн-платформе — при необходимости мы поможем.",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, s.jsxs)("section", {
                      id: "faq",
                      className:
                        "jsx-3930581800f2fe40 ed-wrap ed-faq text-left w-full",
                      children: [
                        (0, s.jsx)("div", {
                          "data-reveal": !0,
                          className: "jsx-3930581800f2fe40 ed-chapter",
                          children: (0, s.jsx)("span", {
                            className: "jsx-3930581800f2fe40 ed-label",
                            children: "FAQ",
                          }),
                        }),
                        (0, s.jsxs)("div", {
                          className: "jsx-3930581800f2fe40 ed-faq-grid",
                          children: [
                            (0, s.jsx)("h2", {
                              "data-reveal": !0,
                              className: "jsx-3930581800f2fe40 ed-faq-h",
                              children: "Остались вопросы?",
                            }),
                            (0, s.jsx)("div", {
                              "data-reveal": !0,
                              className: "jsx-3930581800f2fe40 ed-faq-qs",
                              children: (0, s.jsx)(E, {}),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, s.jsx)("div", {
                      "data-reveal": !0,
                      "aria-hidden": "true",
                      className:
                        "jsx-3930581800f2fe40 ed-footer-word ed-footer-word--mp",
                      children: (0, s.jsx)("span", {
                        className: "jsx-3930581800f2fe40",
                        children: "MouthPad",
                      }),
                    }),
                  ],
                }),
                (0, s.jsx)(i(), {
                  id: "3930581800f2fe40",
                  children:
                    ".ed-hero.jsx-3930581800f2fe40{padding-top:clamp(2rem,6vw,4rem);padding-bottom:clamp(3.5rem,8vw,6rem)}.ed-hero-h.jsx-3930581800f2fe40{margin-top:clamp(1.75rem,4vw,3rem);font-size:var(--t-hero-size);line-height:var(--t-hero-leading);letter-spacing:var(--t-hero-track);font-weight:600;text-wrap:balance}.ed-hero-h.jsx-3930581800f2fe40 .kern-l.jsx-3930581800f2fe40{margin-inline:.055em .03em}.ed-plate.jsx-3930581800f2fe40{margin-top:clamp(3.5rem,9vw,7rem);margin-bottom:clamp(3rem,8vw,6rem);width:100%}.ed-hero-caption.jsx-3930581800f2fe40{margin-top:1.1rem;display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:1rem 1.5rem;border-top:1px solid var(--hair);padding-top:.9rem}.ed-hero-caption.jsx-3930581800f2fe40 p.jsx-3930581800f2fe40{font-size:var(--t-caption-size);color:var(--ink);letter-spacing:var(--t-caption-track);max-width:42ch}.ed-hero-caption.jsx-3930581800f2fe40 .idx.jsx-3930581800f2fe40{flex-shrink:0;color:var(--ink-58)}.ed-manifesto.jsx-3930581800f2fe40{padding-block:clamp(4.5rem,12vw,9rem)}.ed-manifesto-h.jsx-3930581800f2fe40{font-size:var(--t-manifesto-size);line-height:var(--t-manifesto-leading);font-weight:500;letter-spacing:var(--t-manifesto-track);max-width:24ch;text-wrap:balance}.ed-manifesto-body.jsx-3930581800f2fe40{margin-top:clamp(1.75rem,3.5vw,2.5rem);max-width:52ch;font-size:clamp(1.0625rem,1.35vw,1.1875rem);line-height:var(--t-body-leading);color:var(--ink);letter-spacing:var(--t-body-track)}.ed-section-h.jsx-3930581800f2fe40{margin-top:clamp(1.75rem,4vw,3rem);font-size:var(--t-section-size);line-height:var(--t-section-leading);letter-spacing:var(--t-section-track);font-weight:600;text-wrap:balance}.ed-features.jsx-3930581800f2fe40{padding-block:clamp(3rem,8vw,6rem)}.ed-ways.jsx-3930581800f2fe40{list-style:none;margin-top:clamp(2rem,5vw,3.5rem);padding:0}.ed-ways.jsx-3930581800f2fe40 li.jsx-3930581800f2fe40{border-top:1px solid var(--hair);padding-block:clamp(2rem,4.5vw,3.25rem)}.ed-ways.jsx-3930581800f2fe40 li.jsx-3930581800f2fe40:last-child{border-bottom:1px solid var(--hair)}.ed-way-n.jsx-3930581800f2fe40{font-size:var(--caps-size);font-weight:500;letter-spacing:var(--caps-track);color:var(--ink-40);font-variant-numeric:tabular-nums}.ed-way-h.jsx-3930581800f2fe40{margin-top:1rem;font-size:var(--t-way-size);line-height:var(--t-way-leading);letter-spacing:var(--t-way-track);font-weight:600;max-width:20ch;text-wrap:balance}.ed-way-body.jsx-3930581800f2fe40{margin-top:1rem;max-width:42ch;font-size:clamp(1rem,1.3vw,1.125rem);line-height:var(--t-body-leading);color:var(--ink);letter-spacing:-.008em}@media(min-width:880px){.ed-ways.jsx-3930581800f2fe40 li.jsx-3930581800f2fe40{display:grid;grid-template-columns:var(--idx-col)1fr 1fr;gap:var(--idx-gap);align-items:start}.ed-way-n.jsx-3930581800f2fe40{padding-top:.65rem}.ed-way-h.jsx-3930581800f2fe40{margin-top:0}.ed-way-body.jsx-3930581800f2fe40{margin-top:.5rem}}.ed-specs.jsx-3930581800f2fe40{padding-block:clamp(3rem,8vw,6rem)}.ed-specs-head.jsx-3930581800f2fe40{margin-top:clamp(1.75rem,4vw,3rem);display:grid;gap:1.5rem}@media(min-width:880px){.ed-specs-head.jsx-3930581800f2fe40{grid-template-columns:1fr minmax(0,34ch);column-gap:clamp(3rem,7vw,6rem);align-items:start}}.ed-specs-head.jsx-3930581800f2fe40 .ed-section-h.jsx-3930581800f2fe40{margin-top:0}.ed-specs-lede.jsx-3930581800f2fe40{font-size:clamp(1.0625rem,1.4vw,1.25rem);line-height:var(--t-body-leading);letter-spacing:var(--t-body-track);max-width:34ch}.ed-spec-list.jsx-3930581800f2fe40{margin-top:clamp(2.5rem,6vw,4.5rem)}.ed-spec-row.jsx-3930581800f2fe40{border-top:1px solid var(--hair);padding-block:clamp(1.75rem,4vw,3rem);display:grid;grid-template-columns:var(--idx-col)minmax(0,1fr);gap:1rem var(--idx-gap)}.ed-spec-row.jsx-3930581800f2fe40:last-child{border-bottom:1px solid var(--hair)}.ed-spec-key.jsx-3930581800f2fe40{font-size:var(--t-way-size);line-height:var(--t-way-leading);letter-spacing:var(--t-way-track);font-weight:600}.ed-spec-cells.jsx-3930581800f2fe40{grid-column:2;display:grid;grid-template-columns:minmax(0,1fr);gap:1.6rem 2.5rem}@media(min-width:560px){.ed-spec-cells.jsx-3930581800f2fe40{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:880px){.ed-spec-row.jsx-3930581800f2fe40{grid-template-columns:var(--idx-col)minmax(0,1fr)minmax(0,2.1fr);align-items:start}.ed-spec-row.jsx-3930581800f2fe40 .ed-way-n.jsx-3930581800f2fe40{padding-top:.65rem}.ed-spec-cells.jsx-3930581800f2fe40{grid-column:auto;margin-top:.4rem}}@media(min-width:1160px){.ed-spec-cells.jsx-3930581800f2fe40{grid-template-columns:repeat(3,minmax(0,1fr))}}.ed-spec-cells.jsx-3930581800f2fe40>div.jsx-3930581800f2fe40{display:flex;flex-direction:column;gap:.5rem}.ed-spec-cells.jsx-3930581800f2fe40 dd.jsx-3930581800f2fe40{margin:0;font-size:clamp(1.0625rem,1.4vw,1.25rem);font-weight:500;letter-spacing:-.015em;font-variant-numeric:tabular-nums}.ed-specs-more.jsx-3930581800f2fe40{margin-top:clamp(2rem,4vw,3rem);font-size:var(--t-body-size);color:var(--ink);letter-spacing:var(--t-body-track)}.ed-press.jsx-3930581800f2fe40{padding-block:clamp(3rem,8vw,6rem)}.ed-pull.jsx-3930581800f2fe40{margin-top:clamp(2rem,5vw,3.5rem);font-size:var(--t-manifesto-size);line-height:var(--t-manifesto-leading);letter-spacing:var(--t-manifesto-track);font-weight:500;max-width:22ch;text-wrap:balance;hanging-punctuation:first last;text-indent:-.42em}.ed-pull.jsx-3930581800f2fe40 cite.jsx-3930581800f2fe40{display:block;margin-top:1.25rem;font-style:normal;font-size:var(--caps-size);font-weight:500;text-transform:uppercase;letter-spacing:var(--caps-track);color:var(--ink-58);text-indent:0}@supports(hanging-punctuation:first){.ed-pull.jsx-3930581800f2fe40{text-indent:0}}.ed-press-line.jsx-3930581800f2fe40{margin-top:clamp(1.5rem,3vw,2rem);font-size:var(--t-caption-size);letter-spacing:var(--t-caption-track);color:var(--ink)}.ed-press-wall.jsx-3930581800f2fe40{margin-top:clamp(2.5rem,6vw,4rem);display:grid;grid-template-columns:repeat(5,1fr);align-items:center;justify-items:center;gap:clamp(2rem,4vw,3.25rem)1.5rem;border-top:1px solid var(--hair);padding-top:clamp(2rem,4vw,3rem)}@media(max-width:720px){.ed-press-wall.jsx-3930581800f2fe40{grid-template-columns:repeat(3,1fr)}}@media(max-width:460px){.ed-press-wall.jsx-3930581800f2fe40{grid-template-columns:repeat(2,1fr)}}.ed-press-logo.jsx-3930581800f2fe40 img,.ed-press-logo.jsx-3930581800f2fe40 img.jsx-3930581800f2fe40{width:auto;height:auto;max-height:26px;max-width:110px;object-fit:contain;filter:brightness(0);opacity:.55;transition:opacity.3s var(--ease)}.ed-press-logo.jsx-3930581800f2fe40:hover img.jsx-3930581800f2fe40{opacity:1}.ed-video.jsx-3930581800f2fe40{padding-block:clamp(3rem,8vw,6rem)}.ed-video-wrap.jsx-3930581800f2fe40{margin-top:clamp(2rem,5vw,3.5rem)}.ed-video-body.jsx-3930581800f2fe40{margin-top:clamp(1.75rem,3.5vw,2.5rem);font-size:var(--t-body-size);line-height:var(--t-body-leading);color:var(--ink);letter-spacing:var(--t-body-track)}@media(min-width:900px){.ed-video-body.jsx-3930581800f2fe40{width:50%;margin-left:auto}}.ed-together.jsx-3930581800f2fe40{padding-block:clamp(3rem,8vw,6rem)}.ed-together-h.jsx-3930581800f2fe40{margin-top:clamp(1.75rem,4vw,3rem);font-size:var(--t-section-size);line-height:var(--t-section-leading);letter-spacing:var(--t-section-track);font-weight:600;max-width:18ch;text-wrap:balance}.ed-together-body.jsx-3930581800f2fe40{margin-top:clamp(1.5rem,3vw,2rem);max-width:48ch;font-size:clamp(1.0625rem,1.45vw,1.3125rem);line-height:var(--t-body-leading);color:var(--ink);letter-spacing:var(--t-body-track)}.ed-together-figure.jsx-3930581800f2fe40{margin-top:clamp(2.5rem,6vw,4.5rem);width:100%}.ed-together-figure.jsx-3930581800f2fe40 img{display:block;width:100%;height:auto}.ed-together-figure.jsx-3930581800f2fe40+.ed-specs-more.jsx-3930581800f2fe40{margin-top:clamp(2rem,4vw,2.75rem)}.ed-reserve.jsx-3930581800f2fe40{padding-block:clamp(4rem,10vw,8rem)}.ed-reserve-grid.jsx-3930581800f2fe40{margin-top:clamp(2rem,4.5vw,3rem);display:grid;grid-template-columns:1fr;gap:2.25rem}@media(min-width:880px){.ed-reserve-grid.jsx-3930581800f2fe40{grid-template-columns:minmax(0,.9fr)minmax(0,1fr);column-gap:clamp(3rem,7vw,6rem);align-items:start}}.ed-reserve-offer.jsx-3930581800f2fe40{display:flex;flex-direction:column;align-items:flex-start;gap:clamp(1.35rem,2.5vw,1.85rem)}.ed-price-row.jsx-3930581800f2fe40{display:flex;flex-wrap:wrap;align-items:center;gap:clamp(1.25rem,3vw,2rem)}.ed-price.jsx-3930581800f2fe40{margin:0;display:flex;align-items:baseline;gap:.06em;font-size:clamp(1.875rem,3vw,2.5rem);font-weight:600;line-height:1;letter-spacing:-.03em;font-variant-numeric:tabular-nums}.ed-price-cur.jsx-3930581800f2fe40{font-size:.7em;font-weight:600;letter-spacing:-.02em;color:var(--ink-58)}.ed-price-sub.jsx-3930581800f2fe40{font-size:var(--t-caption-size);line-height:1.5;color:var(--ink-58);letter-spacing:var(--t-caption-track);max-width:32ch}.ed-reserve-pitch.jsx-3930581800f2fe40{font-size:clamp(1.0625rem,1.35vw,1.25rem);line-height:var(--t-body-leading);color:var(--ink);letter-spacing:var(--t-body-track);max-width:44ch}.ed-steps.jsx-3930581800f2fe40{list-style:none;margin:clamp(3rem,6vw,4.5rem)0 0;padding:0;display:grid;grid-template-columns:1fr;gap:0}@media(min-width:640px){.ed-steps.jsx-3930581800f2fe40{grid-template-columns:repeat(2,1fr);gap:2.5rem 2rem}}@media(min-width:1e3px){.ed-steps.jsx-3930581800f2fe40{grid-template-columns:repeat(4,1fr);gap:2rem}}.ed-steps.jsx-3930581800f2fe40 li.jsx-3930581800f2fe40{border-top:1px solid var(--hair);padding-block:1.1rem}.ed-steps.jsx-3930581800f2fe40 p.jsx-3930581800f2fe40{margin-top:.5rem;font-size:var(--t-caption-size);letter-spacing:var(--t-caption-track);line-height:1.5;color:var(--ink);max-width:30ch}.ed-faq.jsx-3930581800f2fe40{padding-top:clamp(4rem,10vw,8rem);scroll-margin-top:clamp(5rem,10vw,7rem)}.ed-faq-h.jsx-3930581800f2fe40{margin-top:clamp(1.75rem,4vw,3rem);font-size:var(--t-section-size);font-weight:600;line-height:var(--t-section-leading);letter-spacing:var(--t-section-track);max-width:18ch;text-wrap:balance}@media(min-width:1e3px){.ed-faq-grid.jsx-3930581800f2fe40{display:grid;grid-template-columns:1fr 2fr;column-gap:clamp(3rem,7vw,6rem);align-items:start}.ed-faq-h.jsx-3930581800f2fe40{position:sticky;top:clamp(5rem,10vw,7rem)}.ed-faq-qs.jsx-3930581800f2fe40 .mp-faq-group:first-child{margin-top:clamp(1.75rem,4vw,3rem)}}.ed-disclaimers.jsx-3930581800f2fe40{margin-top:clamp(3.5rem,8vw,6rem);border-top:1px solid var(--hair);padding-top:1.25rem;display:flex;flex-direction:column;gap:.75rem}",
                }),
              ],
            })
          );
        };
    },
    3918: (e, a, t) => {
      "use strict";
      t.d(a, {
        RM: () => c,
        ec: () => m,
        mh: () => d,
        tJ: () => o,
        yB: () => l,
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
        r = {
          "mouthpad-existing": {
            item_id: "mouthpad-existing",
            item_name: "MouthPad^ (existing user)",
            item_category: "MouthPad",
          },
        };
      function i(e, a) {
        return (
          "function" == typeof window.gtag &&
          (window.gtag("event", e, null != a ? a : {}), !0)
        );
      }
      let n = (e) =>
        e
          .map((e) => {
            var a;
            return null != (a = s[e]) ? a : r[e];
          })
          .filter((e) => !!e);
      function o(e) {
        i("view_item", { items: [s[e]] });
      }
      function c(e) {
        i("add_to_cart", { items: [s[e]] });
      }
      function d(e, a) {
        let t = !1,
          s = () => {
            t || ((t = !0), window.clearTimeout(r), a());
          },
          r = window.setTimeout(s, 2e3);
        (i("begin_checkout", {
          items: n(e),
          event_callback: s,
          event_timeout: 2e3,
        }) &&
          !0 === window.googleAnalyticsReady) ||
          s();
      }
      function l(e, a) {
        i("purchase", { transaction_id: e, items: n(a) });
      }
      function m(e) {
        i("generate_lead", {
          method: "mailing_list",
          lead_interests: e.join(","),
        });
      }
    },
    5796: (e, a, t) => {
      "use strict";
      t.d(a, { A: () => o });
      var s = t(7876),
        r = t(5961),
        i = t.n(r),
        n = t(4232);
      let o = (e) => {
        let {
            videoId: a,
            videoUrl: t,
            title: r,
            label: o,
            duration: c,
            poster: d,
            aspectRatio: l,
            autoplay: m = !0,
          } = e,
          [f, p] = (0, n.useState)(!1),
          h = ((e, a) => {
            var t;
            return (
              e ||
              (a
                ? null == (t = /video\/(\d+)/.exec(a))
                  ? void 0
                  : t[1]
                : void 0)
            );
          })(a, t),
          x = m ? "autoplay=1" : "autoplay=0",
          u = t
            ? ""
                .concat(t)
                .concat(t.includes("?") ? "&" : "?")
                .concat(x)
            : "https://player.vimeo.com/video/"
                .concat(a, "?title=0&byline=0&portrait=0&")
                .concat(x),
          g = null != d ? d : h ? "/assets/posters/".concat(h, ".jpg") : void 0,
          [j, v] = (0, n.useState)(!1);
        (0, n.useEffect)(() => {
          if (!g) return;
          let e = !0,
            a = new Image();
          return (
            (a.onload = () => e && v(!0)),
            (a.src = g),
            () => {
              e = !1;
            }
          );
        }, [g]);
        let w = !!g && j;
        return (0, s.jsxs)("div", {
          style: l
            ? { paddingBottom: "".concat((100 / l).toFixed(3), "%") }
            : void 0,
          className: "jsx-ac444359f2d190d7 ed-video-frame",
          children: [
            f
              ? (0, s.jsx)("iframe", {
                  src: u,
                  title: r,
                  allow: "autoplay; fullscreen; picture-in-picture",
                  allowFullScreen: !0,
                  className: "jsx-ac444359f2d190d7",
                })
              : (0, s.jsxs)("button", {
                  type: "button",
                  onClick: () => p(!0),
                  "aria-label": "Play: ".concat(r),
                  style: w
                    ? {
                        backgroundImage: "url(".concat(g, ")"),
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : void 0,
                  className:
                    "jsx-ac444359f2d190d7 " +
                    "ed-video-facade".concat(w ? " has-poster" : ""),
                  children: [
                    (0, s.jsx)("span", {
                      "aria-hidden": "true",
                      className: "jsx-ac444359f2d190d7 ed-video-play",
                      children: (0, s.jsx)("svg", {
                        width: "14",
                        height: "16",
                        viewBox: "0 0 14 16",
                        fill: "currentColor",
                        "aria-hidden": "true",
                        className: "jsx-ac444359f2d190d7",
                        children: (0, s.jsx)("path", {
                          d: "M0 0l14 8-14 8z",
                          className: "jsx-ac444359f2d190d7",
                        }),
                      }),
                    }),
                    (o || c) &&
                      (0, s.jsxs)("span", {
                        className: "jsx-ac444359f2d190d7 ed-video-label",
                        children: [
                          o,
                          c &&
                            (0, s.jsxs)("span", {
                              className: "jsx-ac444359f2d190d7 ed-video-dur",
                              children: [", ", c],
                            }),
                        ],
                      }),
                  ],
                }),
            (0, s.jsx)(i(), {
              id: "ac444359f2d190d7",
              children:
                '.ed-video-frame.jsx-ac444359f2d190d7{position:relative;width:100%;padding-bottom:56.25%;height:0;border:1px solid var(--hair);background:var(--bg)}.ed-video-frame.jsx-ac444359f2d190d7 iframe{position:absolute;inset:0;width:100%;height:100%}.ed-video-facade.jsx-ac444359f2d190d7{position:absolute;inset:0;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.1rem;background:var(--bg);border:0;cursor:pointer;color:var(--ink)}.ed-video-play.jsx-ac444359f2d190d7{display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;border:1px solid var(--ink);border-radius:999px;transition:background.3s var(--ease),color.3s var(--ease)}.ed-video-play.jsx-ac444359f2d190d7 svg.jsx-ac444359f2d190d7{margin-left:3px}.ed-video-facade.jsx-ac444359f2d190d7:hover .ed-video-play.jsx-ac444359f2d190d7{background:var(--ink);color:var(--bg)}.ed-video-label.jsx-ac444359f2d190d7{font-size:var(--caps-size);font-weight:500;text-transform:uppercase;letter-spacing:var(--caps-track)}.ed-video-facade.has-poster.jsx-ac444359f2d190d7{justify-content:flex-end;align-items:flex-start;padding:1.25rem 1.5rem}.ed-video-facade.has-poster.jsx-ac444359f2d190d7::before{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(10,10,10,.45),rgba(10,10,10,0)45%);pointer-events:none}.ed-video-facade.has-poster.jsx-ac444359f2d190d7 .ed-video-play.jsx-ac444359f2d190d7{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);border-color:#fff;color:#fff}.ed-video-facade.has-poster.jsx-ac444359f2d190d7:hover .ed-video-play.jsx-ac444359f2d190d7{background:#fff;color:var(--ink)}.ed-video-facade.has-poster.jsx-ac444359f2d190d7 .ed-video-label.jsx-ac444359f2d190d7{position:relative;color:#fff}.ed-video-facade.has-poster.jsx-ac444359f2d190d7 .ed-video-dur.jsx-ac444359f2d190d7{color:rgba(255,255,255,.75)}.ed-video-dur.jsx-ac444359f2d190d7{color:var(--ink-58);font-weight:500}',
            }),
          ],
        });
      };
    },
    6760: (e, a, t) => {
      (window.__NEXT_P = window.__NEXT_P || []).push([
        "/",
        function () {
          return t(1701);
        },
      ]);
    },
    7016: (e, a, t) => {
      "use strict";
      t.d(a, { A: () => n });
      var s = t(7876),
        r = t(5961),
        i = t.n(r);
      t(4232);
      let n = (e) => {
        let { groups: a } = e;
        return (0, s.jsxs)("div", {
          className: "jsx-41aebe77d84737a7 mp-faq",
          children: [
            a.map((e) =>
              (0, s.jsxs)(
                "section",
                {
                  "aria-labelledby": "".concat(e.id, "-heading"),
                  className: "jsx-41aebe77d84737a7 mp-faq-group",
                  children: [
                    (0, s.jsx)("h3", {
                      id: "".concat(e.id, "-heading"),
                      className: "jsx-41aebe77d84737a7",
                      children: e.category,
                    }),
                    (0, s.jsx)("div", {
                      className: "jsx-41aebe77d84737a7 list",
                      children: e.questions.map((e) =>
                        e.question
                          ? (0, s.jsxs)(
                              "details",
                              {
                                className: "jsx-41aebe77d84737a7",
                                children: [
                                  (0, s.jsxs)("summary", {
                                    className: "jsx-41aebe77d84737a7",
                                    children: [
                                      (0, s.jsx)("span", {
                                        className: "jsx-41aebe77d84737a7 q",
                                        children: e.question,
                                      }),
                                      (0, s.jsx)("span", {
                                        "aria-hidden": "true",
                                        className: "jsx-41aebe77d84737a7 sign",
                                      }),
                                    ],
                                  }),
                                  (0, s.jsx)("div", {
                                    className: "jsx-41aebe77d84737a7 ans",
                                    children: e.answer,
                                  }),
                                ],
                              },
                              e.question_id,
                            )
                          : (0, s.jsx)(
                              "div",
                              {
                                className: "jsx-41aebe77d84737a7 plain ans",
                                children: e.answer,
                              },
                              e.question_id,
                            ),
                      ),
                    }),
                  ],
                },
                e.id,
              ),
            ),
            (0, s.jsx)(i(), {
              id: "41aebe77d84737a7",
              children:
                '.mp-faq-group{margin-top:clamp(1.75rem,3.5vw,2.75rem)}.mp-faq-group h3{margin:0;font-size:var(--t-key-size);line-height:1.2;letter-spacing:var(--t-key-track);font-weight:600;max-width:24ch;text-wrap:balance}.mp-faq .list{margin-top:clamp(.4rem,1.2vw,.85rem)}.mp-faq details{border-top:1px solid var(--hair)}.mp-faq details:last-of-type{border-bottom:1px solid var(--hair)}.mp-faq summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:1fr auto;gap:1.5rem;align-items:baseline;padding-block:clamp(.85rem,1.6vw,1.1rem);font-size:clamp(1.0625rem,1.4vw,1.25rem);font-weight:500;letter-spacing:-.018em;line-height:1.3;transition:opacity.2s var(--ease)}.mp-faq summary:hover{opacity:.55}.mp-faq summary::-webkit-details-marker{display:none}.mp-faq summary .sign{flex-shrink:0;width:1rem;height:1rem;position:relative;align-self:center}.mp-faq summary .sign::before,.mp-faq summary .sign::after{content:"";position:absolute;background:var(--ink);transition:transform.3s var(--ease),opacity.3s var(--ease)}.mp-faq summary .sign::before{top:50%;left:0;right:0;height:1px;transform:translatey(-50%)}.mp-faq summary .sign::after{left:50%;top:0;bottom:0;width:1px;transform:translatex(-50%)}.mp-faq details[open] summary .sign::after{transform:translatex(-50%)scaley(0);opacity:0}.mp-faq .ans{overflow:hidden;max-width:62ch;padding-bottom:clamp(1rem,2vw,1.4rem)}.mp-faq .plain{border-top:1px solid var(--hair);padding-top:clamp(1.4rem,3vw,1.9rem)}.mp-faq .ans p,.mp-faq .ans li{font-size:var(--t-body-size);line-height:1.6;color:var(--ink);letter-spacing:var(--t-body-track)}.mp-faq .ans strong{font-weight:600;color:var(--ink)}.mp-faq .ans a{color:var(--ink);text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--ink-40);transition:text-decoration-color.2s var(--ease)}.mp-faq .ans a:hover{text-decoration-color:var(--ink)}.mp-faq .ans ul,.mp-faq .ans ol{padding-left:1.25rem}.mp-faq .ans table{border-collapse:collapse}.mp-faq .ans th,.mp-faq .ans td{border-top:1px solid var(--hair);font-size:var(--t-body-size);line-height:1.6;color:var(--ink);vertical-align:top}.mp-faq .ans th{font-weight:600;color:var(--ink)}@keyframes mpFaqAnsIn{from{opacity:0;transform:translatey(.4rem)}to{opacity:1;transform:none}}.mp-faq details[open] .ans{animation:mpFaqAnsIn.55s var(--ease)both}@media(prefers-reduced-motion:reduce){.mp-faq details[open] .ans{animation:none}}',
            }),
          ],
        });
      };
    },
  },
  (e) => {
    (e.O(0, [961, 587, 521, 636, 593, 792], () => e((e.s = 6760))),
      (_N_E = e.O()));
  },
]);
