"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [521],
  {
    1731: (e, n, s) => {
      s.d(n, { i: () => o });
      var a = s(8888),
        i = s(7876);
      function t() {
        let e = (0, a._)([
          "\n  display: flex;\n  flex-direction: column;\n  max-width: ",
          ";\n  width: 100%;\n  padding-top: 74px;\n  min-height: 100%;\n  flex-grow: 1;\n\n  @media screen and (min-width: 768px) {\n    padding-top: 84px;\n  }\n",
        ]);
        return (
          (t = function () {
            return e;
          }),
          e
        );
      }
      let r = s(24).A.div(t(), (e) => {
          let { maxWidth: n } = e;
          return null != n ? n : "none";
        }),
        o = (e) => {
          let { maxWidth: n, children: s } = e;
          return (0, i.jsx)(r, { maxWidth: n, children: s });
        };
    },
    5313: (e, n, s) => {
      s.d(n, { d: () => i });
      var a = s(4232);
      let i = (e) => {
        (0, a.useEffect)(() => {
          let n = e.current;
          if (!n) return;
          let s = Array.from(n.querySelectorAll("[data-reveal]"));
          if (!("IntersectionObserver" in window))
            return void s.forEach((e) => e.classList.add("in"));
          let a = new IntersectionObserver(
            (e) => {
              e.forEach((e) => {
                e.isIntersecting &&
                  (e.target.classList.add("in"), a.unobserve(e.target));
              });
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
          );
          return (s.forEach((e) => a.observe(e)), () => a.disconnect());
        }, [e]);
      };
    },
    5711: (e, n, s) => {
      s.d(n, { eZ: () => h, x1: () => d });
      var a = s(7876),
        i = s(5961),
        t = s.n(i),
        r = s(8230),
        o = s.n(r),
        l = s(3063),
        c = s(5364);
      (c.env.FIREBASE_API_KEY,
        c.env.FIREBASE_AUTH_DOMAIN,
        c.env.FIREBASE_PROJECT_ID,
        c.env.FIREBASE_STORAGE_BUCKET,
        c.env.FIREBASE_MESSAGING_SENDER_ID,
        c.env.FIREBASE_APP_ID,
        c.env.FIREBASE_MEASUREMENT_ID,
        c.env.MAILCHIMP_API_KEY,
        c.env.MAILCHIMP_LIST_ID,
        c.env.MAILCHIMP_SERVER_ID,
        c.env.STRIPE_SECRET_KEY,
        c.env.STRIPE_MOUTHPAD_PRICE_ID,
        c.env.STRIPE_MOUTHPAD_BUNDLE_PRICE_ID,
        c.env.STRIPE_MOUTHPAD_EXISTING_PRICE_ID,
        c.env.MOUTHPAD_EXISTING_TOKEN,
        c.env.STRIPE_VOX_PRODUCT_ID,
        c.env.STRIPE_VOX_BATCH_2_PRODUCT_ID,
        c.env.STRIPE_PMC_ID);
      let d = [
          {
            name: "Corten Singer",
            role: "Сооснователь и инженер",
            link: "https://www.linkedin.com/in/cortensinger/",
          },
          {
            name: "Tom\xe1s Vega",
            role: "Сооснователь и инженер",
            link: "https://www.linkedin.com/in/vegatomas/",
          },
          {
            name: "Fernando del Campo",
            role: "Бизнес-операции",
            link: "https://www.linkedin.com/in/fernando-del-campo/",
          },
          {
            name: "Suraj Gowda",
            role: "Наука и инженерия",
            link: "https://www.linkedin.com/in/suraj-gowda-ab092822/",
          },
          {
            name: "Corbin Halliwill",
            role: "Разработка ПО",
            link: "https://www.linkedin.com/in/challiwill/",
          },
          {
            name: "Virgie Hoban",
            role: "Операции и коммуникации",
            link: "https://www.linkedin.com/in/virgie-hoban-72981964/",
          },
          {
            name: "Dawn Lo",
            role: "Качество и регуляторное соответствие",
            link: "https://www.linkedin.com/in/shindawnlo/",
          },
          {
            name: "Brian Loh",
            role: "Электротехника",
            link: "https://www.linkedin.com/in/brian-loh/",
          },
          {
            name: "Gabi Mu\xf1oz",
            role: "Развитие бизнеса",
            link: "https://www.linkedin.com/in/gabimunoz/",
          },
          {
            name: "Jose Pozuelo",
            role: "Операции",
            link: "https://www.linkedin.com/in/jose-pozuelo/",
          },
          {
            name: "Oscar Rosello",
            role: "Дизайн",
            link: "https://www.linkedin.com/in/oscar-rosello/",
          },
          {
            name: "Albert You",
            role: "Исследования и разработки",
            link: "https://www.linkedin.com/in/akyou/",
          },
        ],
        h = [
          {
            id: "c1",
            category: "Обзор продукта",
            questions: [
              {
                question_id: "c1-1",
                question: (0, a.jsxs)(a.Fragment, {
                  children: [
                    "Что такое ",
                    (0, a.jsx)(l.A, {}),
                    " и как он работает?",
                  ],
                }),
                answer: (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsxs)("p", {
                      className: "mb-4",
                      children: [
                        "",
                        (0, a.jsx)(l.A, {}),
                        " — тачпад индивидуальной подгонки: управление устройствами без помощи рук с помощью жестов языком, головой и дыханием. У него подключение plug-and-play через стандартное беспроводное сопряжение, он работает во всех основных операционных системах независимо от версии. MouthPad почти незаметен при ношении, совместим с голосовым управлением, удобен для переноски и лёгок в освоении.",
                      ],
                    }),
                    (0, a.jsx)("p", {
                      children:
                        "Двигайте курсор языком или головой — как вам удобнее. Нажатия языком используются для левого клика и перетаскивания. Жест втягивания воздуха — для правого клика. Мы также добавили более сложные жесты, такие как прокрутка и свайп, расширяющие возможности управления.",
                    }),
                  ],
                }),
              },
              {
                question_id: "c1-3",
                question: (0, a.jsxs)(a.Fragment, {
                  children: ["Насколько комфортен ", (0, a.jsx)(l.A, {}), "?"],
                }),
                answer: (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsxs)("p", {
                    className: "mb-4",
                    children: [
                      "При разработке ",
                      (0, a.jsx)(l.A, {}),
                      " комфорт был главным приоритетом. Тем не менее ощущение комфорта субъективно и зависит от таких факторов, как форма и размер рта конкретного человека и особенности использования. Наши сотрудники и первые пользователи носили его подолгу, до десяти часов в день, и находили его комфортным.",
                    ],
                  }),
                }),
              },
              {
                question_id: "c1-4",
                question: (0, a.jsxs)(a.Fragment, {
                  children: [
                    "Могу ли я говорить, нося ",
                    (0, a.jsx)(l.A, {}),
                    "?",
                  ],
                }),
                answer: (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsx)("p", {
                      className: "mb-4",
                      children:
                        "Да, вы можете говорить, нося MouthPad. Индивидуальная конструкция сводит к минимуму влияние на речь, поэтому легко разговаривать или пользоваться программами распознавания голоса, не снимая устройство.",
                    }),
                    (0, a.jsx)("p", {
                      children:
                        "Однако учтите, что результаты могут отличаться, и некоторым людям может потребоваться больше времени, чтобы привыкнуть говорить в обычном режиме, пользуясь устройством.",
                    }),
                  ],
                }),
              },
              {
                question_id: "c1-8",
                question: (0, a.jsxs)(a.Fragment, {
                  children: ["Как чистить ", (0, a.jsx)(l.A, {}), "?"],
                }),
                answer: (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsxs)("p", {
                    children: [
                      "Мойте ",
                      (0, a.jsx)(l.A, {}),
                      " вручную с мылом и водой до и после каждого использования, удаляя слюну и загрязнения. Не оставляйте его надолго погружённым в воду и высушивайте перед тем, как убрать в зарядный кейс, чтобы не размножались бактерии.",
                    ],
                  }),
                }),
              },
              {
                question_id: "c1-9",
                question: (0, a.jsxs)(a.Fragment, {
                  children: [
                    "Можно ли есть, пить или спать с ",
                    (0, a.jsx)(l.A, {}),
                    " во рту?",
                  ],
                }),
                answer: (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsxs)("p", {
                    children: [
                      "Воду пить можно. Не ешьте и не пейте ничего другого, нося ",
                      (0, a.jsx)(l.A, {}),
                      ", и учтите, что горячие напитки могут повлиять на посадку устройства. Не жуйте и не кусайте устройство — это может его сломать и аннулировать гарантию. Снимайте его перед сном, чтобы избежать случайного повреждения.",
                    ],
                  }),
                }),
              },
              {
                question_id: "c1-6",
                question: (0, a.jsxs)(a.Fragment, {
                  children: ["Кто производит ", (0, a.jsx)(l.A, {}), "?"],
                }),
                answer: (0, a.jsxs)("p", {
                  children: [
                    "",
                    (0, a.jsx)(l.A, {}),
                    " разрабатывается и производится компанией MouthPad Technologies Inc., расположенной в Сан-Франциско, штат Калифорния. MouthPad — стартап, выросший из MIT Media Lab и посвящённый развитию технологий расширения возможностей человека. Наша цель — дать каждому более естественные способы взаимодействия с вычислительными системами.",
                  ],
                }),
              },
              {
                question_id: "c1-7",
                question: (0, a.jsxs)(a.Fragment, {
                  children: ["Подходит ли мне ", (0, a.jsx)(l.A, {}), "?"],
                }),
                answer: (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsxs)("p", {
                      className: "mb-4",
                      children: [
                        "",
                        (0, a.jsx)(l.A, {}),
                        " лучше всего подходит людям старше 18 лет с достаточной подвижностью языка, хорошим состоянием полости рта и без текущего стоматологического или ортодонтического лечения. Пользователи также должны быть физически способны достаточно широко открыть рот для первичного 3D-скана.",
                      ],
                    }),
                    (0, a.jsxs)("p", {
                      children: [
                        "Пожалуйста, ознакомьтесь с полным списком",
                        " ",
                        (0, a.jsx)("a", {
                          href: "https://app.notion.com/p/mouthpad/Eligibility-Criteria-12693fbbf83e80418eb2d4cea4861bfd",
                          target: "_blank",
                          rel: "noreferrer noopener",
                          children: "критериев допуска",
                        }),
                        ".",
                      ],
                    }),
                  ],
                }),
              },
            ],
          },
          {
            id: "c2",
            category: "Характеристики",
            questions: [
              {
                question_id: "c2-1",
                question: (0, a.jsxs)(a.Fragment, {
                  children: [
                    "С какими устройствами можно использовать ",
                    (0, a.jsx)(l.A, {}),
                    "?",
                  ],
                }),
                answer: (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsxs)("p", {
                      className: "mb-4",
                      children: [
                        "",
                        (0, a.jsx)(l.A, {}),
                        " оснащён беспроводным протоколом, который позволяет подключать его к различным устройствам, включая компьютеры, смартфоны и планшеты. В целом он должен подключаться к любому устройству, поддерживающему беспроводную мышь без донгла.",
                      ],
                    }),
                    (0, a.jsx)("p", {
                      children:
                        "Мы поддерживаем приложение-компаньон для трёх последних основных версий macOS, Windows и iOS.",
                    }),
                  ],
                }),
              },
              {
                question_id: "c2-6",
                question: (0, a.jsxs)(a.Fragment, {
                  children: [
                    "Для чего нужно приложение ",
                    (0, a.jsx)(l.A, {}),
                    "?",
                  ],
                }),
                answer: (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsxs)("p", {
                      className: "mb-4",
                      children: [
                        "В приложении-компаньоне вы настраиваете параметры",
                        " ",
                        (0, a.jsx)(l.A, {}),
                        ": режим курсора, силу нажатия, чувствительность касания, скорость курсора и прокрутки и многое другое. Настройки сохраняются прямо на ",
                        (0, a.jsx)(l.A, {}),
                        ", поэтому вы можете подключиться к любому устройству, принимающему Bluetooth-мышь.",
                      ],
                    }),
                    (0, a.jsx)("p", {
                      children:
                        "Приложение также доставляет обновления прошивки и открывает доступ к нашим новым функциям.",
                    }),
                  ],
                }),
              },
              {
                question_id: "c2-5",
                question: (0, a.jsxs)(a.Fragment, {
                  children: [
                    "Что входит в комплект ",
                    (0, a.jsx)(l.A, {}),
                    "?",
                  ],
                }),
                answer: (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsxs)("p", {
                    className: "mb-4",
                    children: [
                      "В комплект с ",
                      (0, a.jsx)(l.A, {}),
                      " входят зарядный кейс и кабель. Зарядный кейс (напечатан из PETG) весит 112\xa0г и имеет размеры 38\xa0\xd7\xa075\xa0\xd7\xa095\xa0мм. В комплекте также кабель USB-C — USB-A.",
                    ],
                  }),
                }),
              },
            ],
          },
          {
            id: "c3",
            category: "Оформление заказа",
            questions: [
              {
                question_id: "c3-2",
                question: "Сколько стоит скан?",
                answer: (0, a.jsx)("p", {
                  children:
                    "Вы самостоятельно записываетесь на быстрый внутриротовой 3D-скан к своему стоматологу или в местный сервис сканирования; обычно это стоит 5\xa0000–15\xa0000 ₽.",
                }),
              },
              {
                question_id: "c3-6",
                question: "Покрывается ли MouthPad страховкой, FSA или HSA?",
                answer: (0, a.jsxs)("p", {
                  children: [
                    "Пока нет. ",
                    (0, a.jsx)(l.A, {}),
                    " не покрывается страховкой или FSA/HSA.",
                  ],
                }),
              },
              {
                question_id: "c3-3",
                question: "Что включено в мой заказ?",
                answer: (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsxs)("p", {
                      className: "mb-4",
                      children: [
                        "Ваш заказ включает больше, чем просто устройство ",
                        (0, a.jsx)(l.A, {}),
                        " и зарядный кейс.",
                      ],
                    }),
                    (0, a.jsx)("p", {
                      className: "mb-4",
                      children:
                        "Он также включает доступ к нашей онлайн-платформе адаптации, которая пошагово проведёт вас через настройку в удобном темпе. Наша служба поддержки всегда на связи, если вам понадобится помощь, и может назначить индивидуальную консультацию.",
                    }),
                    (0, a.jsx)("p", {
                      children:
                        "В заказ также входит доступ к обновлениям программного обеспечения и годовая ограниченная гарантия.",
                    }),
                  ],
                }),
              },
              {
                question_id: "c3-4",
                question: (0, a.jsxs)(a.Fragment, {
                  children: ["Как я получу свой ", (0, a.jsx)(l.A, {}), "?"],
                }),
                answer: (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsxs)("ol", {
                      className: "jsx-c3e0e9bbd6ae4411",
                      children: [
                        (0, a.jsx)("li", {
                          className: "jsx-c3e0e9bbd6ae4411 mb-2 mt-2",
                          children: (0, a.jsxs)("p", {
                            className: "jsx-c3e0e9bbd6ae4411 mb-4",
                            children: [
                              (0, a.jsx)("strong", {
                                className: "jsx-c3e0e9bbd6ae4411",
                                children: "Закажите онлайн.",
                              }),
                              " Оформите заказ в любое удобное время. Полный возврат средств возможен до начала производства.",
                            ],
                          }),
                        }),
                        (0, a.jsx)("li", {
                          className: "jsx-c3e0e9bbd6ae4411 mb-2 mt-4",
                          children: (0, a.jsxs)("p", {
                            className: "jsx-c3e0e9bbd6ae4411 mb-4",
                            children: [
                              (0, a.jsx)("strong", {
                                className: "jsx-c3e0e9bbd6ae4411",
                                children: "Сделайте внутриротовой скан.",
                              }),
                              " Чтобы изготовить ваш",
                              " ",
                              (0, a.jsx)(l.A, {}),
                              ", нам нужен внутриротовой 3D-скан. После оформления заказа мы вышлем простую",
                              " ",
                              (0, a.jsx)("a", {
                                href: "https://mouthpad.notion.site/MouthPad-Scanning-Portal-20193fbbf83e801f90f2f1640d085607",
                                target: "_blank",
                                rel: "noreferrer noopener",
                                className: "jsx-c3e0e9bbd6ae4411 ed-link",
                                children: "инструкцию",
                              }),
                              " ",
                              "которую нужно передать своему стоматологу или в местный сервис сканирования.",
                            ],
                          }),
                        }),
                        (0, a.jsx)("li", {
                          className: "jsx-c3e0e9bbd6ae4411 mb-2 mt-4",
                          children: (0, a.jsxs)("p", {
                            className: "jsx-c3e0e9bbd6ae4411",
                            children: [
                              (0, a.jsx)("strong", {
                                className: "jsx-c3e0e9bbd6ae4411",
                                children:
                                  "Мы напечатаем вашу индивидуальную капу и отправим её.",
                              }),
                              " По вашему скану мы изготовим индивидуальный ",
                              (0, a.jsx)(l.A, {}),
                              " и отправим его в течение шести месяцев прямо к вам домой. После этого вы пройдёте настройку на нашей онлайн-платформе — она проведёт вас через конфигурацию и простую одноразовую калибровку. При необходимости наша команда назначит консультацию.",
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, a.jsx)(t(), {
                      id: "c3e0e9bbd6ae4411",
                      children: "li.jsx-c3e0e9bbd6ae4411{list-style:decimal}",
                    }),
                  ],
                }),
              },
              {
                question_id: "c3-7",
                question:
                  "Что значит «только для США»? Могу ли я купить, если живу в другой стране?",
                answer: (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsx)("p", {
                    children:
                      "Мы следуем законодательству США и можем продавать только на территории США. Это значит, что мы отправляем заказы только на адреса в США и принимаем возвраты только с адресов в США. При этом мы не ограничиваем функции устройства географически, поэтому вашим MouthPad можно свободно пользоваться и за пределами США.",
                  }),
                }),
              },
            ],
          },
          {
            id: "c4",
            category: "Возврат и гарантия",
            questions: [
              {
                question_id: "c4-1",
                question: "Могу ли я получить возврат, если передумаю?",
                answer: (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsx)("p", {
                    children:
                      "Да. Отмените заказ в любой момент до отправки скана — и получите полный возврат средств.",
                  }),
                }),
              },
              {
                question_id: "c4-3",
                question: "Что если у меня нестандартный рот?",
                answer: (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsx)("p", {
                    children:
                      "Наш процесс индивидуальной подгонки подходит для большинства случаев. Если мы не сможем изготовить устройство под ваш рот, мы вернём деньги в полном объёме.",
                  }),
                }),
              },
              {
                question_id: "c4-5",
                question: "Какая гарантийная политика у MouthPad?",
                answer: (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsxs)("p", {
                    children: [
                      "Мы предоставляем годовую ограниченную гарантию. Если устройство сломается или выйдет из строя за это время из-за конструктивного или производственного дефекта, мы бесплатно вышлем замену. Полные условия см. в разделе ",
                      (0, a.jsx)(o(), {
                        href: "/mouthpad-warranty",
                        children: "Гарантия",
                      }),
                      ".",
                    ],
                  }),
                }),
              },
              {
                question_id: "c4-6",
                question: (0, a.jsx)(a.Fragment, {
                  children:
                    "Внимание: действия, аннулирующие возврат и гарантию",
                }),
                answer: (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsxs)("ul", {
                      className: "jsx-2203d9857281477f",
                      children: [
                        (0, a.jsx)("li", {
                          className: "jsx-2203d9857281477f",
                          children: "Повреждение от кипятка",
                        }),
                        (0, a.jsx)("li", {
                          className: "jsx-2203d9857281477f",
                          children:
                            "Умышленное повреждение и вмешательство в конструкцию",
                        }),
                        (0, a.jsxs)("li", {
                          className: "jsx-2203d9857281477f",
                          children: [
                            "Повреждение от длительного воздействия УФ-излучения (солнечного света) на ",
                            (0, a.jsx)(l.A, {}),
                          ],
                        }),
                        (0, a.jsxs)("li", {
                          className: "jsx-2203d9857281477f",
                          children: [
                            "Повреждение от использования чужого ",
                            (0, a.jsx)(l.A, {}),
                          ],
                        }),
                        (0, a.jsxs)("li", {
                          className: "jsx-2203d9857281477f",
                          children: [
                            "Повреждение из-за несоблюдения наших рекомендаций по обращению с",
                            " ",
                            (0, a.jsx)(l.A, {}),
                            ", включая зарядку или разрядку батареи способом, противоречащим нашим инструкциям",
                          ],
                        }),
                      ],
                    }),
                    (0, a.jsxs)("p", {
                      className: "jsx-2203d9857281477f mt-4",
                      children: [
                        "Полный список см. в разделе",
                        " ",
                        (0, a.jsx)(o(), {
                          href: "/mouthpad-warranty",
                          children: "Гарантия",
                        }),
                        ".",
                      ],
                    }),
                    (0, a.jsx)(t(), {
                      id: "2203d9857281477f",
                      children: "li.jsx-2203d9857281477f{list-style:disc}",
                    }),
                  ],
                }),
              },
            ],
          },
          {
            id: "c5",
            category: "Другие вопросы",
            questions: [
              {
                question_id: "c5-2",
                question:
                  "Где найти инструкцию, гарантию и условия использования?",
                answer: (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsxs)("p", {
                    children: [
                      "",
                      (0, a.jsxs)(o(), {
                        href: "/mouthpad-knowledge-center",
                        children: ["Инструкция ", (0, a.jsx)(l.A, {})],
                      }),
                      " ",
                      "— пошаговое руководство по настройке и повседневному использованию. Юридические документы см. в разделах ",
                      (0, a.jsx)(o(), {
                        href: "/mouthpad-warranty",
                        children: "Гарантия",
                      }),
                      " и",
                      " ",
                      (0, a.jsx)(o(), {
                        href: "/mouthpad-terms-of-use",
                        children: "Условия использования",
                      }),
                      ".",
                    ],
                  }),
                }),
              },
              {
                question: "",
                question_id: "c5-1",
                answer: (0, a.jsx)(a.Fragment, {
                  children: (0, a.jsxs)("p", {
                    children: [
                      "Напишите нам на\xa0",
                      (0, a.jsx)("a", {
                        href: "mailto:contact@mouthpad.example",
                        children: "contact@mouthpad.example",
                      }),
                      ".",
                    ],
                  }),
                }),
              },
            ],
          },
        ];
    },
  },
]);
