// Demo tour steps. Each step goes to a page, finds one thing on screen,
// highlights it and explains it (spoken aloud in Tamil or English).
// find: list of finders, the first one visible on screen is used.
//   sel  – CSS selector (default: buttons, links, headings, inputs)
//   text – the element text must contain one of these
//   closest – highlight this ancestor instead (e.g. the whole card)
// admin: true – only shown to the President / Admin.

const B = 'button, a';
const H = 'h1, h2, h3';

export const TOUR_STEPS = [
  // ---------- Welcome & top bar ----------
  {
    route: '/app/home',
    find: [{ sel: 'main h1' }],
    ta: {
      title: 'வணக்கம்! வீரன் வயல் டெமோ',
      text: 'வணக்கம்! இது வீரன் வயல் ஊர் இணையதளம். இந்த டெமோவில் ஒவ்வொரு பொத்தானும் என்ன செய்யும், புதிய தகவலை எப்படிச் சேர்ப்பது என்று படிப்படியாகச் சொல்கிறேன். அடுத்தது செல்ல "அடுத்து" அழுத்தவும், நிறுத்த "இடைநிறுத்து" அழுத்தவும்.',
    },
    en: {
      title: 'Welcome to the Veeran Vayal demo',
      text: 'Welcome! This is the Veeran Vayal village website. In this demo I will explain, step by step, what every button does and how to add new information. Press Next to move on, or Pause to stop.',
    },
  },
  {
    route: '/app/home',
    find: [{ sel: '[data-tour="brand"]' }, { sel: 'aside a[href="#/app/home"]' }],
    ta: {
      title: 'மேல் பட்டை – ஊர் பெயர்',
      text: 'மேலே உள்ள ஊர் சின்னம் மற்றும் பெயரை அழுத்தினால் எப்போதும் முகப்புப் பக்கத்துக்குத் திரும்பி வரலாம்.',
    },
    en: {
      title: 'Top bar – Village name',
      text: 'The village logo and name at the top always take you back to the Home page.',
    },
  },
  {
    route: '/app/home',
    find: [{ sel: '[data-tour="lang"]' }],
    ta: {
      title: 'மொழி – தமிழ் / English',
      text: 'இங்கே "தமிழ்" அழுத்தினால் முழு இணையதளமும் தமிழில் வரும். "English" அழுத்தினால் ஆங்கிலத்தில் வரும். நீங்கள் தேர்வு செய்த மொழி நினைவில் வைக்கப்படும்.',
    },
    en: {
      title: 'Language – Tamil / English',
      text: 'Press Tamil to see the whole website in Tamil, or English to see it in English. Your choice is remembered.',
    },
  },
  {
    route: '/app/home',
    find: [{ sel: '[data-tour="help"]' }],
    ta: {
      title: 'உதவி பொத்தான்',
      text: 'எந்தப் பக்கத்திலும் சந்தேகம் இருந்தால் "உதவி" அழுத்தவும். அந்தப் பக்கத்தை எப்படிப் பயன்படுத்துவது என்று ஒன்று, இரண்டு, மூன்று என்று படிகளாகக் காட்டும்.',
    },
    en: {
      title: 'Help button',
      text: 'If you are unsure on any page, press Help. It shows simple numbered steps on how to use that page.',
    },
  },
  {
    route: '/app/home',
    find: [{ sel: '[data-tour="tour"]' }],
    ta: {
      title: 'டெமோ பொத்தான்',
      text: 'இந்த டெமோவை மீண்டும் பார்க்க வேண்டுமென்றால் எப்போது வேண்டுமானாலும் இந்த "டெமோ" பொத்தானை அழுத்தலாம்.',
    },
    en: {
      title: 'Demo button',
      text: 'You can watch this demo again at any time by pressing this Demo button.',
    },
  },
  {
    route: '/app/home',
    find: [{ sel: '[data-tour="nav"]' }],
    ta: {
      title: 'பட்டியல் – எல்லா பகுதிகளும்',
      text: 'இது முக்கிய பட்டியல். முகப்பு, நிர்வாகிகள், வரவு செலவு, குத்தகை, கோவில் மற்றும் திருவிழா, கூட்டங்கள், படங்கள், அறிவிப்புகள், அறிக்கைகள் என ஒன்பது பகுதிகள் உள்ளன. கைபேசியில் கீழே உள்ள பட்டையில் முக்கியமானவை இருக்கும்; மீதி எல்லாம் "பட்டியல்" பொத்தானில் இருக்கும்.',
    },
    en: {
      title: 'Menu – all sections',
      text: 'This is the main menu. There are nine sections: Home, Committee, Income and Expense, Lease, Temple and Festival, Meetings, Gallery, Notices and Reports. On a mobile phone the main ones are in the bar at the bottom, and everything else is under the Menu button.',
    },
  },
  {
    route: '/app/home',
    group: 'drawer',
    open: [{ sel: '[data-tour="menu"]' }],
    close: [{ sel: '[data-tour="drawer-close"]' }],
    find: [{ sel: '[data-tour="textsize"]' }],
    ta: {
      title: 'எழுத்து அளவு',
      text: 'எழுத்து சின்னதாகத் தெரிந்தால், பட்டியலில் உள்ள "எழுத்து அளவு" பகுதியில் "அ பிளஸ் பிளஸ்" அழுத்தவும். முழு இணையதளமும் பெரிய எழுத்தில் தெரியும்.',
    },
    en: {
      title: 'Text size',
      text: 'If the letters look small, open the menu and press the largest A under Text size. The whole website will show bigger letters.',
    },
  },

  // ---------- Home ----------
  {
    route: '/app/home',
    find: [{ sel: H + ', div', text: ['தற்போதைய கையிருப்பு', 'Current Balance'], closest: '.rounded-xl' }],
    ta: {
      title: 'முகப்பு – ஊர் கையிருப்பு',
      text: 'இது ஊரின் தற்போதைய கையிருப்பு. ஆரம்ப இருப்பு, மொத்த வரவு இரண்டையும் கூட்டி, மொத்த செலவைக் கழித்து தானாகக் கணக்கிடப்படுகிறது. நீங்கள் கணக்கு போட வேண்டியதில்லை.',
    },
    en: {
      title: 'Home – Village balance',
      text: 'This is the current village balance. It is calculated automatically: opening balance plus total income, minus total expenses. You never need to calculate it yourself.',
    },
  },
  {
    route: '/app/home',
    find: [{ sel: 'div', text: ['மொத்த வரவு', 'Total Income'], closest: '.rounded-xl' }],
    ta: {
      title: 'மொத்த வரவு, மொத்த செலவு',
      text: 'பச்சை அட்டையில் இதுவரை வந்த மொத்த பணம், சிவப்பு அட்டையில் இதுவரை செலவான மொத்த பணம் தெரியும்.',
    },
    en: {
      title: 'Total income and expenses',
      text: 'The green card shows all money received so far, and the red card shows all money spent so far.',
    },
  },
  {
    route: '/app/home',
    admin: true,
    find: [{ sel: B, text: ['வரவு எழுது', 'Add Income'] }],
    ta: {
      title: 'வரவு எழுது – பணம் வந்தால்',
      text: 'ஊருக்கு பணம் வந்தால் இந்த பச்சை பொத்தானை அழுத்தவும். இப்போது நானே இதை அழுத்தி, திறக்கும் படிவத்தை ஒவ்வொன்றாகக் காட்டுகிறேன்.',
    },
    en: {
      title: 'Add Income – when money comes in',
      text: 'When money comes in to the village, press this green button. I will now press it for you and show the form that opens, one part at a time.',
    },
  },
  {
    route: '/app/home',
    admin: true,
    group: 'income-form',
    open: [{ sel: B, text: ['வரவு எழுது', 'Add Income'] }],
    close: [{ sel: '[data-tour="modal-close"]' }],
    find: [{ sel: '[role="radiogroup"]', closest: '.space-y-1\\.5' }],
    ta: {
      title: 'படி 1 – பணம் எதற்காக?',
      text: 'இதுதான் வரவு படிவம். முதலில் பணம் எதற்காக வந்தது என்று தேர்வு செய்யவும். குடும்ப வரி, நன்கொடை, குத்தகை வருமானம், கோவில் வரவு என்று படத்துடன் பெட்டிகள் உள்ளன. சரியான பெட்டியைத் தொட்டால் அதில் சரி குறி வரும்.',
    },
    en: {
      title: 'Step 1 – What is it for?',
      text: 'This is the income form. First choose what the money is for. There are picture boxes for family tax, donations, lease income and temple income. Tap the right box and a tick mark appears on it.',
    },
  },
  {
    route: '/app/home',
    admin: true,
    group: 'income-form',
    open: [{ sel: B, text: ['வரவு எழுது', 'Add Income'] }],
    close: [{ sel: '[data-tour="modal-close"]' }],
    find: [{ sel: '#entry-amount', closest: '.space-y-1\\.5' }],
    ta: {
      title: 'படி 2 – தொகை',
      text: 'இங்கே வந்த பணத்தின் தொகையை எண்ணில் எழுதவும். உதாரணமாக ஐந்தாயிரம் என்றால் 5000 என்று எழுதவும். கீழே ரூபாய் குறியுடன் சரியாகக் காட்டும்.',
    },
    en: {
      title: 'Step 2 – Amount',
      text: 'Type the amount received here in numbers. For example, for five thousand type 5000. It is shown below with the rupee sign so you can check it.',
    },
  },
  {
    route: '/app/home',
    admin: true,
    group: 'income-form',
    open: [{ sel: B, text: ['வரவு எழுது', 'Add Income'] }],
    close: [{ sel: '[data-tour="modal-close"]' }],
    find: [{ sel: '#entry-person', closest: '.space-y-1\\.5' }],
    ta: {
      title: 'படி 3 – யாரிடம் பெற்றது?',
      text: 'பணம் யாரிடமிருந்து வந்தது என்று பெயர் எழுதவும். உதாரணமாக குடும்பத் தலைவர் பெயர் அல்லது குத்தகைதாரர் பெயர்.',
    },
    en: {
      title: 'Step 3 – Received from',
      text: 'Write the name of the person the money came from, for example the family head or the lessee.',
    },
  },
  {
    route: '/app/home',
    admin: true,
    group: 'income-form',
    open: [{ sel: B, text: ['வரவு எழுது', 'Add Income'] }],
    close: [{ sel: '[data-tour="modal-close"]' }],
    find: [{ sel: '#entry-date', closest: '.space-y-1\\.5' }],
    ta: {
      title: 'படி 4 – தேதி',
      text: 'தேதி தானாக இன்றைய தேதியாக வரும். பழைய நாளில் வந்த பணம் என்றால் மட்டும் இதை அழுத்தி தேதியை மாற்றவும்.',
    },
    en: {
      title: 'Step 4 – Date',
      text: 'The date is filled with today automatically. Only if the money came on an earlier day, press it and change the date.',
    },
  },
  {
    route: '/app/home',
    admin: true,
    group: 'income-form',
    open: [{ sel: B, text: ['வரவு எழுது', 'Add Income'] }],
    close: [{ sel: '[data-tour="modal-close"]' }],
    find: [{ sel: '#entry-desc', closest: '.space-y-1\\.5' }],
    ta: {
      title: 'படி 5 – விவரம் (விருப்பம்)',
      text: 'ஏதாவது குறிப்பு இருந்தால் இங்கே எழுதலாம். இது கட்டாயம் இல்லை, காலியாகவும் விடலாம்.',
    },
    en: {
      title: 'Step 5 – Note (optional)',
      text: 'You can write a short note here if needed. It is not required and can be left empty.',
    },
  },
  {
    route: '/app/home',
    admin: true,
    group: 'income-form',
    open: [{ sel: B, text: ['வரவு எழுது', 'Add Income'] }],
    close: [{ sel: '[data-tour="modal-close"]' }],
    find: [{ sel: '[role="dialog"] button', text: ['படம் சேர்', 'Add Photo'] }],
    ta: {
      title: 'படி 6 – ரசீது படம் (விருப்பம்)',
      text: 'ரசீது இருந்தால் "படம் சேர்" அழுத்தவும். கைபேசியில் கேமரா திறக்கும், படம் எடுக்கலாம். அல்லது முன்பே எடுத்த படத்தைத் தேர்வு செய்யலாம்.',
    },
    en: {
      title: 'Step 6 – Receipt photo (optional)',
      text: 'If you have a receipt, press Add Photo. On a phone the camera opens so you can take a picture, or you can choose a photo you already took.',
    },
  },
  {
    route: '/app/home',
    admin: true,
    group: 'income-form',
    open: [{ sel: B, text: ['வரவு எழுது', 'Add Income'] }],
    close: [{ sel: '[data-tour="modal-close"]' }],
    find: [{ sel: '[role="dialog"] button[type="submit"]' }],
    ta: {
      title: 'படி 7 – சேமி',
      text: 'எல்லாம் எழுதிய பிறகு இந்த "சேமி" பொத்தானை அழுத்தவும். "சரியாக உள்ளதா?" என்று சுருக்கமாகக் காட்டும். சரி என்றால் "ஆம், சேமி" அழுத்தவும். உடனே கையிருப்பு தானாக மாறும். வேண்டாம் என்றால் "வேண்டாம்" அழுத்தி படிவத்தை மூடலாம்.',
    },
    en: {
      title: 'Step 7 – Save',
      text: 'After filling everything, press this Save button. It shows a short summary and asks "Is this correct?". If it is right, press "Yes, Save" and the balance updates immediately. Press Cancel to close the form without saving.',
    },
  },
  {
    route: '/app/home',
    admin: true,
    find: [{ sel: B, text: ['செலவு எழுது', 'Add Expense'] }],
    ta: {
      title: 'செலவு எழுது – பணம் செலவானால்',
      text: 'பணம் செலவானால் இந்த சிவப்பு பொத்தானை அழுத்தவும். இப்போது பார்த்த அதே படிவம் தான் திறக்கும். குடிநீர், தெரு விளக்கு, சாலை என்று செலவு வகையைத் தொட்டு, தொகையும் யாருக்குக் கொடுத்தது என்றும் எழுதவும். பில் படத்தையும் சேர்க்கலாம். தவறு இருந்தால் "திருத்து" அழுத்தி மாற்றலாம்.',
    },
    en: {
      title: 'Add Expense – when money is spent',
      text: 'When money is spent, press this red button. The same form you just saw opens. Tap the type of expense, such as drinking water, street lights or road, then type the amount and who it was paid to. You can add the bill photo too. If something is wrong, press Change and correct it.',
    },
  },
  {
    route: '/app/home',
    admin: true,
    find: [{ sel: B, text: ['அறிவிப்பு சேர்', 'Add Notice'] }],
    ta: {
      title: 'அறிவிப்பு சேர்',
      text: 'ஊர் மக்களுக்கு ஒரு செய்தி சொல்ல வேண்டுமென்றால் இதை அழுத்தவும். தலைப்பு, வகை, தேதி, விவரம் எழுதி சேமிக்கவும். அது அறிவிப்பு பலகையிலும் பொதுப் பக்கத்திலும் தெரியும்.',
    },
    en: {
      title: 'Add Notice',
      text: 'To tell the villagers something, press this. Write the title, type, date and details, then save. It appears on the notice board and on the public page.',
    },
  },
  {
    route: '/app/home',
    admin: true,
    find: [{ sel: B, text: ['கூட்டம் சேர்', 'Add Meeting'] }],
    ta: {
      title: 'கூட்டம் சேர்',
      text: 'அடுத்த ஊர் கூட்டத்தை அறிவிக்க இதை அழுத்தவும். கூட்டத்தின் பெயர், தேதி, இடம், நோக்கம் எழுதவும். கூட்டம் முடிந்த பிறகு அதே கூட்டத்தைத் திருத்தி முடிவுகளை எழுதலாம்.',
    },
    en: {
      title: 'Add Meeting',
      text: 'Press this to announce the next village meeting. Write the meeting name, date, place and purpose. After the meeting you can edit it and write down the decisions.',
    },
  },
  {
    route: '/app/home',
    find: [{ sel: H, text: ['சமீபத்திய 5 பதிவுகள்', 'Last 5 Entries'], closest: 'div.space-y-3' }],
    admin: true,
    ta: {
      title: 'சமீபத்திய 5 பதிவுகள்',
      text: 'கடைசியாக எழுதிய ஐந்து வரவு செலவுகள் இங்கே தெரியும். "பில்" அழுத்தினால் பில் படம் பெரிதாகத் தெரியும். எல்லா பதிவுகளையும் பார்க்க "அனைத்தும் பார்" அழுத்தவும்.',
    },
    en: {
      title: 'Last 5 entries',
      text: 'The last five income and expense entries are shown here. Press Bill to see the bill photo in large size. Press View All to see every entry.',
    },
  },
  {
    route: '/app/home',
    admin: true,
    group: 'more',
    open: [{ sel: 'summary', text: ['மேலும் விருப்பங்கள்', 'More options'] }],
    close: [{ sel: 'details[open] > summary' }],
    find: [{ sel: 'details[open]' }],
    ta: {
      title: 'மேலும் விருப்பங்கள்',
      text: 'இதைத் திறந்தால் இரண்டு பொத்தான்கள் வரும். ஒன்று, ஊர் அறிமுகம், வரலாறு, ஆரம்ப இருப்பு ஆகியவற்றைத் திருத்த. இரண்டு, மாதிரி தகவல்களை மீண்டும் பழைய நிலைக்குக் கொண்டு வர. இவை அடிக்கடி தேவைப்படாது.',
    },
    en: {
      title: 'More options',
      text: 'Open this to see two buttons: one to edit the village introduction, history and opening balance, and one to reset the sample data. These are rarely needed.',
    },
  },
  {
    route: '/app/home',
    find: [{ sel: H, text: ['எதிர்வரும் நிகழ்வுகள்', 'Upcoming Events'], closest: 'section' }],
    ta: {
      title: 'வரப்போகும் நிகழ்வுகள்',
      text: 'வரப்போகும் திருவிழாக்களும் கூட்டங்களும் தேதியுடன் இங்கே தெரியும். ஒன்றை அழுத்தினால் அதன் முழு விவரம் திறக்கும்.',
    },
    en: {
      title: 'Upcoming events',
      text: 'Upcoming festivals and meetings are shown here with their dates. Press one to open its full details.',
    },
  },

  // ---------- Accounts ----------
  {
    route: '/app/accounts',
    find: [{ sel: 'main h1' }],
    ta: {
      title: 'வரவு செலவு பக்கம்',
      text: 'இது மிக முக்கியமான பக்கம். ஊரின் எல்லா வரவு செலவுகளும் தேதி வாரியாக இங்கே உள்ளன. மேலே ஆரம்ப இருப்பு, மொத்த வரவு, மொத்த செலவு, கையிருப்பு அட்டைகள் தெரியும்.',
    },
    en: {
      title: 'Income & Expense page',
      text: 'This is the most important page. Every village income and expense is listed here by date. The cards at the top show the opening balance, total income, total expenses and the balance.',
    },
  },
  {
    route: '/app/accounts',
    admin: true,
    find: [{ sel: 'main ' + 'button', text: ['வரவு சேர்', 'Add Income'] }],
    ta: {
      title: 'இங்கிருந்தும் சேர்க்கலாம்',
      text: 'இந்தப் பக்கத்திலிருந்தும் "வரவு சேர்" அல்லது "செலவு சேர்" அழுத்தி புதிய பதிவு சேர்க்கலாம். முகப்பில் உள்ள அதே படிவம் தான் திறக்கும்.',
    },
    en: {
      title: 'You can add from here too',
      text: 'You can also press Add Income or Add Expense on this page to add a new entry. The same form as on the Home page opens.',
    },
  },
  {
    route: '/app/accounts',
    find: [{ sel: 'main input' }],
    ta: {
      title: 'தேடல்',
      text: 'ஒரு பெயர், கடை, அல்லது தொகையை இங்கே எழுதினால் அந்தப் பதிவுகள் மட்டும் தெரியும். உதாரணமாக "விளக்கு" என்று எழுதினால் விளக்கு செலவுகள் மட்டும் வரும்.',
    },
    en: {
      title: 'Search',
      text: 'Type a name, shop or amount here and only those entries are shown. For example, type "light" to see only the street light expenses.',
    },
  },
  {
    route: '/app/accounts',
    find: [{ sel: 'main select' }],
    ta: {
      title: 'ஆண்டு மற்றும் வகை வடிகட்டி',
      text: 'இங்கே ஒரு ஆண்டைத் தேர்வு செய்தால் அந்த ஆண்டின் கணக்கு மட்டும் வரும். பக்கத்தில் உள்ள "அனைத்தும்", "வரவு", "செலவு" பொத்தான்களால் வரவு மட்டும் அல்லது செலவு மட்டும் பார்க்கலாம்.',
    },
    en: {
      title: 'Year and type filter',
      text: 'Choose a year here to see only that year. Use the All, Income and Expense buttons next to it to see only income or only expenses.',
    },
  },
  {
    route: '/app/accounts',
    find: [{ sel: 'main button', text: ['பார் / View', 'பார்', 'View'] }],
    ta: {
      title: 'பார், திருத்து, நீக்கு',
      text: 'ஒவ்வொரு பதிவின் அருகிலும் மூன்று பொத்தான்கள் உள்ளன. "பார்" அழுத்தினால் முழு விவரமும் பில் படமும் தெரியும். "திருத்து" அழுத்தி தவறை மாற்றலாம். "நீக்கு" அழுத்தினால் உறுதி செய்யக் கேட்கும்; "ஆம்" சொன்னால் மட்டுமே நீக்கப்படும்.',
    },
    en: {
      title: 'View, Edit, Delete',
      text: 'Each entry has three buttons. View shows all details and the bill photo. Edit lets you correct a mistake. Delete asks you to confirm first, and only deletes when you say Yes.',
    },
  },
  {
    route: '/app/accounts',
    find: [{ sel: 'main button', text: ['மேலும் காட்டு', 'Show more'] }],
    ta: {
      title: 'மேலும் காட்டு',
      text: 'பக்கம் நீளமாகாமல் இருக்க முதலில் சில பதிவுகள் மட்டும் தெரியும். பழைய பதிவுகளைப் பார்க்க கீழே உள்ள "மேலும் காட்டு" அழுத்தவும்.',
    },
    en: {
      title: 'Show more',
      text: 'Only a few entries are shown first so the page stays short. Press Show more at the bottom to see older entries.',
    },
  },

  // ---------- Lease ----------
  {
    route: '/app/lease',
    find: [{ sel: 'main h1' }],
    ta: {
      title: 'குத்தகை பக்கம்',
      text: 'பெரிய குளம், சின்ன குளம், கடைகள், பொது நிலம் போன்ற ஊர் சொத்துகளின் குத்தகை விவரங்கள் இங்கே உள்ளன. ஒவ்வொரு அட்டையிலும் குத்தகைதாரர் பெயர், குத்தகைத் தொகை, செலுத்திய தொகை, மீதி தொகை தெரியும்.',
    },
    en: {
      title: 'Lease page',
      text: 'Lease details for village property such as the big pond, small pond, shops and public land are here. Each card shows the lessee name, lease amount, amount paid and balance due.',
    },
  },
  {
    route: '/app/lease',
    admin: true,
    find: [{ sel: 'main button', text: ['குத்தகை சேர்', 'Add Lease'] }],
    ta: {
      title: 'குத்தகை சேர்',
      text: 'புதிய குத்தகை எழுத இதை அழுத்தவும். இடத்தின் பெயர், குத்தகைதாரர் பெயர், ஆண்டு, குத்தகைத் தொகை, இதுவரை செலுத்திய தொகை எழுதவும். மீதி தொகை தானாகக் கணக்கிடப்படும். ஒப்பந்தப் படம் இருந்தால் சேர்க்கலாம்.',
    },
    en: {
      title: 'Add Lease',
      text: 'Press this to write a new lease. Enter the property name, lessee name, year, lease amount and the amount paid so far. The balance is calculated automatically. You can add a photo of the agreement.',
    },
  },
  {
    route: '/app/lease',
    find: [{ sel: 'main button', text: ['விவரம்', 'Details'] }],
    ta: {
      title: 'முழு குத்தகை விவரம்',
      text: 'ஒரு இடத்தின் பழைய ஆண்டு குத்தகைகளையும் பார்க்க "விவரம்" அழுத்தவும். "திருத்து" அழுத்தி பணம் செலுத்திய தொகையை புதுப்பிக்கலாம்.',
    },
    en: {
      title: 'Full lease history',
      text: 'Press Details to see the leases of earlier years for that place. Press Edit to update the amount paid.',
    },
  },

  // ---------- Temples ----------
  {
    route: '/app/temples',
    find: [{ sel: 'main h1' }],
    ta: {
      title: 'கோவில் மற்றும் திருவிழா',
      text: 'ஊர் கோவில்கள் இங்கே உள்ளன. கோவில் கணக்கு ஊர் பொதுக் கணக்கிலிருந்து தனியாக வைக்கப்படுகிறது.',
    },
    en: {
      title: 'Temple & Festival',
      text: 'The village temples are listed here. Temple accounts are kept separate from the village public accounts.',
    },
  },
  {
    route: '/app/temples',
    admin: true,
    find: [{ sel: 'main button', text: ['கோவில் சேர்', 'Add Temple'] }],
    ta: {
      title: 'கோவில் சேர்',
      text: 'புதிய கோவில் சேர்க்க இதை அழுத்தவும். கோவில் பெயர், பூஜை நேரம், விவரம், படம் சேர்த்து சேமிக்கவும்.',
    },
    en: {
      title: 'Add Temple',
      text: 'Press this to add a new temple. Enter the temple name, pooja timings, a description and a photo, then save.',
    },
  },
  {
    route: '/app/temples',
    find: [{ sel: 'main a', text: ['பார் & கணக்குகள்', 'View Temple'] }],
    ta: {
      title: 'கோவிலைத் திற',
      text: 'ஒரு கோவிலின் கணக்கையும் திருவிழாக்களையும் பார்க்க இதை அழுத்தவும்.',
    },
    en: {
      title: 'Open a temple',
      text: 'Press this to see a temple’s accounts and festivals.',
    },
  },
  {
    route: '/app/temples/temple-1',
    find: [{ sel: H, text: ['கோவில் வரவு செலவு', 'Temple Accounts'] }],
    ta: {
      title: 'கோவில் கணக்கு',
      text: 'இங்கே கோவிலின் உண்டியல் வரவு, பூஜை செலவு போன்றவற்றை "பிளஸ் வரவு", "பிளஸ் செலவு" பொத்தான்களை அழுத்தி எழுதலாம். கோவில் கையிருப்பும் தானாகக் கணக்கிடப்படும்.',
    },
    en: {
      title: 'Temple accounts',
      text: 'Here you can record temple hundi income and pooja expenses with Add Income and Add Expense. The temple balance is calculated automatically.',
    },
  },
  {
    route: '/app/temples/temple-1',
    find: [{ sel: 'main button', text: ['திருவிழா சேர்', 'Add Festival'] }, { sel: H, text: ['திருவிழாக்கள்', 'Festivals'] }],
    ta: {
      title: 'திருவிழா சேர்',
      text: 'புதிய திருவிழா சேர்க்க இதை அழுத்தவும். ஒவ்வொரு திருவிழாவுக்கும் தனி வரவு செலவு கணக்கு உண்டு. திருவிழா அட்டையில் உள்ள "பிளஸ் வரவு", "பிளஸ் செலவு" அழுத்தி அந்தத் திருவிழாவின் கணக்கை எழுதலாம்.',
    },
    en: {
      title: 'Add Festival',
      text: 'Press this to add a new festival. Every festival has its own income and expense account. Use the plus Income and plus Expense buttons on the festival card to record its accounts.',
    },
  },

  // ---------- Committee ----------
  {
    route: '/app/committee',
    find: [{ sel: 'main h1' }],
    ta: {
      title: 'நிர்வாகிகள்',
      text: 'ஊர் நிர்வாகக் குழு உறுப்பினர்கள் – தலைவர், துணைத் தலைவர், செயலாளர், பொருளாளர், உறுப்பினர்கள் – படம் மற்றும் தொலைபேசி எண்ணுடன் இங்கே உள்ளனர். எண்ணை அழுத்தினால் நேரடியாக அழைக்கலாம்.',
    },
    en: {
      title: 'Committee',
      text: 'The village committee – president, vice president, secretary, treasurer and members – is shown here with photos and phone numbers. Press a number to call directly.',
    },
  },
  {
    route: '/app/committee',
    admin: true,
    find: [{ sel: 'main button', text: ['உறுப்பினர் சேர்', 'Add Member'] }],
    ta: {
      title: 'உறுப்பினர் சேர்',
      text: 'புதிய உறுப்பினர் சேர்க்க இதை அழுத்தவும். பெயர், பதவி, தொலைபேசி எண், படம் சேர்க்கவும். ஒவ்வொரு உறுப்பினர் அட்டையிலும் "திருத்து", "நீக்கு" பொத்தான்கள் உள்ளன.',
    },
    en: {
      title: 'Add Member',
      text: 'Press this to add a new member. Enter the name, position, phone number and a photo. Every member card also has Edit and Delete buttons.',
    },
  },

  // ---------- Meetings ----------
  {
    route: '/app/meetings',
    find: [{ sel: H, text: ['எதிர்வரும் கூட்டங்கள்', 'Upcoming Meetings'] }],
    ta: {
      title: 'கூட்டங்கள்',
      text: 'மேலே வரப்போகும் கூட்டங்கள், கீழே நடந்து முடிந்த கூட்டங்கள் அவற்றின் முடிவுகளுடன் தெரியும். கூட்டப் படம் இருந்தால் "படம் பார்" அழுத்திப் பார்க்கலாம்.',
    },
    en: {
      title: 'Meetings',
      text: 'Upcoming meetings are at the top, and past meetings with their decisions are below. If a meeting has a photo, press View Photo to see it.',
    },
  },
  {
    route: '/app/meetings',
    admin: true,
    find: [{ sel: 'main button', text: ['கூட்டம் சேர்', 'Add Meeting'] }],
    ta: {
      title: 'கூட்டம் சேர் மற்றும் முடிவுகள்',
      text: 'புதிய கூட்டம் சேர்க்க இதை அழுத்தவும். கூட்டம் முடிந்ததும் அந்தக் கூட்டத்தில் "திருத்து" அழுத்தி, எடுத்த முடிவுகளை ஒவ்வொன்றும் ஒரு வரியாக எழுதவும்.',
    },
    en: {
      title: 'Add Meeting and decisions',
      text: 'Press this to add a new meeting. After the meeting, press Edit on it and write each decision on its own line.',
    },
  },

  // ---------- Gallery ----------
  {
    route: '/app/gallery',
    find: [{ sel: 'main button', text: ['படங்கள்', 'Photos'] }],
    ta: {
      title: 'படங்கள் மற்றும் வரைபடம்',
      text: 'இந்தப் பக்கத்தில் இரண்டு பகுதிகள் உள்ளன. "படங்கள்" பகுதியில் ஊர் படங்கள் ஆண்டு வாரியாக உள்ளன. கிராமம், கோவில், திருவிழா, வளர்ச்சிப் பணி என்று வகை பொத்தான்களை அழுத்தி பிரித்துப் பார்க்கலாம். படத்தை அழுத்தினால் பெரிதாகத் தெரியும்.',
    },
    en: {
      title: 'Gallery & Map',
      text: 'This page has two parts. Photos shows village photos by year. Use the Village, Temple, Festival and Development buttons to filter them. Press a photo to see it large.',
    },
  },
  {
    route: '/app/gallery',
    admin: true,
    find: [{ sel: 'main button', text: ['படம் சேர்', 'Add Photo'] }],
    ta: {
      title: 'படம் சேர்',
      text: 'புதிய படம் சேர்க்க இதை அழுத்தவும். கைபேசியில் கேமராவில் எடுக்கலாம் அல்லது சேமித்த படத்தைத் தேர்வு செய்யலாம். தலைப்பு, வகை, ஆண்டு எழுதி சேமிக்கவும்.',
    },
    en: {
      title: 'Add Photo',
      text: 'Press this to add a new photo. On a phone you can take it with the camera or pick a saved photo. Enter a title, category and year, then save.',
    },
  },
  {
    route: '/app/gallery',
    find: [{ sel: 'main button', text: ['வரைபடம்', 'Map'] }],
    ta: {
      title: 'முக்கிய இடங்கள் – வரைபடம்',
      text: '"வரைபடம்" அழுத்தினால் கோவில், குளம், பள்ளி, சமுதாய கூடம் போன்ற முக்கிய இடங்கள் தெரியும். "கூகுள் மேப்பில் திற" அழுத்தினால் அந்த இடத்துக்கு வழி காட்டும்.',
    },
    en: {
      title: 'Important places – Map',
      text: 'Press Map to see important places such as temples, ponds, the school and the community hall. Press Open in Google Maps to get directions to that place.',
    },
  },

  // ---------- Notices ----------
  {
    route: '/app/notices',
    find: [{ sel: 'main h1' }],
    ta: {
      title: 'அறிவிப்பு பலகை',
      text: 'ஊர் அறிவிப்புகள் இங்கே உள்ளன. புதியது மேலே இருக்கும். திருவிழா, கூட்டம், வரி நினைவூட்டல், ஊர் செய்தி என்று வகை பொத்தான்களால் பிரித்துப் பார்க்கலாம்.',
    },
    en: {
      title: 'Notice Board',
      text: 'Village notices are here, newest first. Use the Festival, Meeting, Tax Reminder and Village News buttons to filter them.',
    },
  },
  {
    route: '/app/notices',
    admin: true,
    find: [{ sel: 'main button', text: ['அறிவிப்பு சேர்', 'Add Notice'] }],
    ta: {
      title: 'அறிவிப்பு சேர், திருத்து, நீக்கு',
      text: 'புதிய அறிவிப்புக்கு இதை அழுத்தவும். பழைய அறிவிப்பை மாற்ற "திருத்து", தேவையில்லை என்றால் "நீக்கு" அழுத்தவும்.',
    },
    en: {
      title: 'Add, Edit, Delete notices',
      text: 'Press this for a new notice. Press Edit to change an old notice, or Delete if it is no longer needed.',
    },
  },

  // ---------- Reports ----------
  {
    route: '/app/reports',
    find: [{ sel: 'main h1' }],
    ta: {
      title: 'அறிக்கைகள்',
      text: 'இங்கே ஆண்டு வாரியான வரவு செலவு, வகை வாரியான செலவு, கோவில் மற்றும் திருவிழா வாரியான கணக்குகள் அட்டவணையாகத் தெரியும். கிராம சபை கூட்டத்தில் படித்துக் காட்ட இது உதவும்.',
    },
    en: {
      title: 'Reports',
      text: 'Year-wise income and expenses, category-wise expenses, and temple and festival summaries are shown here as tables. This is useful to read out at the village meeting.',
    },
  },
  {
    route: '/app/reports',
    find: [{ sel: 'main button', text: ['அச்சிடு', 'Print'] }],
    ta: {
      title: 'அச்சிடு மற்றும் PDF',
      text: '"அச்சிடு" அழுத்தினால் அறிக்கையை காகிதத்தில் அச்சிடலாம். "PDF பதிவிறக்கு" அழுத்தி, வரும் சாளரத்தில் "Save as PDF" தேர்வு செய்தால் கோப்பாகச் சேமித்து வாட்ஸ்அப்பில் அனுப்பலாம்.',
    },
    en: {
      title: 'Print and PDF',
      text: 'Press Print to print the report on paper. Press Download PDF and choose "Save as PDF" in the window that opens to save it as a file you can share on WhatsApp.',
    },
  },

  // ---------- End ----------
  {
    route: '/app/home',
    group: 'drawer',
    open: [{ sel: '[data-tour="menu"]' }],
    close: [{ sel: '[data-tour="drawer-close"]' }],
    find: [{ sel: '[data-tour="logout"]' }],
    ta: {
      title: 'வெளியேறு – டெமோ முடிந்தது',
      text: 'வேலை முடிந்ததும் "வெளியேறு" அழுத்தவும். கைபேசியில் இது "பட்டியல்" உள்ளே கீழே இருக்கும், அதை இப்போது திறந்து காட்டுகிறேன். டெமோ முடிந்தது. நன்றி! சந்தேகம் வந்தால் "உதவி" அல்லது "டெமோ" பொத்தானை அழுத்தவும்.',
    },
    en: {
      title: 'Logout – Demo finished',
      text: 'When you are done, press Logout. On a phone it is at the bottom of the Menu. The demo is finished. Thank you! If you have a doubt, press Help or Demo.',
    },
  },
];
