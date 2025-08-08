import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import SiteUpdateBadge from './components/SiteUpdateBadge';
import { BackgroundProvider } from './context/BackgroundContext';
import ConditionalBackground from './components/ConditionalBackground';
import LoaderManager from './components/LoaderManager';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Дерик - Портфолио и Проекты',
  description: 'Портфолио и проекты Дерика. Discord и Telegram боты, веб-разработка. Свяжитесь со мной для сотрудничества.',
  keywords: ['Velya', 'Дерик', 'Дерик анкета', 'портфолио', 'разработчик', 'Discord бот', 'Telegram бот', 'Next.js', 'React', 'Node.js', 'Full-Stack', 'комьюнити-менеджер', 'RobinCards', 'Demon Slayer', 'Valorant', 'Genshin Impact'],
  openGraph: {
    title: 'Дерик - Портфолио и Проекты',
    description: 'Познакомьтесь с проектами Дерика, включая Discord и Telegram ботов.',
    locale: 'ru_RU',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="dark">
      <body className={`${inter.className} text-white min-h-screen overflow-x-hidden`}>
        <BackgroundProvider>
          <LoaderManager>
            <ConditionalBackground />
            {children}
            <SiteUpdateBadge />
          </LoaderManager>
        </BackgroundProvider>
        {/* Yandex.Metrika (по env) */}
        {process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID && (
          <Script
            id="yandex-metrika"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
                (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
                ym(${process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID}, "init", {
                    clickmap:true,
                    trackLinks:true,
                    accurateTrackBounce:true
                });
              `,
            }}
          />
        )}
        <noscript>
          {process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID ? (
            <div>
              <img
                src={`https://mc.yandex.ru/watch/${process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID}`}
                style={{ position: "absolute", left: "-9999px" }}
                alt=""
              />
            </div>
          ) : null}
        </noscript>
      </body>
    </html>
  );
}
