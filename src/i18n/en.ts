import type { Content } from './types'

/** English. Translated from ja.ts (do not add information that is not in Japanese). */
export const en: Content = {
  meta: {
    title: 'Pension Amour | A forest inn at Kai-Oizumi, southern Yatsugatake (sample site)',
    description:
      'A sample website for Pension Amour, in the forest at about 1,150 m in southern Yatsugatake, Oizumi, Hokuto, Yamanashi. 8 minutes on foot from Kai-Oizumi Station. Homemade bread baked every morning.',
  },
  demo: {
    notice: 'This is a sample website created for a proposal.',
  },
  innName: 'Pension Amour',
  area: 'YATSUGATAKE',
  nav: {
    home: 'Home',
    cuisine: 'Dining',
    rooms: 'Rooms',
    plans: 'Plans',
    facilities: 'Facilities',
    onsen: 'Hot springs',
    sightseeing: 'Explore',
    guide: 'Before booking',
    access: 'Getting here',
    faq: 'FAQ',
    story: 'Concept',
    news: 'Journal',
  },
  pages: {
    cuisine: { title: 'Dining', lead: 'Breakfast is homemade bread, prepared and baked every morning. Dinner is a Western-style full course with plenty of highland vegetables.' },
    rooms: { title: 'Rooms', lead: 'We have five rooms: twins, a triple and Japanese-Western rooms. Toilets, washrooms and baths are shared.' },
    plans: { title: 'Plans', lead: '' },
    facilities: { title: 'Facilities', lead: 'A living room with a wood stove and two private baths. After breakfast, you can try making bread.' },
    onsen: { title: 'Hot springs', lead: '' },
    sightseeing: { title: 'Explore', lead: 'The Panorama no Yu day-use hot spring is 9 minutes on foot. Here are places we often recommend.' },
    guide: { title: 'Before booking', lead: 'To help you enjoy your stay, here are a few things we would like you to know before you book.' },
    access: { title: 'Getting here', lead: '8 minutes on foot from Kai-Oizumi Station on the JR Koumi Line, and about 10 minutes by car from Nagasaka IC on the Chuo Expressway.' },
    faq: { title: 'FAQ', lead: 'Questions we are often asked. Please feel free to call us about anything else.' },
    story: { title: 'Concept', lead: 'The story of a small guesthouse in the forest of southern Yatsugatake.' },
    news: { title: 'Journal', lead: 'News and seasonal notes from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
    roomCta: 'Check this room',
    call: 'Call',
  },
  home: {
    title: ['A forest inn at Yatsugatake.', 'Enjoy our fresh-baked bread.'],
    message: {
      heading: 'A small forest inn in southern Yatsugatake',
      body: [
        'Amour is a small guesthouse in the forest at about 1,150 m on the southern slopes of the Yatsugatake mountains. It is 8 minutes on foot from Kai-Oizumi Station on the JR Koumi Line.',
        'For breakfast, we serve homemade bread that we prepare and bake in the morning. Please relax in the living room by the wood stove.',
      ],
      signature: '',
    },
    cards: {
      story: 'The story of a small guesthouse in the forest of southern Yatsugatake.',
      cuisine: 'Homemade bread baked every morning, and a Western-style full-course dinner.',
      rooms: 'Five rooms: twins, a triple and Japanese-Western rooms, good for families too.',
      facilities: 'A living room with a wood stove, and two lockable private baths.',
      sightseeing: 'Panorama no Yu is 9 minutes on foot. Kiyosato’s highlands, and skiing in winter.',
      guide: 'Shared toilets and baths, no credit cards and more. Things to know before you book.',
      access: '8 minutes on foot from Kai-Oizumi Station, about 10 minutes by car from Nagasaka IC.',
    },
    location: {
      heading: 'Kai-Oizumi, southern Yatsugatake',
      rows: [
        { label: 'From Kai-Oizumi Station, JR Koumi Line (on foot)', value: 'About 8 min' },
        { label: 'From Nagasaka IC, Chuo Expressway (by car)', value: 'About 10 min' },
        { label: 'To Sun Meadows Kiyosato (by car)', value: 'About 15 min' },
      ],
    },
  },
  story: {
    chapters: [
      {
        title: 'In the forest at about 1,150 m',
        body: ['Amour stands in the forest at about 1,150 m on the southern slopes of Yatsugatake. It is only 8 minutes on foot from Kai-Oizumi Station on the JR Koumi Line, yet surrounded by trees. We have five rooms: twins, a triple and Japanese-Western rooms.'],
      },
      {
        title: 'We prepare and bake the bread in the morning',
        body: ['We prepare and bake the breakfast bread ourselves in the morning. Because we want to serve it fresh from the oven, breakfast is at 8:00, and that is why it cannot be served earlier. After breakfast, you can try making bread too.'],
      },
      {
        title: 'A Western-style full course with highland vegetables',
        body: ['Dinner is a homemade Western-style full course with plenty of highland vegetables: soup, salad, a main dish, a second main, rice and dessert.'],
      },
      {
        title: 'Enjoy the seasons of southern Yatsugatake',
        body: ['Fresh greenery in spring, blue skies and pasture breezes in summer, autumn leaves and the sound of insects in fall, snow and the wood-stove fire in winter, and starry skies. Come to southern Yatsugatake, where you are sure to find something you had forgotten in the city.'],
      },
    ],
  },
  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'Room only from {price} per adult',
    items: [
      {
        type: 'room',
        name: 'Japanese-Western rooms (2)',
        text: 'A Western-style bedroom joined to a tatami room. One room has a double bed and one has twin beds. Good for families.',
        size: '',
        beds: 'Beds and tatami room',
        capacity: '2–4 guests',
        view: '',
        facilities: ['Air conditioning (central heating in winter)', 'TV', 'Wi-Fi', 'Down duvets'],
      },
      {
        type: 'room',
        name: 'Twin (2) and triple (1)',
        text: 'Twins with a semi-double and a single bed, and a triple with three single beds. Some rooms have a night view of Kofu.',
        size: '',
        beds: 'Beds',
        capacity: 'Twin 2 guests, triple 2–3 guests',
        view: 'Green trees',
        facilities: ['Air conditioning (central heating in winter)', 'TV', 'Wi-Fi', 'Down duvets'],
      },
    ],
    amenities: {
      heading: 'About the rooms',
      items: [
        'Toilets, washrooms and baths are shared (toilets with a bidet function, a washroom for women only)',
        'Bath towels are in the rooms; hair dryers and shampoo are in the washroom and bathroom',
        'Toothbrushes (100 yen), face towels (100 yen) and yukata robes (400 yen) are available for a fee. If you can, please bring your own toothbrush',
        'You are welcome to use the refrigerator and microwave',
        'The whole inn is non-smoking (there is an outdoor smoking area)',
      ],
    },
  },
  cuisine: {
    promises: ['We prepare and bake the breakfast bread every morning', 'Dinner is Western-style, with plenty of highland vegetables', 'Both dinner and the breakfast bread are made here at the inn'],
    meals: [
      {
        name: 'Dinner',
        style: 'Dining room',
        time: '18:30–20:00',
        text: 'A homemade Western-style full course with plenty of highland vegetables: soup, salad, a main dish, a second main, rice and dessert.',
      },
      {
        name: 'Breakfast',
        style: 'Dining room',
        time: '8:00',
        text: 'A breakfast of homemade bread, prepared and baked in the morning. Because it is timed to the baking, breakfast cannot be served earlier.',
      },
    ],
    menu: {
      heading: 'Bread and celebration cakes',
      note: '',
      items: [
        'Bread-making after breakfast (two people or more)',
        'Birthday cakes (12 cm 3,500 yen, 15 cm 4,500 yen)',
        'Please ask us about lunch or dinner only',
      ],
    },
    allergy: {
      heading: 'Allergies',
      text: 'If there is anything you cannot eat, please contact us before you book.',
    },
  },
  facilities: {
    items: [
      { name: 'Living room with wood stove', hours: '', text: 'The living room has a wood stove. There are also manga, games, a large TV and a massage chair, so please relax here after dinner.' },
      { name: 'Bread-making', hours: 'From about 9:00', text: 'We prepare the dough. Shape it as you like, and take the bread home as a souvenir when it is baked at about 10:00. Two people or more. On busy days we may not be able to offer it.' },
      { name: 'Private baths (2)', hours: '15:00–23:00, 6:30–10:00', text: 'There are two baths you can lock and use privately (family baths). They are not hot springs. Panorama no Yu, a day-use hot spring, is 9 minutes on foot.' },
      { name: 'Covered deck', hours: '', text: 'There is a covered deck.' },
      { name: 'Training camps and groups', hours: '', text: 'Tennis clubs and student groups are welcome for training camps. For about eight adults or more, please ask about group discounts and private use.' },
    ],
  },
  plans: {
    note: 'Prices are per adult per night, including tax and service. They differ on nights before holidays, for small groups and over the New Year (Dec 31–Jan 3). All plans are available in the Japanese-Western rooms, twins and the triple. Please write the room you would like in the requests field when you book.',
    perPerson: 'Per adult',
    empty: 'No plans are currently available.',
    book: 'Book this plan',
  },
  access: {
    address: '8240-1548 Nishiide, Oizumi-cho, Hokuto, Yamanashi 409-1501',
    map: 'Map',
    mapQuery: '山梨県北杜市大泉町西井出8240-1548',
    routes: [
      { label: 'By car', value: 'About 10 minutes from the Nagasaka exit (IC) on the Chuo Expressway toward Oizumi Station (about 2 hours from Tokyo to Nagasaka IC). From the Nagoya side, about 15 minutes from Kobuchizawa IC via the Yatsugatake Kogen Line; turn right at the Tennyosan traffic light.' },
      { label: 'By train', value: '8 minutes on foot from Kai-Oizumi Station on the JR Koumi Line (about 2 hours from Shinjuku to Kobuchizawa by limited express, then about 23 minutes on the Koumi Line).' },
    ],
    parking: { heading: 'Parking', text: 'Free parking is available.' },
    shuttle: { heading: 'Arrival time', text: 'Please arrive between 15:00 and 18:00 with dinner and breakfast, or between 17:00 and 22:30 with breakfast only or room only.' },
  },
  sightseeing: {
    spots: [
      { name: 'Kai-Oizumi Onsen Panorama no Yu', distance: '9 min on foot', text: 'A day-use hot spring with an outdoor bath. You can buy tickets (750 yen per adult) at the inn.' },
      { name: 'Kiyosato highlands', distance: 'To Kiyosato Station on the JR Koumi Line', text: 'Kiyosato has Seisenryo and Moegi-no-Mura. Enjoy a walk in the highlands.' },
      { name: 'Sun Meadows Kiyosato', distance: 'About 15 min by car', text: 'The nearest ski resort. Please call us about stay packages with lift tickets.' },
      { name: 'Fruit picking', distance: 'June–November', text: 'Pick cherries (June), blueberries (late June–July), grapes (August–October) and apples (October–November). The blueberry farms in Akeno are 20–30 minutes by car.' },
      { name: 'Starry skies', distance: 'Around the inn', text: 'The inn is in the highlands at about 1,150 m. On a clear night, step outside for a moment after dinner and look up at the sky.' },
    ],
    course: {
      heading: 'A bread-making morning',
      lead: 'How the bread-making after breakfast works.',
      steps: [
        { time: '8:00', title: 'Breakfast', text: 'A breakfast of fresh-baked bread.' },
        { time: 'About 9:00', title: 'Bread-making', text: 'Shape the dough we prepare as you like (20–30 minutes).' },
        { time: 'About 10:00', title: 'Out of the oven', text: 'Take your bread home as a souvenir.' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Check-in', value: 'With dinner and breakfast 15:00–18:00; breakfast only or room only 17:00–22:30' },
        { label: 'Check-out', value: 'By 10:00' },
        { label: 'The inn', value: 'Non-smoking throughout (there is an outdoor smoking area)' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [
        { label: '3 or 2 days before', value: '20% of the room charge' },
        { label: 'The day before', value: '70% of the room charge' },
        { label: 'On the day until 12:00', value: '90% of the room charge' },
        { label: 'On the day after 12:00 / no-show', value: '100% of the room charge' },
      ],
      note: '',
    },
    before: [
      { title: 'Shared toilets and baths', text: 'Rooms have no toilet or bath. There are two lockable private baths. They are not hot springs.' },
      { title: 'No credit cards', text: 'Please pay in cash (Japanese yen), or with PayPay or d Barai (Japanese mobile payments).' },
      { title: 'Breakfast is at 8:00', text: 'Because we prepare and bake the bread in the morning, breakfast cannot be served earlier.' },
      { title: 'Dogs and cats may not enter the inn', text: 'They may wait in your car. Hamsters, small birds and the like are welcome in a cage. Please tell us when you book.' },
    ],
  },
  faq: {
    groups: [
      {
        heading: 'Stay and rates',
        items: [
          { q: 'What are the rates for children?', a: 'Elementary school children are 10,000 yen with dinner and breakfast. Ages 3–5 are 5,500–7,800 yen with dinner and breakfast, and ages 0–2 are 3,000–4,000 yen. Over the New Year (Dec 31–Jan 3), we cannot accept children aged 0–2.' },
          { q: 'Is there a discount for booking early?', a: 'Yes, there is a discount for booking early by email (p.amour@nifty.com). There is also a discount for consecutive nights. Please ask us for details.' },
          { q: 'Do rooms have their own toilet and bath?', a: 'No. Toilets, washrooms and baths are shared. There are two lockable private baths.' },
          { q: 'Can I pay by credit card?', a: 'No. Please pay in cash (Japanese yen), or with PayPay or d Barai (Japanese mobile payments).' },
          { q: 'Can I bring a pet?', a: 'Dogs and cats may not enter the inn. Hamsters, small birds and the like are welcome in a cage. Please tell us when you book.' },
          { q: 'Can groups stay?', a: 'For about eight adults or more, please ask about group discounts and private use. Tennis training camps are welcome too.' },
        ],
      },
      {
        heading: 'Meals',
        items: [
          { q: 'Can breakfast be served earlier?', a: 'Because we prepare and bake the bread in the morning, breakfast cannot be served earlier.' },
          { q: 'Can we order a birthday cake?', a: 'Yes. 12 cm 3,500 yen, 15 cm 4,500 yen.' },
        ],
      },
      {
        heading: 'Baths and the inn',
        items: [
          { q: 'Are the baths hot springs?', a: 'No. Panorama no Yu, a day-use hot spring with an outdoor bath, is 9 minutes on foot. You can buy tickets at the inn for 750 yen.' },
          { q: 'Is there Wi-Fi?', a: 'Yes, free of charge.' },
        ],
      },
      {
        heading: 'Getting here',
        items: [
          { q: 'Can I walk from the station?', a: 'Yes. It is 8 minutes on foot from Kai-Oizumi Station on the JR Koumi Line.' },
          { q: 'Is there parking?', a: 'Yes, free parking is available.' },
        ],
      },
    ],
  },
  reserve: {
    heading: 'Reservations & inquiries',
    lead: 'You can also book by phone, fax or email.',
    phoneLabel: 'Phone',
    phone: '+81-551-38-3475',
    hours: 'Fax: +81-551-38-0310 / Email: p.amour@nifty.com',
    online: 'Check availability online',
    onlineNote: 'This is a sample site. Bookings made here are not sent to the inn.',
  },
  variants: {
    a: {
      hero: ['Morning in the forest,', 'the bread is baking.'],
      concept: 'A five-room guesthouse in the forest on the southern foot of Yatsugatake, about 1,150 m above sea level. We bake bread by hand every morning and serve a Western-style full-course dinner with highland vegetables.',
      points: [
        { title: 'Mornings begin with fresh bread.', body: 'We prepare the dough and bake it every morning.' },
        { title: 'Dinner is a Western-style course.', body: 'A homemade full course with plenty of highland vegetables.' },
        { title: 'A wood stove is waiting.', body: 'A living room with a wood stove, and two lockable private baths.' },
      ],
      roomsCatch: 'Rest well, with the trees outside your window.',
      roomsLead: 'Five rooms: twins, a triple and Japanese-Western rooms. Some rooms have a night view of Kofu.',
      info: [
        { label: 'Rooms', value: '5' },
        { label: 'Baths', value: '2 private baths' },
        { label: 'Check-in', value: '15:00–18:00 with dinner; 17:00–22:30 without' },
        { label: 'Check-out', value: 'By 10:00' },
        { label: 'Meals', value: 'Full-course dinner, fresh-baked bread at breakfast' },
        { label: 'Payment', value: 'Cash (yen), PayPay, d Barai' },
        { label: 'Parking', value: 'Free' },
      ],
    },
    b: {
      hero: 'In the Yatsugatake forest',
      intro:
        'On the southern foot of Yatsugatake in Hokuto, Yamanashi, about 1,150 m above sea level, a small five-room guesthouse stands in the forest. In the morning, we serve homemade bread baked from freshly prepared dough; in the evening, a Western-style full course with plenty of highland vegetables.',
      closing: 'Relax by the wood stove in the living room.',
      closingTitle: 'Mornings here begin with the smell of baking bread',
      closingBody: [
        'We prepare and bake the breakfast bread in the morning. Breakfast is at 8:00, timed to when the bread comes out of the oven.',
        'After breakfast, you can make bread with your own hands. Shape the dough we prepare as you like, and take the bread home as a souvenir.',
        'In the evening, relax by the wood stove in the living room.',
      ],
      articles: {
        plans: { title: 'Plans and rates', text: 'See our stay plans, rates and available dates.' },
        cuisine: { title: 'Fresh bread in the morning, a highland-vegetable course at night', text: 'Breakfast is homemade bread baked every morning. Dinner is a Western-style full course with plenty of highland vegetables.' },
        facilities: { title: 'A wood stove and private baths', text: 'A living room with a wood stove and two lockable private baths. After breakfast, you can try making bread.' },
        sightseeing: { title: 'Hot springs and highlands nearby', text: 'Panorama no Yu, a day-use hot spring, is 9 minutes on foot. You can also go out to the Kiyosato highlands, and ski in winter.' },
      },
    },
  },
  news: {
    heading: 'Journal',
    lead: 'News and seasonal notes from the inn.',
    more: 'All journal entries',
    empty: 'No entries yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the journal.',
  },
  footer: { credit: 'Made by Site Create (sample site for a proposal)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly.',
    demoNote: 'This is a sample site for a proposal. You can try booking, but it is not sent to the inn and no stay is confirmed.',
    steps: ['Dates & plan', 'Your details', 'Confirm'],
    plan: 'Plan',
    guests: 'Guests',
    guestsUnit: '{n}',
    calendarHelp: 'Choose your check-in date',
    pickCheckOut: 'Choose your check-out date',
    legend: { available: 'Available', few: 'Few left', full: 'Full', closed: 'Closed' },
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    nights: '{n} night(s)',
    maxNights: 'You can book up to {n} nights at a time.',
    notSelected: 'Not selected',
    total: 'Estimated total (tax included)',
    breakdown: '{price} × {guests} guest(s) × {nights} night(s)',
    priceNote:
      'Calculated at the weekday adult rate (New Year rates for Dec 31–Jan 3 are included). The inn will tell you the rate for nights before holidays (including Dec 27–30 and Jan 4–5), small groups and children. Please include children in the number of guests and write their ages in the requests field.',
    notes: [
      'Rooms have no toilet or bath (they are shared). Please write the room you would like (Japanese-Western, twin or triple) in the requests field.',
      'Please pay at the inn in cash (Japanese yen), or with PayPay or d Barai. Credit cards are not accepted.',
      'Check-in is 15:00–18:00 with dinner and breakfast, and 17:00–22:30 with breakfast only or room only. Check-out is by 10:00.',
      'Cancellation fees: 20% of the room charge 3 or 2 days before, 70% the day before, 90% on the day until 12:00, and 100% after 12:00 on the day or with no notice.',
    ],
    toGuestInfo: 'Enter your details',
    pickDatesHint: 'Choose your check-in and check-out dates to continue.',
    back: 'Back',
    toConfirm: 'Review',
    submit: 'Book now',
    submitting: 'Sending…',
    required: 'Required',
    form: {
      name: 'Name',
      namePlaceholder: 'e.g. Jane Smith',
      email: 'Email',
      phone: 'Phone',
      arrival: 'Estimated arrival time',
      arrivalUndecided: 'Not sure yet',
      message: 'Requests (optional)',
      messagePlaceholder: 'e.g. We would like a twin room. / Two children (aged 8 and 3).',
    },
    confirmTitle: 'Review your booking',
    done: {
      title: 'Your booking has been received',
      number: 'Booking number',
      note: 'This is a sample site, so no confirmation email is sent and the inn is not notified.',
      backHome: 'Back to home',
    },
    unavailable: 'Some of the selected nights are full or closed. Please choose other dates.',
    errors: {
      loadFailed: 'Could not load availability. Please try again later.',
      full: 'Sorry, the selected dates have just become full. Please choose other dates.',
      invalid: 'Please check your entries.',
      generic: 'Could not send. Please try again later.',
    },
  },
}
