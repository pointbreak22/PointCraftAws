import { Locale } from '../interfaces/locale';

// Per-service FAQ on /services/:slug, keyed by the service's CMS slug. Static (not CMS) because the
// same list feeds the page's FAQPage JSON-LD, so the visible answers and the markup can't drift apart.
// Services without an entry simply show no FAQ block.

export interface ServiceFaqItem {
  q: string;
  a: string;
}

export const SERVICE_FAQ_HEADING: Record<Locale, string> = {
  ru: 'Частые вопросы',
  en: 'Frequently asked questions',
  ro: 'Întrebări frecvente',
};

export const SERVICE_FAQ: Record<string, Record<Locale, ServiceFaqItem[]>> = {
  'telegram-bots': {
    ru: [
      {
        q: 'Чем Telegram-бот отличается от Mini App?',
        a: 'Бот общается кнопками и сообщениями: подходит для заявок, записи, уведомлений и простых заказов. Mini App — полноценное веб-приложение, которое открывается внутри Telegram: каталог с фото и фильтрами, корзина, календарь записи, личный кабинет. Часто мы делаем связку: бот приводит клиента и присылает уведомления, а Mini App отвечает за удобный интерфейс.',
      },
      {
        q: 'Можно ли принимать оплату прямо в Telegram?',
        a: 'Да. Подключаем платёжных провайдеров, которые работают с Telegram, Telegram Stars для цифровых товаров или оплату по ссылке через вашу платёжную систему. Какой вариант подойдёт, зависит от страны и типа товара — подскажем на старте.',
      },
      {
        q: 'Свяжете бота с нашей CRM или 1С?',
        a: 'Да: заявки и заказы попадают в amoCRM, Битрикс24, Google Sheets или 1С, а менеджер получает уведомление в рабочий чат. Товары, цены и остатки можно подтягивать из вашей учётной системы или сайта.',
      },
      {
        q: 'Сколько времени занимает разработка?',
        a: 'Зависит от ТЗ: простого бота для заявок иногда запускаем за считаные дни, Mini App с оплатой и кабинетом — дольше. Точные сроки называем после обсуждения задачи.',
      },
      {
        q: 'Кто будет управлять ботом после запуска?',
        a: 'Вы: делаем админку для текстов, товаров, рассылок и статистики, передаём исходный код и все доступы. Если нужно, берём бота на поддержку и дорабатываем его дальше.',
      },
    ],
    en: [
      {
        q: 'What is the difference between a Telegram bot and a Mini App?',
        a: 'A bot works through buttons and messages: it fits leads, bookings, notifications and simple orders. A Mini App is a full web app that opens inside Telegram: a catalog with photos and filters, a cart, a booking calendar, a client account. We often build both together: the bot brings the customer in and sends notifications, and the Mini App provides the comfortable interface.',
      },
      {
        q: 'Can customers pay right inside Telegram?',
        a: 'Yes. We connect payment providers that work with Telegram, Telegram Stars for digital goods, or a payment link through your own payment system. Which option fits depends on the country and the type of product, and we will advise at the start.',
      },
      {
        q: 'Can the bot connect to our CRM or 1C?',
        a: 'Yes: leads and orders go to amoCRM, Bitrix24, Google Sheets or 1C, and the manager gets a notification in a work chat. Products, prices and stock can be pulled from your accounting system or website.',
      },
      {
        q: 'How long does development take?',
        a: 'It depends on the brief: a simple lead bot can sometimes go live in a matter of days, while a Mini App with payments and a client account takes longer. We give exact timelines after discussing the task.',
      },
      {
        q: 'Who manages the bot after launch?',
        a: 'You do: we build an admin panel for texts, products, broadcasts and stats, and hand over the source code and all access. If you like, we take the bot on support and keep improving it.',
      },
    ],
    ro: [
      {
        q: 'Prin ce se deosebește un bot Telegram de un Mini App?',
        a: 'Botul comunică prin butoane și mesaje: e potrivit pentru cereri, programări, notificări și comenzi simple. Un Mini App este o aplicație web completă care se deschide în Telegram: catalog cu fotografii și filtre, coș, calendar de programări, cabinet personal. Deseori le facem împreună: botul aduce clientul și trimite notificări, iar Mini App oferă interfața comodă.',
      },
      {
        q: 'Se poate plăti direct în Telegram?',
        a: 'Da. Conectăm furnizori de plăți care lucrează cu Telegram, Telegram Stars pentru produse digitale sau plata prin link prin sistemul dumneavoastră de plăți. Varianta potrivită depinde de țară și de tipul produsului — vă sfătuim de la început.',
      },
      {
        q: 'Puteți conecta botul la CRM-ul sau 1C-ul nostru?',
        a: 'Da: cererile și comenzile ajung în amoCRM, Bitrix24, Google Sheets sau 1C, iar managerul primește o notificare în chatul de lucru. Produsele, prețurile și stocurile pot fi preluate din sistemul dumneavoastră contabil sau de pe site.',
      },
      {
        q: 'Cât durează dezvoltarea?',
        a: 'Depinde de caietul de sarcini: un bot simplu pentru cereri poate fi lansat uneori în câteva zile, un Mini App cu plăți și cabinet — mai mult. Termenele exacte le numim după discutarea sarcinii.',
      },
      {
        q: 'Cine administrează botul după lansare?',
        a: 'Dumneavoastră: facem un panou de administrare pentru texte, produse, mesaje în masă și statistici, predăm codul sursă și toate accesele. Dacă e nevoie, preluăm botul în suport și îl dezvoltăm în continuare.',
      },
    ],
  },
  'b2b-portal': {
    ru: [
      {
        q: 'Чем B2B-портал отличается от интернет-магазина?',
        a: 'Магазин продаёт всем по одной цене. В B2B-портале каждый клиент входит в свой кабинет и видит свои цены, скидки, условия оплаты и документы, а заказ сразу уходит в вашу учётную систему, без ручного ввода менеджером.',
      },
      {
        q: 'Портал будет работать с нашей 1С?',
        a: 'Да, интеграция с 1С — основа портала: товары, цены, остатки и контрагенты приходят из 1С, а заказы возвращаются в неё. CRM, склад и другие системы подключаем по API.',
      },
      {
        q: 'Можно дать доступ дилерам и менеджерам?',
        a: 'Да: настраиваем роли для клиентов, их сотрудников, дилеров и ваших менеджеров. Менеджер видит своих клиентов, может оформить заказ за них и следит за статусами и задолженностью.',
      },
      {
        q: 'С чего начать, если заказы сейчас идут по телефону и в Excel?',
        a: 'С короткого разбора процесса: кто и как заказывает, откуда берутся цены и остатки, какие документы нужны клиентам. Затем запускаем первую версию с самым важным — каталогом с вашими ценами и заказами — и дорабатываем по отзывам клиентов.',
      },
    ],
    en: [
      {
        q: 'How is a B2B portal different from an online store?',
        a: 'A store sells to everyone at one price. In a B2B portal each client signs in to their own account and sees their own prices, discounts, payment terms and documents, and the order goes straight into your accounting system without a manager re-typing it.',
      },
      {
        q: 'Will the portal work with our 1C?',
        a: 'Yes, 1C integration is the core of the portal: products, prices, stock and counterparties come from 1C, and orders go back into it. CRM, the warehouse and other systems are connected through their APIs.',
      },
      {
        q: 'Can dealers and managers get access?',
        a: 'Yes: we set up roles for clients, their employees, dealers and your managers. A manager sees their own clients, can place orders on their behalf and keeps track of statuses and balances owed.',
      },
      {
        q: 'Where do we start if orders now come by phone and in Excel?',
        a: 'With a short review of the process: who orders and how, where prices and stock come from, which documents clients need. Then we launch a first version with what matters most — the catalog with your prices and ordering — and grow it based on client feedback.',
      },
    ],
    ro: [
      {
        q: 'Prin ce se deosebește un portal B2B de un magazin online?',
        a: 'Magazinul vinde tuturor la același preț. Într-un portal B2B fiecare client intră în cabinetul său și vede prețurile, reducerile, condițiile de plată și documentele sale, iar comanda ajunge direct în sistemul dumneavoastră contabil, fără ca managerul să o introducă manual.',
      },
      {
        q: 'Portalul va funcționa cu 1C-ul nostru?',
        a: 'Da, integrarea cu 1C este baza portalului: produsele, prețurile, stocurile și contrapărțile vin din 1C, iar comenzile se întorc în el. CRM-ul, depozitul și alte sisteme le conectăm prin API.',
      },
      {
        q: 'Se poate da acces dealerilor și managerilor?',
        a: 'Da: configurăm roluri pentru clienți, angajații lor, dealeri și managerii dumneavoastră. Managerul își vede clienții, poate plasa comenzi în numele lor și urmărește statusurile și datoriile.',
      },
      {
        q: 'De unde începem dacă acum comenzile vin la telefon și în Excel?',
        a: 'Cu o scurtă analiză a procesului: cine și cum comandă, de unde vin prețurile și stocurile, ce documente le trebuie clienților. Apoi lansăm prima versiune cu ce e mai important — catalogul cu prețurile dumneavoastră și comenzile — și o dezvoltăm după feedback-ul clienților.',
      },
    ],
  },
};
