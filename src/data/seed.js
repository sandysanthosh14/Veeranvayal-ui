import { addDaysISO, getTodayISO } from '../utils/format.js';

function getNextPongalISO(todayDate) {
  const y = todayDate.getFullYear();
  const jan15ThisYear = `${y}-01-15`;
  const todayStr = getTodayISO();
  return todayStr <= jan15ThisYear ? jan15ThisYear : `${y + 1}-01-15`;
}

export function createSeedData() {
  const now = new Date();
  const y0 = now.getFullYear();
  const y1 = y0 - 1;
  const y2 = y0 - 2;

  const pastDate = (daysAgo) => addDaysISO(now, -daysAgo);
  const futureDate = (daysAhead) => addDaysISO(now, daysAhead);
  const nextPongal = getNextPongalISO(now);

  const villageInfo = {
    name: 'வீரன் வயல் || Veeran Vayal',
    tagline: 'நம்ம ஊர் – நம்ம பெருமை || Our Village – Our Pride',
    introduction:
      'வீரன் வயல் நெல் வயல்கள், குளங்கள் மற்றும் கோவில்களால் சூழப்பட்ட அமைதியான தமிழ்நாடு கிராமம். ஊர் பொது வரவு செலவு, குத்தகை, கூட்டங்கள் மற்றும் திருவிழா விவரங்களை அனைவரும் வெளிப்படையாகப் பார்க்க இந்த இணையதளம் உதவுகிறது. || Veeran Vayal is a peaceful Tamil Nadu village surrounded by paddy fields, ponds and temples. This website helps everyone see the village accounts, leases, meetings and festival details openly.',
    history:
      'பல தலைமுறைகளாக வேளாண்மை மற்றும் நீர் நிலை பராமரிப்பை அடிப்படையாகக் கொண்டு வளர்ந்த கிராமம். பெரிய குளம் மற்றும் சின்ன குளம் விவசாயத்திற்கு முக்கிய ஆதாரமாக உள்ளன. (உண்மையான ஊர் வரலாறு விரைவில் சேர்க்கப்படும்.) || A village that has grown over many generations on farming and water-body upkeep. The Big Pond and the Small Pond are the main sources of irrigation. (The real village history will be added soon.)',
    openingBalance: 150000,
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Veeran+Vayal+Tamil+Nadu',
  };

  const committee = [
    {
      id: 'mem-1',
      name: 'முத்துசாமி கவுண்டர் (மாதிரி) || Muthusamy (Sample)',
      position: 'President',
      phone: '00000 00001',
      photo: 'avatar-1',
    },
    {
      id: 'mem-2',
      name: 'கலைச்செல்வி (மாதிரி) || Kalaiselvi (Sample)',
      position: 'Vice President',
      phone: '00000 00002',
      photo: 'avatar-2',
    },
    {
      id: 'mem-3',
      name: 'செந்தில்குமார் (மாதிரி) || Senthilkumar (Sample)',
      position: 'Secretary',
      phone: '00000 00003',
      photo: 'avatar-3',
    },
    {
      id: 'mem-4',
      name: 'பூங்கொடி (மாதிரி) || Poongodi (Sample)',
      position: 'Treasurer',
      phone: '00000 00004',
      photo: 'avatar-4',
    },
    {
      id: 'mem-5',
      name: 'ராமசாமி (மாதிரி) || Ramasamy (Sample)',
      position: 'Member',
      phone: '00000 00005',
      photo: 'avatar-5',
    },
    {
      id: 'mem-6',
      name: 'மணிகண்டன் (மாதிரி) || Manikandan (Sample)',
      position: 'Member',
      phone: '00000 00006',
      photo: 'avatar-6',
    },
    {
      id: 'mem-7',
      name: 'வள்ளி (மாதிரி) || Valli (Sample)',
      position: 'Member',
      phone: '00000 00007',
      photo: 'avatar-7',
    },
    {
      id: 'mem-8',
      name: 'சுப்பிரமணி (மாதிரி) || Subramani (Sample)',
      position: 'Member',
      phone: '00000 00008',
      photo: 'avatar-8',
    },
  ];

  // 40 realistic village entries across y2, y1, y0; 10 with matching demo bill/receipt photos
  const entries = [
    // Year y2 (12 entries)
    { id: 'ent-01', type: 'income', date: `${y2}-01-18`, category: 'Family Tax', amount: 18000, person: 'கிழக்கு தெரு குடும்பங்கள் || East Street', description: 'ஆண்டு குடும்ப வரி வசூல் || Annual family tax collection', photo: '' },
    { id: 'ent-02', type: 'income', date: `${y2}-02-12`, category: 'Lease Income', amount: 40000, person: 'மாதிரி குத்தகைதாரர் – பெரிய குளம் || Sample lessee – Big Pond', description: 'பெரிய குளம் குத்தகை வரவு || Big Pond lease income', photo: '' },
    { id: 'ent-03', type: 'expense', date: `${y2}-03-05`, category: 'Drinking Water', amount: 8500, person: 'மாதிரி பம்ப் சர்வீஸ் || Sample pump service', description: 'குடிநீர் மோட்டார் பழுது || Drinking-water motor repair', photo: '' },
    { id: 'ent-04', type: 'income', date: `${y2}-04-14`, category: 'Donations', amount: 15000, person: 'ஊர் நல விரும்பிகள் (மாதிரி) || Village well-wishers (Sample)', description: 'தமிழ் புத்தாண்டு நன்கொடை || Tamil New Year donation', photo: '' },
    { id: 'ent-05', type: 'expense', date: `${y2}-05-20`, category: 'Street Lights', amount: 6500, person: 'மாதிரி மின்சார கடை || Sample electrical shop', description: 'புதிய தெரு விளக்குகள் || New street lights', photo: '' },
    { id: 'ent-06', type: 'expense', date: `${y2}-06-15`, category: 'Road Maintenance', amount: 22000, person: 'மாதிரி கட்டுமானம் || Sample construction', description: 'பிரதான சாலை மண் சீரமைப்பு || Main road soil levelling', photo: '' },
    { id: 'ent-07', type: 'income', date: `${y2}-07-10`, category: 'Family Tax', amount: 16500, person: 'மேற்கு தெரு குடும்பங்கள் || West Street', description: 'குடும்ப வரி வரவு || Family tax income', photo: '' },
    { id: 'ent-08', type: 'expense', date: `${y2}-08-22`, category: 'Public Works', amount: 12000, person: 'மாதிரி சிமெண்ட் கடை || Sample cement shop', description: 'வடிகால் சுத்தம் & பழுது || Drain cleaning & repair', photo: '' },
    { id: 'ent-09', type: 'income', date: `${y2}-09-11`, category: 'Temple Income', amount: 9000, person: 'ஊர் பொது உண்டியல் பங்கு || Share of village hundi', description: 'பொது கோவில் பராமரிப்பு வரவு || General temple upkeep income', photo: '' },
    { id: 'ent-10', type: 'expense', date: `${y2}-10-08`, category: 'Temple Expenses', amount: 7500, person: 'மாதிரி வண்ணக் கடை || Sample paint shop', description: 'கோவில் சுற்றுச்சுவர் பராமரிப்பு || Temple compound wall maintenance', photo: '' },
    { id: 'ent-11', type: 'income', date: `${y2}-11-19`, category: 'Other Income', amount: 5500, person: 'மாதிரி மர ஏலம் || Sample timber auction', description: 'விழுந்த மரக் கிளைகள் ஏலம் || Auction of fallen tree branches', photo: '' },
    { id: 'ent-12', type: 'expense', date: `${y2}-12-14`, category: 'Other Expenses', amount: 3200, person: 'மாதிரி எழுதுபொருள் கடை || Sample stationery shop', description: 'ஆண்டு கணக்கு புத்தகங்கள் || Annual account books', photo: '' },

    // Year y1 (14 entries)
    { id: 'ent-13', type: 'income', date: `${y1}-01-12`, category: 'Donations', amount: 20000, person: 'வெளியூர் வாழும் மக்கள் (மாதிரி) || Villagers living elsewhere (Sample)', description: 'பொங்கல் & ஊர் நல நிதி || Pongal & village welfare fund', photo: '' },
    { id: 'ent-14', type: 'expense', date: `${y1}-01-16`, category: 'Festival Expenses', amount: 14500, person: 'மாதிரி பந்தல் கடை || Sample pandal shop', description: 'ஊர் பொங்கல் விளையாட்டு விழா || Village Pongal sports festival', photo: '' },
    { id: 'ent-15', type: 'income', date: `${y1}-02-20`, category: 'Lease Income', amount: 28000, person: 'மாதிரி குத்தகைதாரர் – கடைகள் || Sample lessee – Shops', description: 'ஊர் கடைகள் வாடகை வரவு || Village shops rent income', photo: '' },
    { id: 'ent-16', type: 'expense', date: `${y1}-03-11`, category: 'Drinking Water', amount: 9800, person: 'மாதிரி குழாய் வேலை || Sample pipe works', description: 'குடிநீர் தொட்டி சுத்தம் || Water tank cleaning', photo: '' },
    { id: 'ent-17', type: 'income', date: `${y1}-04-19`, category: 'Family Tax', amount: 21000, person: 'நடுத்தெரு குடும்பங்கள் || Middle Street families', description: 'ஆண்டு குடும்ப வரி || Annual family tax', photo: '' },
    { id: 'ent-18', type: 'expense', date: `${y1}-05-14`, category: 'Street Lights', amount: 7200, person: 'மாதிரி எலக்ட்ரிக்கல்ஸ் || Sample electricals', description: 'தெரு விளக்கு பராமரிப்பு || Street light maintenance', photo: '' },
    { id: 'ent-19', type: 'income', date: `${y1}-06-25`, category: 'Lease Income', amount: 18000, person: 'மாதிரி குத்தகைதாரர் – சின்ன குளம் || Sample lessee – Small Pond', description: 'சின்ன குளம் குத்தகை || Small Pond lease', photo: '' },
    { id: 'ent-20', type: 'expense', date: `${y1}-07-18`, category: 'Road Maintenance', amount: 19500, person: 'மாதிரி ஜல்லி சப்ளையர் || Sample gravel supplier', description: 'பள்ளி சாலை ஜல்லி பணி || School road gravel work', photo: '' },
    { id: 'ent-21', type: 'income', date: `${y1}-08-15`, category: 'Donations', amount: 12000, person: 'மாதிரி நன்கொடையாளர் || Sample donor', description: 'பள்ளி நூலக உதவி நிதி || School library support fund', photo: '' },
    { id: 'ent-22', type: 'expense', date: `${y1}-09-09`, category: 'Public Works', amount: 16000, person: 'மாதிரி ஒப்பந்ததாரர் || Sample contractor', description: 'சமுதாய கூடம் மராமத்து || Community hall repair', photo: '' },
    { id: 'ent-23', type: 'income', date: `${y1}-10-12`, category: 'Temple Income', amount: 8500, person: 'நவராத்திரி பொது வசூல் || Navaratri general collection', description: 'கோவில் சிறப்பு பூஜை வரவு || Temple special pooja income', photo: '' },
    { id: 'ent-24', type: 'expense', date: `${y1}-10-21`, category: 'Temple Expenses', amount: 6800, person: 'மாதிரி பூஜை கடை || Sample pooja shop', description: 'கோவில் விளக்கு & பூஜை பொருட்கள் || Temple lamps & pooja items', photo: '' },
    { id: 'ent-25', type: 'income', date: `${y1}-11-14`, category: 'Other Income', amount: 6000, person: 'சமுதாய கூடம் முன்பதிவு || Community hall booking', description: 'நிகழ்ச்சி மண்டப வாடகை || Function hall rent', photo: '' },
    { id: 'ent-26', type: 'expense', date: `${y1}-12-10`, category: 'Other Expenses', amount: 4000, person: 'மாதிரி அச்சகம் || Sample printing press', description: 'கணக்கு அறிக்கை அச்சு செலவு || Accounts report printing cost', photo: '' },

    // Year y0 (14 entries, 10 of which have matching demo bills/receipts!)
    { id: 'ent-27', type: 'income', date: `${y0}-01-10`, category: 'Family Tax', amount: 1500, person: 'மாதிரி குடும்பம் – தெரு 2 || Sample family – Street 2', description: 'ஆண்டு குடும்ப வரி ரசீது || Annual family tax receipt', photo: 'receipt-tax' },
    { id: 'ent-28', type: 'expense', date: `${y0}-01-16`, category: 'Festival Expenses', amount: 12000, person: 'மாதிரி மளிகை & பந்தல் || Sample grocery & pandal', description: 'ஊர் பொங்கல் திருவிழா செலவு || Village Pongal festival expense', photo: 'bill-festival' },
    { id: 'ent-29', type: 'income', date: `${y0}-02-08`, category: 'Lease Income', amount: 25000, person: 'மாதிரி குத்தகைதாரர் – பெரிய குளம் || Sample lessee – Big Pond', description: 'பெரிய குளம் முதல் தவணை வரவு || Big Pond first instalment income', photo: 'receipt-lease' },
    { id: 'ent-30', type: 'expense', date: `${y0}-03-14`, category: 'Drinking Water', amount: 4500, person: 'மாதிரி குழாய் வேலை || Sample pipe works', description: 'குடிநீர் குழாய் பழுது || Drinking-water pipe repair', photo: 'bill-water' },
    { id: 'ent-31', type: 'income', date: `${y0}-04-12`, category: 'Donations', amount: 10000, person: 'மாதிரி நன்கொடையாளர் || Sample donor', description: 'கிராம வளர்ச்சி நிதி நன்கொடை || Village development fund donation', photo: 'receipt-donation' },
    { id: 'ent-32', type: 'expense', date: `${y0}-05-19`, category: 'Street Lights', amount: 5000, person: 'மாதிரி மின்சார கடை || Sample electrical shop', description: '10 புதிய LED தெரு விளக்குகள் || 10 new LED street lights', photo: 'bill-lights' },
    { id: 'ent-33', type: 'income', date: `${y0}-06-15`, category: 'Family Tax', amount: 24000, person: 'தெற்கு தெரு குடும்பங்கள் || South Street families', description: 'குடும்ப வரி வசூல் || Family tax collection', photo: '' },
    { id: 'ent-34', type: 'expense', date: `${y0}-07-22`, category: 'Road Maintenance', amount: 18500, person: 'மாதிரி கட்டுமான பொருட்கள் || Sample building materials', description: 'குளம் அருகே சாலை ஜல்லி பணி || Gravel work on the road near the pond', photo: 'bill-road' },
    { id: 'ent-35', type: 'income', date: `${y0}-08-18`, category: 'Lease Income', amount: 15000, person: 'மாதிரி குத்தகைதாரர் – பொது நிலம் || Sample lessee – Public Land', description: 'பொது நிலம் குத்தகை வரவு || Public Land lease income', photo: '' },
    { id: 'ent-36', type: 'expense', date: `${y0}-09-05`, category: 'Temple Expenses', amount: 6200, person: 'மாதிரி வண்ணக் கடை || Sample paint shop', description: 'கோவில் சுண்ணாம்பு & வண்ணம் || Temple whitewash & painting', photo: 'bill-temple' },
    { id: 'ent-37', type: 'income', date: `${y0}-10-03`, category: 'Temple Income', amount: 11500, person: 'ஊர் பொது உண்டியல் || Village general hundi', description: 'சிறப்பு பூஜை பொது வரவு || Special pooja general income', photo: '' },
    { id: 'ent-38', type: 'expense', date: `${y0}-10-25`, category: 'Public Works', amount: 14000, person: 'மாதிரி வன்பொருள் கடை || Sample hardware shop', description: 'சமுதாய கூடம் கூரை பழுது || Community hall roof repair', photo: 'bill-public' },
    { id: 'ent-39', type: 'income', date: `${y0}-11-12`, category: 'Other Income', amount: 7500, person: 'சமுதாய கூடம் வாடகை || Community hall rent', description: 'திருமண மண்டப வாடகை வரவு || Wedding hall rent income', photo: '' },
    { id: 'ent-40', type: 'expense', date: pastDate(5), category: 'Other Expenses', amount: 2800, person: 'மாதிரி புத்தக நிலையம் || Sample book store', description: 'கணக்கு பதிவேடு & எழுதுபொருள் || Account registers & stationery', photo: 'bill-other' },
  ];

  const leases = [
    {
      id: 'lease-1',
      propertyName: 'பெரிய குளம் || Big Pond',
      person: 'மாதிரி குத்தகைதாரர் – பழனிசாமி || Sample lessee – Palanisamy',
      leaseAmount: 45000,
      paidAmount: 25000,
      startDate: `${y0}-01-01`,
      endDate: `${y0 + 1}-12-31`,
      photo: 'agreement-pond',
    },
    {
      id: 'lease-2',
      propertyName: 'பெரிய குளம் || Big Pond',
      person: 'மாதிரி குத்தகைதாரர் – வடிவேலு || Sample lessee – Vadivelu',
      leaseAmount: 40000,
      paidAmount: 40000,
      startDate: `${y2}-01-01`,
      endDate: `${y1}-12-31`,
      photo: 'agreement-pond',
    },
    {
      id: 'lease-3',
      propertyName: 'சின்ன குளம் || Small Pond',
      person: 'மாதிரி குத்தகைதாரர் – சரவணன் || Sample lessee – Saravanan',
      leaseAmount: 20000,
      paidAmount: 18000,
      startDate: `${y0}-02-01`,
      endDate: `${y1 + 2}-01-31`,
      photo: '',
    },
    {
      id: 'lease-4',
      propertyName: 'ஊர் கடைகள் || Village Shops',
      person: 'மாதிரி குத்தகைதாரர் – முருகன் || Sample lessee – Murugan',
      leaseAmount: 36000,
      paidAmount: 28000,
      startDate: `${y0}-04-01`,
      endDate: `${y0 + 1}-03-31`,
      photo: '',
    },
    {
      id: 'lease-5',
      propertyName: 'ஊர் கடைகள் || Village Shops',
      person: 'மாதிரி குத்தகைதாரர் – கண்ணன் || Sample lessee – Kannan',
      leaseAmount: 30000,
      paidAmount: 30000,
      startDate: `${y2}-04-01`,
      endDate: `${y1}-03-31`,
      photo: '',
    },
    {
      id: 'lease-6',
      propertyName: 'பொது நிலம் || Public Land',
      person: 'மாதிரி குத்தகைதாரர் – செல்வம் || Sample lessee – Selvam',
      leaseAmount: 15000,
      paidAmount: 15000,
      startDate: `${y0}-06-01`,
      endDate: `${y0 + 1}-05-31`,
      photo: '',
    },
  ];

  const temples = [
    {
      id: 'temple-1',
      name: 'ஸ்ரீ மாரியம்மன் கோவில் || Sri Mariamman Temple',
      photo: 'temple-amman',
      description:
        'ஊரின் மையப் பகுதியில் அமைந்துள்ள பழமையான அம்மன் கோவில். ஆண்டுதோறும் சித்திரை / ஆடித் திருவிழா சிறப்பாக நடைபெறும். || An ancient Amman temple in the heart of the village. The Chithirai / Aadi festival is celebrated grandly every year.',
      poojaTimings: 'காலை 6:30 – 9:30, மாலை 5:30 – 8:00 || Morning 6:30 – 9:30, Evening 5:30 – 8:00',
    },
    {
      id: 'temple-2',
      name: 'ஸ்ரீ அய்யனார் கோவில் || Sri Ayyanar Temple',
      photo: 'temple-ayyanar',
      description:
        'ஊர் எல்லையில் மரங்களின் நிழலில் அமைந்துள்ள காவல் தெய்வம் அய்யனார் கோவில். பொங்கல் மற்றும் புரவி எடுப்பு விழா விசேஷமானது. || A guardian-deity Ayyanar temple in the shade of trees at the village boundary. The Pongal and horse-offering festival is special.',
      poojaTimings: 'காலை 7:00 – 9:00, செவ்வாய் & வெள்ளி மாலை 6:00 – 8:00 || Morning 7:00 – 9:00, Tuesday & Friday evening 6:00 – 8:00',
    },
    {
      id: 'temple-3',
      name: 'ஸ்ரீ விநாயகர் கோவில் || Sri Vinayagar Temple',
      photo: 'temple-vinayagar',
      description:
        'ஊர் நுழைவாயிலில் அமைந்துள்ள விநாயகர் கோவில். விநாயகர் சதுர்த்தி மற்றும் சங்கடஹர சதுர்த்தி பூஜைகள் நடைபெறும். || A Vinayagar temple at the village entrance. Vinayagar Chaturthi and Sankatahara Chaturthi poojas are held here.',
      poojaTimings: 'காலை 6:00 – 9:00, மாலை 5:30 – 7:30 || Morning 6:00 – 9:00, Evening 5:30 – 7:30',
    },
  ];

  const festivals = [
    {
      id: 'fest-1',
      templeId: 'temple-1',
      name: 'அம்மன் கோவில் திருவிழா || Amman Temple Festival',
      date: futureDate(28),
      photos: ['festival-temple-1', 'festival-temple-2'],
    },
    {
      id: 'fest-2',
      templeId: 'temple-2',
      name: 'தை பொங்கல் & புரவி விழா || Thai Pongal Festival',
      date: nextPongal,
      photos: ['festival-pongal-1', 'festival-pongal-2'],
    },
    {
      id: 'fest-3',
      templeId: 'temple-1',
      name: 'கடந்த ஆண்டு ஆடித் திருவிழா || Last Year Aadi Festival',
      date: `${y1}-07-25`,
      photos: ['festival-temple-2'],
    },
    {
      id: 'fest-4',
      templeId: 'temple-3',
      name: 'விநாயகர் சதுர்த்தி விழா || Vinayagar Chaturthi Festival',
      date: `${y0}-09-10`,
      photos: ['temple-vinayagar'],
    },
  ];

  // Separate temple & festival accounts (never added to village balance!)
  const templeEntries = [
    // Temple 1 own accounts
    { id: 'te-01', templeId: 'temple-1', festivalId: null, type: 'income', date: `${y0}-02-10`, amount: 12500, person: 'உண்டியல் காணிக்கை || Hundi Collection', description: 'மாதாந்திர உண்டியல் வரவு || Monthly hundi income', photo: '' },
    { id: 'te-02', templeId: 'temple-1', festivalId: null, type: 'income', date: `${y0}-06-12`, amount: 8000, person: 'பக்தர்கள் நன்கொடை (மாதிரி) || Donations from devotees (Sample)', description: 'விளக்கு எண்ணெய் நன்கொடை || Lamp oil donation', photo: '' },
    { id: 'te-03', templeId: 'temple-1', festivalId: null, type: 'expense', date: `${y0}-04-15`, amount: 3400, person: 'மாதிரி பூஜை கடை || Sample pooja shop', description: 'விளக்கு எண்ணெய் & பூஜை பொருட்கள் || Lamp oil & pooja items', photo: 'temple-bill-lamp' },
    { id: 'te-04', templeId: 'temple-1', festivalId: null, type: 'expense', date: `${y0}-08-05`, amount: 4200, person: 'மாதிரி மலர் கடை || Sample flower shop', description: 'தினசரி அபிஷேகம் & மாலை || Daily abhishekam & garlands', photo: '' },

    // Temple 2 own accounts
    { id: 'te-05', templeId: 'temple-2', festivalId: null, type: 'income', date: `${y0}-03-18`, amount: 9500, person: 'அய்யனார் உண்டியல் வரவு || Ayyanar hundi income', description: 'பொது உண்டியல் || General hundi', photo: '' },
    { id: 'te-06', templeId: 'temple-2', festivalId: null, type: 'expense', date: `${y0}-05-22`, amount: 3100, person: 'மாதிரி பூஜாரி & பொருட்கள் || Sample priest & materials', description: 'வாரம் இருமுறை பூஜை செலவு || Twice-a-week pooja expense', photo: '' },

    // Temple 3 own accounts
    { id: 'te-07', templeId: 'temple-3', festivalId: null, type: 'income', date: `${y0}-01-20`, amount: 7200, person: 'சதுர்த்தி உண்டியல் வரவு || Chaturthi hundi income', description: 'மாதாந்திர பூஜை வரவு || Monthly pooja income', photo: '' },
    { id: 'te-08', templeId: 'temple-3', festivalId: null, type: 'expense', date: `${y0}-07-14`, amount: 2600, person: 'மாதிரி பூஜை கடை || Sample pooja shop', description: 'அர்ச்சனை & தேங்காய் செலவு || Archanai & coconut expense', photo: '' },

    // Festival 1 entries (6 entries)
    { id: 'te-09', templeId: 'temple-1', festivalId: 'fest-1', type: 'income', date: pastDate(10), amount: 22000, person: 'கிழக்கு தெரு வரி வசூல் (மாதிரி) || East Street tax collection (Sample)', description: 'திருவிழா குடும்ப வரி || Festival family tax', photo: '' },
    { id: 'te-10', templeId: 'temple-1', festivalId: 'fest-1', type: 'income', date: pastDate(7), amount: 18000, person: 'நன்கொடையாளர்கள் (மாதிரி) || Donors (Sample)', description: 'அன்னதானம் & பந்தல் நிதி || Annadhanam & pandal fund', photo: '' },
    { id: 'te-11', templeId: 'temple-1', festivalId: 'fest-1', type: 'income', date: pastDate(3), amount: 9500, person: 'வெளியூர் பக்தர்கள் (மாதிரி) || Devotees from other places (Sample)', description: 'சிறப்பு காணிக்கை || Special offering', photo: '' },
    { id: 'te-12', templeId: 'temple-1', festivalId: 'fest-1', type: 'expense', date: pastDate(6), amount: 15000, person: 'மாதிரி சவுண்ட் சர்வீஸ் || Sample sound service', description: 'பந்தல் & ஒலிபெருக்கி முன்பணம் || Pandal & loudspeaker advance', photo: 'festival-bill-stage' },
    { id: 'te-13', templeId: 'temple-1', festivalId: 'fest-1', type: 'expense', date: pastDate(4), amount: 8500, person: 'மாதிரி மின் அலங்காரம் || Sample lighting decoration', description: 'கோவில் சீரியல் விளக்குகள் || Temple serial lights', photo: '' },
    { id: 'te-14', templeId: 'temple-1', festivalId: 'fest-1', type: 'expense', date: pastDate(2), amount: 6200, person: 'மாதிரி சமையல் கடை || Sample catering', description: 'அன்னதானம் மளிகை பொருட்கள் || Annadhanam groceries', photo: '' },

    // Festival 2 entries (5 entries)
    { id: 'te-15', templeId: 'temple-2', festivalId: 'fest-2', type: 'income', date: `${y0}-01-05`, amount: 16000, person: 'ஊர் பொது பொங்கல் வரி || Village general Pongal levy', description: 'பொங்கல் திருவிழா வரவு || Pongal festival income', photo: '' },
    { id: 'te-16', templeId: 'temple-2', festivalId: 'fest-2', type: 'income', date: `${y0}-01-11`, amount: 11000, person: 'இளைஞர் அணி நன்கொடை (மாதிரி) || Youth wing donation (Sample)', description: 'விளையாட்டு போட்டி நிதி || Sports competition fund', photo: '' },
    { id: 'te-17', templeId: 'temple-2', festivalId: 'fest-2', type: 'expense', date: `${y0}-01-13`, amount: 9000, person: 'மாதிரி மளிகை கடை || Sample grocery shop', description: 'பொங்கல் பானை, கரும்பு & அரிசி || Pongal pots, sugarcane & rice', photo: '' },
    { id: 'te-18', templeId: 'temple-2', festivalId: 'fest-2', type: 'expense', date: `${y0}-01-14`, amount: 5500, person: 'மாதிரி பரிசு பொருட்கள் || Sample gift items', description: 'கோலம் & விளையாட்டு பரிசுகள் || Kolam & sports prizes', photo: '' },
    { id: 'te-19', templeId: 'temple-2', festivalId: 'fest-2', type: 'expense', date: `${y0}-01-15`, amount: 4200, person: 'மாதிரி மேள தாளம் || Sample drum & band', description: 'கிராமிய இசைக் குழு || Folk music troupe', photo: '' },

    // Festival 3 entries (5 entries, y1)
    { id: 'te-20', templeId: 'temple-1', festivalId: 'fest-3', type: 'income', date: `${y1}-07-15`, amount: 30000, person: 'ஆடி விழா பொது வசூல் || Aadi festival general collection', description: 'குடும்ப வரி & நன்கொடை || Family tax & donations', photo: '' },
    { id: 'te-21', templeId: 'temple-1', festivalId: 'fest-3', type: 'income', date: `${y1}-07-22`, amount: 12000, person: 'உபயதாரர்கள் (மாதிரி) || Sponsors (Sample)', description: 'தேர் அலங்கார உபயம் || Chariot decoration sponsorship', photo: '' },
    { id: 'te-22', templeId: 'temple-1', festivalId: 'fest-3', type: 'expense', date: `${y1}-07-24`, amount: 15000, person: 'மாதிரி சவுண்ட் சர்வீஸ் || Sample sound service', description: 'பந்தல் & ஒலிபெருக்கி || Pandal & loudspeaker', photo: 'festival-bill-stage' },
    { id: 'te-23', templeId: 'temple-1', festivalId: 'fest-3', type: 'expense', date: `${y1}-07-25`, amount: 11500, person: 'மாதிரி பூ & அன்னதானம் || Sample flowers & annadhanam', description: 'அன்னதானம் & அபிஷேகம் || Annadhanam & abhishekam', photo: '' },
    { id: 'te-24', templeId: 'temple-1', festivalId: 'fest-3', type: 'expense', date: `${y1}-07-26`, amount: 6500, person: 'மாதிரி மேளக் குழு || Sample melam group', description: 'நாயனம் & தவில் || Nadaswaram & thavil', photo: '' },

    // Festival 4 entries (5 entries, y0)
    { id: 'te-25', templeId: 'temple-3', festivalId: 'fest-4', type: 'income', date: `${y0}-09-02`, amount: 14000, person: 'சதுர்த்தி வசூல் (மாதிரி) || Chaturthi collection (Sample)', description: 'ஊர் பொது வசூல் || Village general collection', photo: '' },
    { id: 'te-26', templeId: 'temple-3', festivalId: 'fest-4', type: 'income', date: `${y0}-09-08`, amount: 6500, person: 'பக்தர்கள் நன்கொடை (மாதிரி) || Donations from devotees (Sample)', description: 'பிரசாத உபயம் || Prasadam sponsorship', photo: '' },
    { id: 'te-27', templeId: 'temple-3', festivalId: 'fest-4', type: 'expense', date: `${y0}-09-09`, amount: 7800, person: 'மாதிரி சமையல் || Sample cooking', description: 'கொழுக்கட்டை & சுண்டல் பிரசாதம் || Kozhukattai & sundal prasadam', photo: '' },
    { id: 'te-28', templeId: 'temple-3', festivalId: 'fest-4', type: 'expense', date: `${y0}-09-10`, amount: 4800, person: 'மாதிரி பூக்கடை || Sample flower shop', description: 'சிறப்பு மாலை & தோரணம் || Special garlands & toranam', photo: '' },
    { id: 'te-29', templeId: 'temple-3', festivalId: 'fest-4', type: 'expense', date: `${y0}-09-11`, amount: 3400, person: 'மாதிரி பூஜை கடை || Sample pooja shop', description: 'விளக்கு எண்ணெய் & பூஜை || Lamp oil & pooja', photo: 'temple-bill-lamp' },
  ];

  const meetings = [
    {
      id: 'meet-1',
      name: 'கிராம பொது வரவு செலவு ஆலோசனைக் கூட்டம் || Village Accounts Review Meeting',
      date: futureDate(12),
      place: 'சமுதாய கூடம் || Community Hall',
      description: 'கடந்த மாத வரவு செலவு கணக்குகள், குடிநீர் குழாய் பராமரிப்பு மற்றும் தெரு விளக்கு அமைப்பு குறித்து ஆலோசனை. || Discussion on the previous month accounts, drinking-water pipe maintenance and street-light arrangements.',
      decisions: [
        'அனைத்து தெருக்களிலும் பழுதடைந்த விளக்குகளை மாற்றுவது குறித்து முடிவு எடுக்கப்படும். || A decision will be taken on replacing faulty lights in all streets.',
        'பெரிய குளம் தூர்வாரும் பணி தேதி முடிவு செய்யப்படும். || The date for desilting the Big Pond will be fixed.',
      ],
      photo: 'notice-gram-sabha',
    },
    {
      id: 'meet-2',
      name: 'திருவிழா ஏற்பாடு குழுக் கூட்டம் || Temple Festival Planning Meeting',
      date: futureDate(21),
      place: 'மாரியம்மன் கோவில் மண்டபம் || Temple Mandapam',
      description: 'வரவிருக்கும் கோவில் திருவிழா பந்தல், அன்னதானம் மற்றும் பாதுகாப்பு ஏற்பாடுகள் குறித்த கூட்டம். || Meeting on pandal, annadhanam and security arrangements for the upcoming temple festival.',
      decisions: [
        'திருவிழா பொறுப்பாளர்கள் குழு அமைக்கப்படும். || A festival in-charge committee will be formed.',
        'பந்தல் & ஒலிபெருக்கி ஒப்பந்தம் உறுதி செய்யப்படும். || The pandal & loudspeaker contract will be confirmed.',
      ],
      photo: '',
    },
    {
      id: 'meet-3',
      name: 'குடிநீர் & சுகாதாரக் கூட்டம் || Water & Sanitation Meeting',
      date: pastDate(25),
      place: 'சமுதாய கூடம் || Community Hall',
      description: 'மேல்நிலை நீர்த்தேக்க தொட்டி சுத்தம் செய்தல் மற்றும் குழாய் இணைப்பு சீரமைப்பு. || Cleaning of the overhead water tank and repair of pipe connections.',
      decisions: [
        'மாதம் இருமுறை குடிநீர் தொட்டி சுத்தம் செய்ய தீர்மானிக்கப்பட்டது. || It was decided to clean the water tank twice a month.',
        'தெற்கு தெரு குழாய் வால்வு மாற்ற அனுமதி வழங்கப்பட்டது. || Permission was given to replace the South Street pipe valve.',
      ],
      photo: 'meeting',
    },
    {
      id: 'meet-4',
      name: 'குத்தகை ஏலக் கூட்டம் || Annual Lease Auction Meeting',
      date: pastDate(75),
      place: 'ஊராட்சி மன்ற அலுவலகம் || Panchayat Hall',
      description: 'பெரிய குளம், சின்ன குளம் மற்றும் ஊர் கடைகளுக்கான ஆண்டு குத்தகை ஏலம். || Annual lease auction for the Big Pond, Small Pond and village shops.',
      decisions: [
        'பெரிய குளம் குத்தகை ₹45,000-க்கு உறுதி செய்யப்பட்டது. || The Big Pond lease was confirmed at ₹45,000.',
        'குத்தகை பணம் இரு தவணைகளில் செலுத்த அனுமதி வழங்கப்பட்டது. || Permission was given to pay the lease amount in two instalments.',
      ],
      photo: '',
    },
    {
      id: 'meet-5',
      name: 'சாலை பராமரிப்பு ஆலோசனை || Road Repair Meeting',
      date: pastDate(140),
      place: 'சமுதாய கூடம் || Community Hall',
      description: 'மழைக்காலத்திற்கு முன் பள்ளி சாலை மற்றும் குளம் கரை பாதையைச் சீரமைப்பது குறித்து. || About repairing the school road and pond-bund path before the rainy season.',
      decisions: [
        '2 லோடு ஜல்லி வாங்கி பள்ளங்களை நிரப்ப ஒப்புதல் அளிக்கப்பட்டது. || Approval was given to buy 2 loads of gravel to fill the potholes.',
      ],
      photo: '',
    },
    {
      id: 'meet-6',
      name: 'ஆண்டு பொதுக்கூட்டம் || Annual General Meeting',
      date: `${y1}-12-20`,
      place: 'சமுதாய கூடம் || Community Hall',
      description: `${y1} ஆம் ஆண்டின் முழு வரவு செலவு அறிக்கை வாசிப்பு மற்றும் ஒப்புதல். || Reading and approval of the full ${y1} income and expense statement.`,
      decisions: [
        `${y1} ஆம் ஆண்டு வரவு செலவு கணக்குகள் ஒருமனதாக ஏற்கப்பட்டன. || The ${y1} income and expense accounts were unanimously accepted.`,
        'கணக்கு விவரங்களை அனைவரும் பார்க்க இணையதள மாதிரி தயாரிக்க முடிவு செய்யப்பட்டது. || It was decided to prepare a website model so everyone can view the accounts.',
      ],
      photo: 'meeting',
    },
  ];

  const notices = [
    {
      id: 'not-1',
      title: 'ஊர் பொதுக்கூட்டம் அழைப்பு || Village General Meeting Invitation',
      type: 'Meeting',
      date: pastDate(1),
      description: `வரும் ${futureDate(12)} அன்று காலை 10:00 மணிக்கு சமுதாய கூடத்தில் ஊர் பொதுக்கூட்டம் நடைபெறும். அனைவரும் தவறாமல் கலந்து கொள்ளவும். || The village general meeting will be held on ${futureDate(12)} at 10:00 AM in the Community Hall. Everyone is requested to attend.`,
      image: 'notice-gram-sabha',
    },
    {
      id: 'not-2',
      title: 'அம்மன் கோவில் திருவிழா அறிவிப்பு || Temple Festival Announcement',
      type: 'Festival',
      date: pastDate(3),
      description: 'அம்மன் கோவில் திருவிழாவிற்கான ஏற்பாடுகள் தொடங்கியுள்ளன. உபயம் மற்றும் நன்கொடை வழங்க விரும்புவோர் கோவில் நிர்வாகிகளைத் தொடர்பு கொள்ளவும். || Preparations for the Amman temple festival have started. Those who wish to sponsor or donate may contact the temple committee.',
      image: '',
    },
    {
      id: 'not-3',
      title: 'குடும்ப வரி நினைவூட்டல் || Annual Family Tax Reminder',
      type: 'Tax Reminder',
      date: pastDate(8),
      description: `${y0} ஆம் ஆண்டிற்கான ஊர் குடும்ப வரியை ஊர் பொருளாளரிடம் செலுத்தி ரசீது பெற்றுக்கொள்ள அன்புடன் கேட்டுக்கொள்கிறோம். || We kindly request you to pay the ${y0} village family tax to the village treasurer and collect a receipt.`,
      image: '',
    },
    {
      id: 'not-4',
      title: 'குடிநீர் விநியோக நேரம் மாற்றம் || Water Supply Timing Update',
      type: 'Village News',
      date: pastDate(15),
      description: 'குடிநீர் தொட்டி பராமரிப்பு பணி காரணமாக நாளை காலை 6:30 மணிக்குப் பதிலாக 7:30 மணிக்கு குடிநீர் வழங்கப்படும். || Due to water tank maintenance, drinking water will be supplied at 7:30 AM instead of 6:30 AM tomorrow.',
      image: '',
    },
    {
      id: 'not-5',
      title: 'புதிய தெரு விளக்குகள் பொருத்தம் || New LED Street Lights Installed',
      type: 'Village News',
      date: pastDate(28),
      description: 'கிழக்கு மற்றும் மேற்கு தெருக்களில் 10 புதிய LED தெரு விளக்குகள் பொருத்தப்பட்டுள்ளன. பழுது இருந்தால் நிர்வாகிகளிடம் தெரிவிக்கவும். || 10 new LED street lights have been installed on East and West streets. Please inform the committee if any are faulty.',
      image: '',
    },
    {
      id: 'not-6',
      title: 'சின்ன குளம் மீன்பிடி பாதுகாப்பு அறிவிப்பு || Small Pond Notice',
      type: 'Village News',
      date: pastDate(42),
      description: 'குத்தகை காலத்தில் சின்ன குளத்தில் அனுமதியின்றி மீன் பிடிக்க வேண்டாம் என ஊர் மக்கள் கேட்டுக்கொள்ளப்படுகிறார்கள். || Villagers are requested not to fish in the Small Pond without permission during the lease period.',
      image: '',
    },
    {
      id: 'not-7',
      title: 'பொங்கல் விளையாட்டுப் போட்டிகள் || Pongal Games Registration',
      type: 'Festival',
      date: pastDate(60),
      description: 'பொங்கல் திருவிழா கோலப் போட்டி மற்றும் கயிறு இழுக்கும் போட்டியில் கலந்து கொள்ள பெயர்களைப் பதிவு செய்யவும். || Please register your names for the Pongal kolam competition and tug-of-war.',
      image: '',
    },
    {
      id: 'not-8',
      title: 'ஆண்டு கணக்கு தணிக்கை கூட்டம் || Accounts Audit Meeting',
      type: 'Meeting',
      date: `${y1}-12-10`,
      description: 'ஆண்டு வரவு செலவு கணக்குகள் அனைத்தும் சமுதாய கூடத்தில் வாசிக்கப்படும். || All annual income and expense accounts will be read out in the Community Hall.',
      image: '',
    },
  ];

  // 16 Gallery photos across all 4 categories and 2+ years
  const photos = [
    { id: 'ph-01', title: 'பசுமை நெல் வயல் || Green Paddy Fields', category: 'Village', year: String(y0), event: 'அறுவடை பருவம் || Harvest season', image: 'hero' },
    { id: 'ph-02', title: 'கிராமத் தெரு & வைக்கோல் || Village Street', category: 'Village', year: String(y0), event: '', image: 'village-1' },
    { id: 'ph-03', title: 'ஸ்ரீ மாரியம்மன் கோவில் || Amman Temple', category: 'Temple', year: String(y0), event: 'கோவில் வளாகம் || Temple premises', image: 'temple-amman' },
    { id: 'ph-04', title: 'ஸ்ரீ அய்யனார் கோவில் || Ayyanar Temple', category: 'Temple', year: String(y0), event: '', image: 'temple-ayyanar' },
    { id: 'ph-05', title: 'பொங்கல் மயில் கோலம் || Pongal Kolam', category: 'Festival', year: String(y0), event: 'பொங்கல் திருவிழா || Pongal festival', image: 'festival-pongal-1' },
    { id: 'ph-06', title: 'கோவில் தேர் திருவிழா || Temple Car Festival', category: 'Festival', year: String(y0), event: 'தேரோட்டம் || Chariot procession', image: 'festival-temple-1' },
    { id: 'ph-07', title: 'மேல்நிலை குடிநீர் தொட்டி || Water Tank', category: 'Development', year: String(y0), event: 'குடிநீர் திட்டம் || Drinking water scheme', image: 'dev-water' },
    { id: 'ph-08', title: 'ஊர் சாலை சீரமைப்பு || Village Road', category: 'Development', year: String(y0), event: 'சாலைப் பணி || Road work', image: 'dev-road' },
    { id: 'ph-09', title: 'பெரிய குளம் தாமரை || Big Village Pond', category: 'Village', year: String(y1), event: 'மழைக்காலம் || Monsoon', image: 'pond-big' },
    { id: 'ph-10', title: 'சின்ன குளம் || Small Village Pond', category: 'Village', year: String(y1), event: '', image: 'pond-small' },
    { id: 'ph-11', title: 'ஸ்ரீ விநாயகர் கோவில் || Vinayagar Temple', category: 'Temple', year: String(y1), event: 'விநாயகர் சதுர்த்தி || Vinayagar Chaturthi', image: 'temple-vinayagar' },
    { id: 'ph-12', title: 'பொங்கல் கரும்பு கோலம் || Pongal Celebration', category: 'Festival', year: String(y1), event: 'தைப் பொங்கல் || Thai Pongal', image: 'festival-pongal-2' },
    { id: 'ph-13', title: 'திருவிழா தேர் ஊர்வலம் || Festival Procession', category: 'Festival', year: String(y1), event: 'ஆடித் திருவிழா || Aadi festival', image: 'festival-temple-2' },
    { id: 'ph-14', title: 'தெரு விளக்கு வசதி || Street Light', category: 'Development', year: String(y1), event: 'LED விளக்கு திட்டம் || LED lighting scheme', image: 'dev-light' },
    { id: 'ph-15', title: 'பசுமை வயல்வெளி || Farmland Landscape', category: 'Village', year: String(y2), event: '', image: 'village-3' },
    { id: 'ph-16', title: 'கிராம சபை கூட்டம் || Gram Sabha Gathering', category: 'Village', year: String(y2), event: 'ஊர் கூட்டம் || Village meeting', image: 'meeting' },
  ];

  // 7 Important Places (using Google Maps search link — not guessing coordinates)
  const places = [
    {
      id: 'pl-1',
      name: 'ஸ்ரீ மாரியம்மன் கோவில் (மாதிரி) || Sri Mariamman Temple (Sample)',
      type: 'Temple',
      photo: 'temple-amman',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Veeran+Vayal+Mariamman+Temple+Tamil+Nadu',
    },
    {
      id: 'pl-2',
      name: 'பெரிய குளம் || Big Pond',
      type: 'Pond',
      photo: 'pond-big',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Veeran+Vayal+Pond+Tamil+Nadu',
    },
    {
      id: 'pl-3',
      name: 'சின்ன குளம் || Small Pond',
      type: 'Pond',
      photo: 'pond-small',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Veeran+Vayal+Tamil+Nadu',
    },
    {
      id: 'pl-4',
      name: 'ஊராட்சி ஒன்றிய தொடக்கப்பள்ளி || Village School',
      type: 'School',
      photo: 'school',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Veeran+Vayal+School+Tamil+Nadu',
    },
    {
      id: 'pl-5',
      name: 'சமுதாய கூடம் || Community Hall',
      type: 'Community Hall',
      photo: 'hall',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Veeran+Vayal+Community+Hall+Tamil+Nadu',
    },
    {
      id: 'pl-6',
      name: 'ஊர் கடைகள் || Village Shops',
      type: 'Shops',
      photo: 'shops',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Veeran+Vayal+Tamil+Nadu',
    },
    {
      id: 'pl-7',
      name: 'ஊர் பொது நிலம் || Village Public Land',
      type: 'Public Land',
      photo: 'land',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Veeran+Vayal+Tamil+Nadu',
    },
  ];

  return {
    villageInfo,
    committee,
    entries,
    leases,
    temples,
    festivals,
    templeEntries,
    meetings,
    photos,
    places,
    notices,
  };
}
