/* «Як купити»: той самий текст, що в «Трьох дорогах» і «Гороскопі». Складається з них автоматично. */
window.GUIDE = {
uk: {
  title: 'Як купити книжку',
  lead: 'Це простіше, ніж здається: 10–15 хвилин — і книжка вже їде до вас. Оберіть свій випадок.',
  tabs: [
    { id: 'world', label: 'Живу в Європі, США чи Канаді' },
    { id: 'ua', label: 'Живу в Україні' },
    { id: 'kindle', label: 'Електронна (Kindle)' },
    { id: 'help', label: 'Якщо щось не виходить' }
  ],
  world: {
    intro: [
      'Де купувати: <b>Європа — amazon.de</b>, Велика Британія — amazon.co.uk, <b>США й Канада — amazon.com</b>. Кнопки під кожною книжкою в цьому світі ведуть одразу куди треба.',
      'Підказка: amazon.de можна перемкнути на англійську. Угорі сторінки натисніть прапорець <b>DE</b> → оберіть <b>English</b> → <b>Save Changes</b>. Нижче ми пишемо назви кнопок англійською.'
    ],
    parts: [
      { title: 'У мене вже є акаунт Amazon', steps: [
        'Натисніть кнопку магазину під книжкою в цьому світі — відкриється сторінка книжки.',
        'Під назвою оберіть вид: <b>Paperback</b> (м’яка), <b>Hardcover</b> (тверда) або <b>Kindle</b> (електронна). На німецькій сторінці це <b>Taschenbuch</b> і <b>Gebundenes Buch</b>.',
        'Натисніть жовту кнопку <b>Add to Basket</b> (у кошик) або <b>Buy Now</b> (купити зараз).',
        'Натисніть <b>Proceed to checkout</b> (оформити) і увійдіть: e-mail або телефон і пароль.',
        'Перевірте адресу доставки. Нова адреса — <b>Add a new delivery address</b>. Пишіть латиницею: ім’я й прізвище, телефон, вулиця й будинок, індекс, місто → <b>Use this address</b>.',
        'Оплата: оберіть картку або <b>Add a credit or debit card</b> → номер, ім’я як на картці, термін дії → <b>Add your card</b>. Підійде звичайна Visa чи Mastercard. Банк може попросити підтвердити оплату у своєму застосунку — це нормально.',
        'Перевірте замовлення й натисніть <b>Buy now</b> (на amazon.com — <b>Place your order</b>). Готово! На пошту прийде лист-підтвердження.',
        'Де зараз книжка — у розділі <b>Your Orders</b> (ваші замовлення) → <b>Track package</b>.'
      ]},
      { title: 'Акаунта Amazon ще немає', steps: [
        'Відкрийте сторінку книжки кнопкою в цьому світі.',
        'Угорі праворуч натисніть <b>Hello, sign in · Account &amp; Lists</b>. На телефоні — значок людинки вгорі.',
        'Під жовтою кнопкою оберіть <b>Start here</b> (новий покупець? почніть тут) або <b>Create account</b>.',
        '<b>Your name</b> — ім’я й прізвище латиницею, як на банківській картці. <b>Mobile number or email</b> — телефон із кодом країни (+49…, +48…, +1…) або e-mail. <b>Password</b> — пароль від 6 символів. Запишіть його!',
        'Натисніть <b>Continue</b>: прийде SMS або лист із кодом. Введіть код → <b>Create your Amazon account</b>. Акаунт готовий.',
        'Тепер ідіть за кроками «У мене вже є акаунт Amazon», починаючи з кроку 2. Адресу й картку Amazon попросить один раз — далі запам’ятає.',
        'Той самий e-mail і пароль зазвичай працюють і на інших сайтах Amazon (amazon.de, amazon.com). Під час першого входу сайт може попросити лише підтвердити дані.'
      ]}
    ]
  },
  ua: {
    intro: [
      'Amazon може не доставляти в Україну напряму. Але є простий шлях: книжку привезуть <b>«Нова пошта» (NP Shopping)</b> або <b>Meest</b>. Вони дають вам адресу свого складу в Німеччині. Amazon привозить книжку туди, а вони — у ваше відділення, поштомат чи кур’єром під двері.',
      'Найпростіше — замовляти на <b>amazon.de</b>.'
    ],
    parts: [
      { title: 'Нова пошта (NP Shopping): профіль уже є', steps: [
        'Відкрийте застосунок «Нова пошта» → розділ <b>NP Shopping</b> (або сайт npshopping.com) і увійдіть.',
        'Знайдіть <b>Мої адреси для шопінгу</b> → Німеччина. Там ваша німецька адреса, ваш <b>ID-номер</b> і телефон складу.',
        'Купіть книжку на amazon.de (вкладка «Живу в Європі…», кроки 1–4). На кроці адреси натисніть <b>Add a new delivery address</b>, країна — <b>Germany</b>, і перепишіть адресу складу рядок у рядок, <b>разом з вашим ID</b> — саме так, як її показує NP Shopping. Ім’я й прізвище — латиницею, як у профілі NP Shopping.',
        'Оплатіть замовлення картою. Коли Amazon відправить книжку, відкрийте <b>Your Orders</b> → <b>Track package</b> і скопіюйте трек-номер (номер відправлення).',
        'У NP Shopping натисніть <b>Додати відправлення</b>: вставте трек-номер, напишіть «Книжка» / «Book», ціну й кількість.',
        'Коли книжка приїде на склад, NP Shopping повідомить і покаже вартість доставки. Оплатіть у застосунку й оберіть, де отримати: <b>відділення, поштомат або кур’єр</b>.',
        'Прийде SMS, що посилка чекає. У відділенні назвіть номер телефону або покажіть код із застосунку — і книжка ваша!'
      ]},
      { title: 'Нова пошта (NP Shopping): профілю ще немає', steps: [
        'Встановіть застосунок «Нова пошта» (Android: Google Play, Apple: App Store) і зареєструйтеся номером телефону — прийде SMS-код. Або відкрийте npshopping.com → <b>Зареєструватися</b>.',
        'Відкрийте розділ <b>NP Shopping</b> і заповніть ім’я та прізвище <b>латиницею</b> — так само, як в акаунті Amazon.',
        'Готово. Далі — кроки «Профіль уже є», починаючи з кроку 2.'
      ]},
      { title: 'Meest: профіль уже є', steps: [
        'Відкрийте застосунок Meest Shopping або сайт meest.shopping і увійдіть. Ваш <b>ID-номер</b> — у профілі.',
        'Адресу складу беріть із кабінету Meest: вона може змінюватися. На листопад 2026 склад у Німеччині такий: <b>Meest Germany GmbH, Vor der Struth 1, Halle № 16, 57627 Hachenburg, Rheinland-Pfalz, Deutschland</b>.',
        'Купіть книжку на amazon.de (вкладка «Живу в Європі…», кроки 1–4). Нова адреса: країна <b>Germany</b>; <b>Full name</b> — ваше ім’я й прізвище латиницею <b>і одразу ID</b> (наприклад: <i>Olena Kovalenko 1234567</i>); далі — вулиця, будинок, індекс і місто складу. Якщо поле імені не приймає ID, впишіть його в інший рядок адреси.',
        'Оплатіть. Коли Amazon відправить книжку, відкрийте <b>Your Orders</b> → <b>Track package</b> і скопіюйте трек-номер без пробілів і рисок.',
        'У кабінеті Meest зареєструйте посилку <b>до того, як вона приїде на склад</b>: трек-номер, що всередині («Книжка» / «Book»), ціна.',
        'Коли посилка надійде на склад, створіть заявку на доставку, оберіть, як отримати (<b>відділення Meest, поштомат або кур’єр</b>), і оплатіть доставку.',
        'Отримайте книжку там, де обрали, — Meest повідомить, коли вона на місці.'
      ]},
      { title: 'Meest: профілю ще немає', steps: [
        'Встановіть застосунок Meest Shopping (Android: Google Play, Apple: App Store) або відкрийте meest.shopping → <b>Реєстрація</b>.',
        'Вкажіть ім’я та прізвище <b>латиницею</b> (як в акаунті Amazon), телефон, e-mail і пароль. Підтвердіть кодом із SMS чи листа.',
        'Готово: у профілі з’явиться ваш <b>ID-номер</b>. Далі — кроки «Профіль уже є», починаючи з кроку 2.'
      ]},
      { title: 'Не хочу реєструватися на Amazon: купіть замість мене', steps: [
        'І «Нова пошта», і Meest можуть купити книжку за вас. Ви лише надсилаєте посилання.',
        'Скопіюйте посилання на книжку: кнопка магазину під книжкою в цьому світі → адресний рядок браузера → «Копіювати».',
        'NP Shopping: послуга <b>Personal Buyer</b> (особистий покупець) у кабінеті. Комісія — 10 % від ціни (мінімум $5) і 2 % страховки.',
        'Meest: послуга <b>«Викуп товарів»</b> у кабінеті Meest Shopping. Комісію сервіс покаже до оплати.',
        'Вставте посилання, оберіть вид книжки (м’яка чи тверда) і оплатіть. Далі сервіс усе робить сам, а ви отримуєте книжку у відділенні, поштоматі чи кур’єром.'
      ]}
    ],
    notes: [
      '<b>Податки.</b> Зараз посилки до 150 € в Україну без мита й ПДВ, тож за книжку ви платите лише доставку. Рада ухвалила ПДВ на посилки, але, за повідомленнями преси, він запрацює не раніше 1 липня 2027 року. Точну суму до оплати завжди покаже застосунок перевізника.',
      '<b>Ціна доставки</b> залежить від ваги. Застосунок покаже її до оплати. Наприклад, у NP Shopping на листопад 2026 — $5 за кожні 0,5 кг.'
    ]
  },
  kindle: {
    intro: [
      'Kindle — це електронна книжка. Її читають у безкоштовному застосунку <b>Amazon Kindle</b> на телефоні, планшеті чи комп’ютері. Kindle-видання є в англійських книжок: <i>WindSwept Journeys</i>, <i>Nothing to Do but Live</i> і <i>Daily Horoscope 2027</i>. Українських Kindle-видань немає: KDP не приймає українську для електронних книжок.'
    ],
    parts: [
      { title: 'Купити й читати Kindle', steps: [
        'Встановіть безкоштовний застосунок <b>Amazon Kindle</b> (Google Play або App Store).',
        'Відкрийте сторінку книжки кнопкою <b>Kindle</b> у цьому світі — у браузері, а не в застосунку.',
        'Увійдіть в Amazon або створіть акаунт (вкладка «Живу в Європі…», розділ «Акаунта Amazon ще немає»).',
        'Оберіть <b>Kindle</b> і натисніть <b>Buy now with 1-Click</b> (купити одним кліком). Якщо Amazon попросить, додайте картку.',
        'Відкрийте застосунок Kindle й увійдіть тим самим акаунтом. Книжка вже чекає в <b>Library</b> (бібліотека).'
      ]}
    ],
    notes: [
      'На iPhone та iPad купити всередині застосунку Kindle не вийде: купіть у браузері Safari, і книжка сама з’явиться в застосунку.',
      'Kindle-книжку не можна подарувати людині з іншої країни. Для подарунка беріть паперову.'
    ]
  },
  help: {
    parts: [
      { title: 'Якщо щось не виходить', steps: [
        '<b>Картку не приймає.</b> У застосунку банку дозвольте оплату в інтернеті й за кордоном. Або спробуйте іншу картку.',
        '<b>Amazon пише, що не доставляє за вашою адресою.</b> Якщо ви в Україні, вкажіть адресу складу NP Shopping або Meest (вкладка «Живу в Україні»).',
        '<b>Не приходить код.</b> Перевірте номер із кодом країни й папку «Спам», потім натисніть <b>Resend code</b>.',
        '<b>Де трек-номер?</b> <b>Your Orders</b> → потрібне замовлення → <b>Track package</b>.',
        '<b>Сайт німецькою.</b> Угорі натисніть прапорець <b>DE</b> → <b>English</b> → <b>Save Changes</b>.'
      ]}
    ]
  }
},
en: {
  title: 'How to buy the book',
  lead: 'It’s easier than it looks: ten minutes, and the book is on its way to you. Pick your case.',
  tabs: [
    { id: 'world', label: 'I live in the US, UK, Canada or EU' },
    { id: 'kindle', label: 'Kindle eBook' },
    { id: 'ua', label: 'Shipping to Ukraine' },
    { id: 'help', label: 'If something goes wrong' }
  ],
  world: {
    intro: [
      'Where to buy: <b>US and Canada — amazon.com</b>, UK — amazon.co.uk, <b>EU — amazon.de</b>. The buttons under each book in this world take you straight there.',
      'Tip: amazon.de can be switched to English. At the top of the page, tap the <b>DE</b> flag → choose <b>English</b> → <b>Save Changes</b>.'
    ],
    parts: [
      { title: 'I already have an Amazon account', steps: [
        'Tap a store button under the book in this world. The book’s page opens.',
        'Under the title, choose the format: <b>Paperback</b>, <b>Hardcover</b> or <b>Kindle</b>.',
        'Tap <b>Add to Cart</b> (<b>Add to Basket</b> on amazon.de and amazon.co.uk) or <b>Buy Now</b>.',
        'Tap <b>Proceed to checkout</b> and sign in with your email or phone and password.',
        'Check the delivery address. To add one, tap <b>Add a new address</b>, fill in your name, phone, street, postcode and city, then <b>Use this address</b>.',
        'Payment: pick a card or tap <b>Add a credit or debit card</b>. Your bank may ask you to confirm in its app. That’s normal.',
        'Review and tap <b>Place your order</b> (<b>Buy now</b> on amazon.de). Done! A confirmation email is on its way.',
        'To see where the book is, go to <b>Your Orders</b> → <b>Track package</b>.'
      ]},
      { title: 'I don’t have an Amazon account yet', steps: [
        'Open the book’s page with a button in this world.',
        'At the top right, tap <b>Hello, sign in · Account &amp; Lists</b>. On a phone, it’s the little person icon.',
        'Under the yellow button, choose <b>Start here</b> (or <b>Create account</b>).',
        'Enter <b>Your name</b>, your <b>mobile number or email</b>, and a <b>password</b> of at least 6 characters. Write the password down!',
        'Tap <b>Continue</b>. Enter the code from the text or email → <b>Create your Amazon account</b>.',
        'Now follow “I already have an Amazon account” from step 2. Amazon asks for your address and card once and remembers them.'
      ]}
    ]
  },
  kindle: {
    intro: ['A Kindle eBook is read in the free <b>Amazon Kindle</b> app on a phone, tablet or computer. <i>WindSwept Journeys</i>, <i>Nothing to Do but Live</i> and <i>Daily Horoscope 2027</i> have Kindle editions.'],
    parts: [
      { title: 'Buy and read on Kindle', steps: [
        'Install the free <b>Amazon Kindle</b> app (Google Play or App Store).',
        'Open the book’s page with the <b>Kindle</b> button in this world, in your browser, not in the app.',
        'Sign in to Amazon, or create an account.',
        'Choose <b>Kindle</b> and tap <b>Buy now with 1-Click</b>. Add a card if Amazon asks.',
        'Open the Kindle app and sign in with the same account. The book is waiting in your <b>Library</b>.'
      ]}
    ],
    notes: [
      'On iPhone and iPad, you can’t buy inside the Kindle app. Buy in Safari, and the book appears in the app on its own.',
      'Kindle books can’t be gifted to someone in another country. Give the paperback instead.'
    ]
  },
  ua: {
    intro: ['Amazon may not ship to Ukraine directly. Ukrainian carriers <b>Nova Poshta (NP Shopping)</b> and <b>Meest</b> give you the address of their warehouse in Germany. Amazon delivers the book there, and they bring it to a branch, a parcel locker or the door in Ukraine. Full step-by-step instructions are on the Ukrainian version of this page (tap “Українською” below).'],
    parts: [
      { title: 'In short', steps: [
        'Register in the NP Shopping or Meest Shopping app with your name in Latin letters.',
        'Copy your German warehouse address and personal ID from the app.',
        'Buy the book on amazon.de with that address, including your ID.',
        'Register the parcel’s tracking number in the app, pay for delivery when the app asks, and pick the book up in Ukraine.',
        'Don’t want an Amazon account? Both carriers can buy it for you: NP Shopping “Personal Buyer” or Meest “buyout”. Just send them the link.'
      ]}
    ]
  },
  help: {
    parts: [
      { title: 'If something goes wrong', steps: [
        '<b>Card declined?</b> Allow online and international payments in your banking app, or try another card.',
        '<b>No code arriving?</b> Check the country code and your spam folder, then tap <b>Resend code</b>.',
        '<b>Where is my tracking number?</b> <b>Your Orders</b> → your order → <b>Track package</b>.'
      ]}
    ]
  }
}
};
