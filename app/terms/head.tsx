import { headers } from 'next/headers';

export default async function Head() {
  const headersList = await headers();
  const url = headersList.get('x-next-url') || '';
  const lang = url.includes('lang=en') ? 'en' : 'ru';

  return (
    <>
      <title>
        {lang === 'ru'
          ? 'Условия работы | Дерик'
          : 'Terms of Service | Derick'}
      </title>
      <meta
        name="description"
        content={
          lang === 'ru'
            ? 'Подробные условия сотрудничества, гарантии, оплата, права и ответственность.'
            : 'Detailed terms of cooperation, warranty, payment, rights and responsibilities.'
        }
      />
    </>
  );
}
