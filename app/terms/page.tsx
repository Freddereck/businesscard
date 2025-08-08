"use client";
import { useState } from "react";
import Link from "next/link";
import React from "react";
import { IBM_Plex_Sans } from 'next/font/google';
import Head from "next/head";

const ibmPlex = IBM_Plex_Sans({ subsets: ['latin', 'cyrillic'], weight: ['400', '500', '700'] });

const termsContent = {
  ru: {
    title: "Условия работы и обработки товара",
    sections: [
      {
        heading: "1. Общие положения",
        text: "Работая со мной, вы соглашаетесь с приведёнными ниже условиями. Все услуги предоставляются на индивидуальной основе с учётом ваших задач и пожеланий."
      },
      {
        heading: "2. Оформление заказа",
        text: "Для начала работы требуется подробное техническое задание. После согласования всех деталей и стоимости начинается выполнение заказа. Работа может начаться после внесения предоплаты: 50% или 100% от суммы заказа — в зависимости от договорённости. Если вы предлагаете проект или задачу, с которыми я ранее не сталкивался, предоплата может не запрашиваться. Все условия обсуждаются индивидуально."
      },
      {
        heading: "3. Оплата и возвраты",
        text: "Оплата производится поэтапно или полностью, в зависимости от договорённости. Возврат средств возможен только при невозможности выполнения заказа по моей вине. Процедура возврата может занимать до 12 месяцев в зависимости от платёжных систем и обстоятельств."
      },
      {
        heading: "3a. Право на отказ от заказа",
        text: "Я оставляю за собой право отказаться от выполнения заказа без возврата средств, если клиент ведёт себя неадекватно, оскорбляет, угрожает или нарушает нормы деловой этики."
      },
      {
        heading: "4. Обработка товара и данных, индивидуальный подход и конфиденциальность",
        text: "Все предоставленные материалы и данные используются исключительно для выполнения вашего заказа и не передаются третьим лицам без необходимости. Для выполнения заказа я могу привлекать своих работников, друзей или коллег, если это требуется для качества и сроков. Все детали сотрудничества обсуждаются индивидуально. Ваши данные и материалы не передаются третьим лицам без согласования. Готов рассмотреть нестандартные задачи и предложения."
      },
      {
        heading: "5. Гарантии и поддержка",
        text: "На выполненные работы предоставляется гарантия и бесплатные исправления в течение 1.5 недели (11 дней) с момента передачи результата заказчику. Отсчёт гарантийного срока начинается с момента, когда вы получили готовый продукт. После окончания гарантийного срока поддержка и исправления осуществляются на платной основе. Дополнительную гарантию на 1 месяц можно приобрести за 50% стоимости заказа."
      },
      {
        heading: "6. Продление и расширенная поддержка",
        text: "По желанию клиента возможно продление гарантийного срока или оформление расширенной поддержки. Все условия обсуждаются индивидуально."
      },
      {
        heading: "7. Часто задаваемые вопросы (FAQ)",
        text: "\n• Когда начинается гарантия? — С момента передачи результата.\n• Можно ли продлить гарантию? — Да, за 50% стоимости заказа на месяц.\n• Что делать, если возникли вопросы после окончания гарантии? — Обращайтесь, возможна платная поддержка.\n• Можно ли получить консультацию по продукту? — Да, всегда открыт к диалогу.\n• Как происходит доработка по новым требованиям? — Оценивается отдельно, по согласованию."
      },
      {
        heading: "8. Ответственность сторон",
        text: "Я гарантирую выполнение работ в срок и в соответствии с согласованным ТЗ. Заказчик обязуется предоставить всю необходимую информацию и материалы для выполнения заказа. В отдельных случаях возможны задержки по уважительным причинам (например, болезнь, форс-мажор, технические сбои) — о них я всегда предупреждаю заранее. Это важно учитывать при планировании сроков."
      },
      {
        heading: "10. Важность технического задания (ТЗ)",
        text: "Перед оформлением заказа крайне важно продумать и согласовать каждую деталь будущего продукта. Все пожелания, функции и особенности должны быть отражены в ТЗ до начала работы. Если какая-то деталь не была указана в ТЗ, она не будет реализована по умолчанию. Это поможет избежать недоразумений и разочарований после сдачи работы."
      },
      {
        heading: "11. Форс-мажор",
        text: "В случае возникновения обстоятельств непреодолимой силы (форс-мажор), сроки выполнения заказа могут быть пересмотрены по согласованию сторон."
      },
      {
        heading: "12. Заключительные положения",
        text: "Все спорные вопросы решаются путём переговоров. Я всегда открыт к диалогу и готов обсуждать любые нюансы сотрудничества."
      },
      {
        heading: "13. Права на результат работы",
        text: "Все права на результат работы заказчик получает только после полной оплаты заказа. После этого он получает неисключительные права на использование результата работы по назначению. Передача третьим лицам и коммерческое использование обсуждаются отдельно."
      },
      {
        heading: "14. Использование сторонних решений",
        text: "В работе могут использоваться сторонние библиотеки, сервисы и open-source решения. При необходимости платных лицензий заказчик уведомляется заранее."
      },
      {
        heading: "15. Срок хранения материалов",
        text: "Все исходные материалы и результаты работы хранятся 14 дней после завершения заказа (на период действия гарантии), затем удаляются."
      },
      {
        heading: "16. Обратная связь и претензии",
        text: "Всегда рад обратной связи и отзывам. Претензии рассматриваются индивидуально, стараюсь решать вопросы максимально быстро."
      },
      {
        heading: "17. Изменения условий",
        text: "Условия могут быть изменены, актуальная версия всегда доступна на сайте. О существенных изменениях уведомляю клиентов заранее."
      },
      {
        heading: "18. Контактная информация",
        text: "Для связи используйте e-mail, Telegram или форму на сайте. Контакты указаны в разделе 'Контакты'."
      },
      {
        heading: "19. Согласие с условиями",
        text: "Оплачивая заказ, вы подтверждаете, что ознакомились и полностью согласны со всеми условиями, изложенными на этой странице."
      }
    ]
  },
  en: {
    title: "Terms of Service and Product Handling",
    sections: [
      {
        heading: "1. General Provisions",
        text: "By working with me, you agree to the terms below. All services are provided individually, tailored to your needs and requirements."
      },
      {
        heading: "2. Order Placement",
        text: "A detailed technical specification is required to start. After agreeing on all details and cost, the work begins. Work may start after a prepayment of 50% or 100% of the order amount — depending on the agreement. If you propose a project or task that I have never done before, a prepayment may not be required. All terms are discussed individually."
      },
      {
        heading: "3. Payment and Refunds",
        text: "Payment is made in stages or in full, depending on the agreement. Refunds are possible only if the order cannot be completed due to my fault. The refund process may take up to 12 months depending on payment systems and circumstances."
      },
      {
        heading: "3a. Right to Refuse the Order",
        text: "I reserve the right to refuse to fulfill the order without a refund if the client behaves inappropriately, insults, threatens, or violates business ethics."
      },
      {
        heading: "4. Product and Data Handling, Individual Approach and Confidentiality",
        text: "All provided materials and data are used solely for fulfilling your order and are not shared with third parties unless necessary. To complete the order, I may involve my employees, friends, or colleagues if required for quality and deadlines. All cooperation details are discussed individually. Your data and materials are not shared with third parties without your consent. I am open to non-standard tasks and proposals."
      },
      {
        heading: "5. Warranty and Support",
        text: "Warranty and free fixes are provided for 1.5 weeks (11 days) from the moment the product is delivered to the client. The warranty period starts when you receive the final product. After the warranty period, support and fixes are paid. You can purchase an additional 1-month warranty for 50% of the order price."
      },
      {
        heading: "6. Extension and Advanced Support",
        text: "At the client's request, the warranty period can be extended or advanced support can be arranged. All terms are discussed individually."
      },
      {
        heading: "7. Frequently Asked Questions (FAQ)",
        text: "\n• When does the warranty start? — From the moment of delivery.\n• Can I extend the warranty? — Yes, for 50% of the order price for one month.\n• What if I have questions after the warranty? — Contact me, paid support is possible.\n• Can I get a consultation about the product? — Yes, I am always open to dialogue.\n• How are new requirements handled? — Evaluated separately, by agreement."
      },
      {
        heading: "8. Responsibilities of the Parties",
        text: "I guarantee timely completion of work in accordance with the agreed technical specification. The client undertakes to provide all necessary information and materials for the order. In some cases, delays may occur for valid reasons (e.g., illness, force majeure, technical issues) — I always notify in advance. This is important to consider when planning deadlines."
      },
      {
        heading: "10. Importance of the Technical Specification (TS)",
        text: "Before placing an order, it is extremely important to think through and agree on every detail of the future product. All wishes, features, and requirements must be included in the TS before work begins. If something is not specified in the TS, it will not be implemented by default. This helps avoid misunderstandings and disappointment after delivery."
      },
      {
        heading: "11. Force Majeure",
        text: "In case of force majeure circumstances, the deadlines may be revised by mutual agreement."
      },
      {
        heading: "12. Final Provisions",
        text: "All disputes are resolved through negotiation. I am always open to dialogue and ready to discuss any cooperation details."
      },
      {
        heading: "13. Rights to the Result of Work",
        text: "All rights to the result of the work are transferred to the client only after full payment. After that, the client receives non-exclusive rights to use the result as intended. Transfer to third parties and commercial use are discussed separately."
      },
      {
        heading: "14. Use of Third-Party Solutions",
        text: "Third-party libraries, services, and open-source solutions may be used in the work. If paid licenses are required, the client will be notified in advance."
      },
      {
        heading: "15. Storage Period for Materials",
        text: "All source materials and work results are stored for 14 days after the order is completed (for the warranty period), after which they are deleted."
      },
      {
        heading: "16. Feedback and Claims",
        text: "I always welcome feedback and reviews. Claims are considered individually, and I strive to resolve issues as quickly as possible."
      },
      {
        heading: "17. Changes to Terms",
        text: "The terms may be changed; the current version is always available on the website. Clients will be notified in advance of significant changes."
      },
      {
        heading: "18. Contact Information",
        text: "To get in touch, use e-mail, Telegram, or the contact form on the website. Contacts are listed in the 'Contact' section."
      },
      {
        heading: "19. Acceptance of Terms",
        text: "By paying for the order, you confirm that you have read and fully agree with all the terms set out on this page."
      }
    ]
  }
};

