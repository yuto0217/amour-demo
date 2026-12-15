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
    faq: 'Q&A',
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
    faq: { title: 'Q&A', lead: 'Questions we are often asked. Please feel free to call us about anything else.' },
    story: { title: 'Concept', lead: 'The story of a small pension in the forest of southern Yatsugatake.' },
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
      heading: 'A forest pension in southern Yatsugatake',
      body: [
        'Amour is a pension in the forest at about 1,150 m on the southern slopes of the Yatsugatake mountains. It is 8 minutes on foot from Kai-Oizumi Station on the JR Koumi Line.',
        'Our homemade bread, prepared and baked every morning, is popular with our guests. Please relax in the living room by the wood stove.',
      ],
      signature: '',
    },
    cards: {
      story: 'The story of a small pension in the forest of southern Yatsugatake.',
      cuisine: 'Homemade bread baked every morning, and a Western-style full-course dinner.',
      rooms: 'Five rooms: twins, a triple and Japanese-Western rooms, good for families too.',
      facilities: 'A living room with a wood stove, and two private baths for families.',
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
        title: 'A forest pension at about 1,150 m',
        body: ['Amour stands in the forest at about 1,150 m on the southern slopes of Yatsugatake. With five rooms (twins, a triple and Japanese-Western rooms), we welcome only a few groups at a time.'],
      },
      {
        title: 'Homemade bread, baked every morning',
        body: ['The bread for breakfast is homemade, prepared and baked every morning. Many guests have praised its fresh-baked aroma and taste. After breakfast, you can try making bread too.'],
      },
      {
        title: 'A Western-style full course with highland vegetables',
        body: ['Dinner is a homemade Western-style full course with plenty of highland vegetables: soup, salad, a main dish, a second main, rice and dessert.'],
      },
      {
        title: 'The seasons of southern Yatsugatake',
        body: ['Fresh greenery in spring, blue skies and pasture breezes in summer, autumn leaves and the sound of insects in fall, and snow, a fire and starry skies in winter. Come to southern Yatsugatake, where you are sure to find something you had forgotten in the city.'],
      },
    ],
  },
  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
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
        text: 'The twins have a semi-double and a single bed; the triple has three single beds. The windows look out on green trees, and from some rooms you can see the night view of Kofu.',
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
        'Toilets, washrooms and baths are shared (toilets with bidet, a washroom for women only)',
        'Bath towels are in the rooms; hair dryers and shampoo are in the washroom and bathroom',
        'Toothbrush and face towel 100 yen each; yukata robe 400 yen',
        'You are welcome to use the refrigerator and microwave',
        'The whole inn is non-smoking (there is an outdoor smoking area)',
      ],
    },
  },
  cuisine: {
    promises: ['We prepare and bake the breakfast bread every morning', 'Dinner is Western-style, with plenty of highland vegetables', 'All our dishes are homemade', 'Please tell us about foods you cannot eat before you book'],
    meals: [
      {
        name: 'Dinner',
        style: 'Western-style full course',
        time: '18:30–20:00',
        text: 'A homemade Western-style full course with plenty of highland vegetables: soup, salad, a main dish, a second main, rice and dessert.',
      },
      {
        name: 'Breakfast',
        style: 'Fresh-baked bread',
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
      { name: 'Living room with wood stove', hours: '', text: 'A living room with a wood stove, a large TV, a counter, games and manga. There is also a massage chair.' },
      { name: 'Bread-making', hours: 'From about 9:00', text: 'We prepare the dough. Shape it as you like, and take the bread home as a souvenir when it is baked at about 10:00. Two people or more. On busy days we may not be able to offer it.' },
      { name: 'Private baths (2)', hours: '15:00–23:00, 6:30–10:00', text: 'Lock the door and enjoy the bath privately with your family. They are not hot springs.' },
      { name: 'Covered deck', hours: '', text: 'We turned the balcony into a covered deck.' },
      { name: 'Training camps and groups', hours: '', text: 'Tennis circles and clubs are welcome for training camps. For about eight adults or more, please ask about group discounts and private use.' },
    ],
  },
  plans: {
    note: 'Prices are per adult per night, including tax and service. They differ on days before holidays, for small groups and over the New Year.',
    perPerson: 'Per adult',
    empty: 'No plans are currently available.',
    book: 'Book this plan',
  },
  access: {
    address: '8240-1548 Nishiide, Oizumi-cho, Hokuto, Yamanashi 409-1501',
    map: 'Map',
    mapQuery: '山梨県北杜市大泉町西井出8240-1548',
    routes: [
      { label: 'By car', value: 'About 10 minutes from Nagasaka IC on the Chuo Expressway toward Oizumi Station (about 2 hours from Tokyo to Nagasaka IC). From the Nagoya side, about 15 minutes from Kobuchizawa IC via the Yatsugatake Kogen Line; turn right at the Tennyosan traffic light.' },
      { label: 'By train', value: '8 minutes on foot from Kai-Oizumi Station on the JR Koumi Line (about 2 hours from Shinjuku to Kobuchizawa by limited express, then about 23 minutes on the Koumi Line).' },
    ],
    parking: { heading: 'Parking', text: 'Free parking is available.' },
    shuttle: { heading: 'Arrival time', text: 'Please arrive between 15:00 and 18:00 with dinner and breakfast, or between 17:00 and 22:30 with breakfast only or room only.' },
  },
  sightseeing: {
    spots: [
      { name: 'Kai-Oizumi Onsen Panorama no Yu', distance: '9 min on foot', text: 'A day-use hot spring with an outdoor bath. You can buy tickets (750 yen per adult) at the inn.' },
      { name: 'Kiyosato highlands', distance: 'Next station on the Koumi Line', text: 'Around Kiyosato Station are Seisenryo and Moeginomura. Enjoy a walk in the highlands in the pasture breeze.' },
      { name: 'Sun Meadows Kiyosato', distance: 'About 15 min by car', text: 'The nearest ski resort. Stay packages with lift tickets are available.' },
      { name: 'Suntory Hakushu Distillery', distance: '', text: 'A whisky distillery.' },
      { name: 'Fruit picking', distance: '', text: 'Cherries (June), blueberries (late June–July), grapes (August–October), apples (October–November).' },
      { name: 'Starry skies', distance: 'Around the inn', text: 'At about 1,150 m, on clear nights the sky fills with stars. After dinner, step outside for a moment and look up.' },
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
        { label: 'Payment', value: 'Cash, PayPay, d-barai (credit cards are not accepted)' },
        { label: 'Pets', value: 'Dogs and cats may not enter the inn (they may stay in your car). Hamsters, small birds and the like are allowed in a cage (please tell us when you book)' },
        { label: 'The inn', value: 'Non-smoking throughout (there is an outdoor smoking area)' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [
        { label: 'From 3 days before', value: '20% of the room charge' },
        { label: 'The day before', value: '70% of the room charge' },
        { label: 'On the day until 12:00', value: '90% of the room charge' },
        { label: 'On the day after 12:00 / no-show', value: '100% of the room charge' },
      ],
      note: '',
    },
    before: [
      { title: 'Shared toilets and baths', text: 'Rooms have no toilet or bath. There are two private baths you can use with your family (not hot springs).' },
      { title: 'No credit cards', text: 'Please pay by cash, PayPay or d-barai.' },
      { title: 'Breakfast is at 8:00', text: 'Because we prepare and bake the bread in the morning, breakfast cannot be served earlier.' },
      { title: 'Dogs and cats may not enter the inn', text: 'They may wait in your car. Hamsters, small birds and the like are welcome in a cage.' },
    ],
  },
  faq: {
    groups: [
      {
        heading: 'Stay and rates',
        items: [
          { q: 'What are the rates for children?', a: 'Elementary school children are 10,000 yen with dinner and breakfast. Please ask us about rates for ages 3–5 and 0–2.' },
          { q: 'Is there a discount for booking early?', a: 'Yes, there is a discount for booking early by email. There is also a discount for consecutive nights.' },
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
        heading: 'Baths',
        items: [{ q: 'Is there a hot spring nearby?', a: 'Panorama no Yu (with an outdoor bath) is 9 minutes on foot. You can buy tickets at the inn for 750 yen.' }],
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
      hero: ['Gaze at the Yatsugatake stars,', 'savor fresh-baked bread.'],
      concept: 'A five-room pension in the forest on the southern foot of Yatsugatake, about 1,150 m above sea level. We bake bread by hand every morning and serve a Western-style full-course dinner with highland vegetables.',
      points: [
        { title: 'Bread baked every morning', body: 'Breakfast is bread prepared and baked fresh each morning.' },
        { title: 'Highland vegetable course', body: 'Dinner is a handmade Western-style full course with plenty of highland vegetables.' },
        { title: 'Two private baths', body: 'Two private baths for families, and a living room with a wood stove.' },
      ],
    },
    b: {
      hero: 'In the Yatsugatake forest',
      intro:
        'In the forest on the southern foot of Yatsugatake, Hokuto, about 1,150 m above sea level, stands a small pension. In the morning, we serve bread prepared and baked by hand. In the evening, enjoy a Western-style full course with plenty of highland vegetables.',
      closing: 'Relax by the wood stove in the living room.',
    },
  },
  news: {
    heading: 'News',
    lead: 'News and seasonal notes from the inn.',
    more: 'All news',
    empty: 'No news yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the news.',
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
    total: 'Total (tax included)',
    breakdown: '{price} × {guests} guest(s) × {nights} night(s)',
    toGuestInfo: 'Enter your details',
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
      messagePlaceholder: 'e.g. Two children (one elementary school, one preschool).',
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