type SectionProps = {
  icon: string;
  title: React.ReactNode;
  children: React.ReactNode;
};

const Section = ({ icon, title, children }: SectionProps) => (
  <div className="bg-black/30 rounded-xl p-6 border border-white/10 shadow-lg h-full flex flex-col">
    <div className="flex items-center gap-3 mb-3">
      <span className="text-2xl">{icon}</span>
      <h2 className="text-xl font-bold text-blue-400 font-sans">{title}</h2>
    </div>
    <div className={ibmPlex.className + " text-white/90 text-base leading-relaxed"}>{children}</div>
  </div>
);

export default function TermsPage() {
  const [currentLang, setCurrentLang] = useState<'ru' | 'en'>("ru");
  const content = termsContent[currentLang];

  // Разбиваем секции на пары для двухколоночного отображения
  const chunkedSections = [];
  for (let i = 0; i < content.sections.length; i += 2) {
    chunkedSections.push([
      content.sections[i],
      content.sections[i + 1] || null
    ]);
  }

  return (
    <>
      <Head>
        <title>
          {currentLang === 'ru'
            ? 'Условия работы | Дерик'
            : 'Terms of Service | Derick'}
        </title>
        <meta
          name="description"
          content={
            currentLang === 'ru'
              ? 'Подробные условия сотрудничества, гарантии, оплата, права и ответственность.'
              : 'Detailed terms of cooperation, warranty, payment, rights and responsibilities.'
          }
        />
      </Head>
      <div className={ibmPlex.className + " min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black py-16 px-4"}>
        <div className="max-w-5xl w-full bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-xl animate-fade-in">
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setCurrentLang('ru')}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                currentLang === 'ru' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
              aria-label="Русский"
              tabIndex={0}
            >
              RU
            </button>
            <button
              onClick={() => setCurrentLang('en')}
              className={`ml-2 px-3 py-1 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                currentLang === 'en' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
              aria-label="English"
              tabIndex={0}
            >
              EN
            </button>
          </div>
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text font-sans">
              {currentLang === 'ru' ? 'Условия работы' : 'Terms of Service'}
            </h1>
            <p className="text-lg text-gray-300 mt-2">
              {currentLang === 'ru'
                ? 'Внимательно ознакомьтесь с условиями перед заказом. Оплата означает согласие со всеми пунктами.'
                : 'Please read the terms carefully before ordering. Payment means you agree to all terms.'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Section icon="💼" title={<span><span className="text-blue-400 font-bold">1.</span> {currentLang === 'ru' ? 'Оформление и оплата' : 'Order & Payment'}</span>}>
              <div className="space-y-2">
                <div><span className="text-blue-400 font-bold">1.1</span><span className="ml-2">{content.sections[1].text}</span></div>
                <div><span className="text-blue-400 font-bold">1.2</span><span className="ml-2">{content.sections[2].text}</span></div>
                <div><span className="text-blue-400 font-bold">1.3</span><span className="ml-2">{content.sections[3].text}</span></div>
                <div><span className="text-blue-400 font-bold">1.4</span><span className="ml-2">{content.sections[4].text}</span></div>
                <div><span className="text-blue-400 font-bold">1.5</span><span className="ml-2">{content.sections[5].text}</span></div>
              </div>
            </Section>
            <Section icon="🛡️" title={<span><span className="text-blue-400 font-bold">2.</span> {currentLang === 'ru' ? 'Гарантии и поддержка' : 'Warranty & Support'}</span>}>
              <div className="space-y-2">
                <div><span className="text-blue-400 font-bold">2.1</span><span className="ml-2">{content.sections[6].text}</span></div>
                <div><span className="text-blue-400 font-bold">2.2</span><span className="ml-2">{content.sections[8].text}</span></div>
                <div><span className="text-blue-400 font-bold">2.3</span><span className="ml-2">{content.sections[14].text}</span></div>
                <div><span className="text-blue-400 font-bold">2.4</span><span className="ml-2">{content.sections[15].text}</span></div>
              </div>
              <div className="mt-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">❓</span>
                  <span className="font-semibold text-blue-300">FAQ</span>
                </div>
                {/* FAQ оставляем без нумерации */}
                {currentLang === 'ru' ? (
                  <ul className="space-y-3">
                    <li>
                      <span className="font-semibold text-white">Когда начинается гарантия?</span>
                      <span className="block text-gray-300">С момента передачи результата.</span>
                    </li>
                    <li>
                      <span className="font-semibold text-white">Можно ли продлить гарантию?</span>
                      <span className="block text-gray-300">Да, за 50% стоимости заказа на месяц.</span>
                    </li>
                    <li>
                      <span className="font-semibold text-white">Что делать, если возникли вопросы после окончания гарантии?</span>
                      <span className="block text-gray-300">Обращайтесь, возможна платная поддержка.</span>
                    </li>
                    <li>
                      <span className="font-semibold text-white">Можно ли получить консультацию по продукту?</span>
                      <span className="block text-gray-300">Да, всегда открыт к диалогу.</span>
                    </li>
                    <li>
                      <span className="font-semibold text-white">Как происходит доработка по новым требованиям?</span>
                      <span className="block text-gray-300">Оценивается отдельно, по согласованию.</span>
                    </li>
                  </ul>
                ) : (
                  <ul className="space-y-3">
                    <li>
                      <span className="font-semibold text-white">When does the warranty start?</span>
                      <span className="block text-gray-300">From the moment of delivery.</span>
                    </li>
                    <li>
                      <span className="font-semibold text-white">Can I extend the warranty?</span>
                      <span className="block text-gray-300">Yes, for 50% of the order price for one month.</span>
                    </li>
                    <li>
                      <span className="font-semibold text-white">What if I have questions after the warranty?</span>
                      <span className="block text-gray-300">Contact me, paid support is possible.</span>
                    </li>
                    <li>
                      <span className="font-semibold text-white">Can I get a consultation about the product?</span>
                      <span className="block text-gray-300">Yes, I am always open to dialogue.</span>
                    </li>
                    <li>
                      <span className="font-semibold text-white">How are new requirements handled?</span>
                      <span className="block text-gray-300">Evaluated separately, by agreement.</span>
                    </li>
                  </ul>
                )}
              </div>
            </Section>
            <Section icon="📄" title={<span><span className="text-blue-400 font-bold">3.</span> {currentLang === 'ru' ? 'Права и ответственность' : 'Rights & Responsibility'}</span>}>
              <div className="space-y-2">
                <div><span className="text-blue-400 font-bold">3.1</span><span className="ml-2">{content.sections[9].text}</span></div>
                <div><span className="text-blue-400 font-bold">3.2</span><span className="ml-2">{content.sections[10].text}</span></div>
                <div><span className="text-blue-400 font-bold">3.3</span><span className="ml-2">{content.sections[12].text}</span></div>
                <div><span className="text-blue-400 font-bold">3.4</span><span className="ml-2">{content.sections[13].text}</span></div>
                <div><span className="text-blue-400 font-bold">3.5</span><span className="ml-2">{content.sections[18].text}</span></div>
                <div><span className="text-blue-400 font-bold">3.8</span><span className="ml-2">{currentLang === 'ru'
                  ? 'Изменение и расторжение договора: Любая из сторон может расторгнуть договор по согласованию. Изменения условий возможны только по взаимному согласию.'
                  : 'Amendment and Termination: Either party may terminate the agreement by mutual consent. Changes to the terms are possible only by mutual agreement.'}
                </span></div>
              </div>
            </Section>
            <Section icon="⚠️" title={<span><span className="text-blue-400 font-bold">4.</span> {currentLang === 'ru' ? 'Прочее' : 'Other'}</span>}>
              <div className="space-y-2">
                <div><span className="text-blue-400 font-bold">4.1</span><span className="ml-2">{content.sections[11].text}</span></div>
                <div><span className="text-blue-400 font-bold">4.2</span><span className="ml-2">{content.sections[16].text}</span></div>
                <div><span className="text-blue-400 font-bold">4.3</span><span className="ml-2">{content.sections[17].text}</span></div>
                <div><span className="text-blue-400 font-bold">4.4</span><span className="ml-2">{currentLang === 'ru'
                  ? 'Техническая поддержка: Поддержка осуществляется по e-mail или мессенджерам в рабочее время. Срок ответа — до 2 рабочих дней.'
                  : 'Technical Support: Support is provided via e-mail or messengers during business hours. Response time — up to 2 business days.'}
                </span></div>
              </div>
            </Section>
            <Section icon="⚖️" title={<span><span className="text-blue-400 font-bold">5.</span> {currentLang === 'ru' ? 'Ограничение ответственности' : 'Limitation of Liability'}</span>}>
              <div className="space-y-2">
                <div><span className="text-blue-400 font-bold">5.1</span><span className="ml-2">{currentLang === 'ru'
                  ? 'Исполнитель не несёт ответственности за любые убытки, косвенные или прямые, возникшие в результате использования или невозможности использования продукта, а также за сбои, вызванные сторонними сервисами, форс-мажорными обстоятельствами, действиями третьих лиц или некорректными действиями заказчика. Заказчик несёт ответственность за сохранность своих данных и соблюдение инструкций по эксплуатации.'
                  : 'The contractor is not liable for any direct or indirect losses resulting from the use or inability to use the product, as well as for failures caused by third-party services, force majeure, actions of third parties, or improper actions of the client. The client is responsible for the security of their data and for following the usage instructions.'}
                </span></div>
              </div>
            </Section>
            <Section icon="📝" title={<span><span className="text-blue-400 font-bold">6.</span> {currentLang === 'ru' ? 'Публичная оферта' : 'Public Offer'}</span>}>
              <div className="space-y-2">
                <div><span className="text-blue-400 font-bold">6.1</span><span className="ml-2">{currentLang === 'ru'
                  ? 'Данные условия являются публичной офертой.'
                  : 'These terms constitute a public offer.'}
                </span></div>
              </div>
            </Section>
          </div>
          <div className="mt-10 text-center flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/" className="button-primary">{currentLang === 'ru' ? 'На главную' : 'Back to Home'}</Link>
            <Link href="/services" className="button-secondary">{currentLang === 'ru' ? 'Услуги' : 'Services'}</Link>
            <Link
              href="/#contact"
              className="button-secondary"
            >
              {currentLang === 'ru' ? 'Контакты' : 'Contact'}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
} 