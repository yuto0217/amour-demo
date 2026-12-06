import type { Content } from './types'

/**
 * English. Translated from ja.ts (do not add facts that are not in the Japanese text).
 */
export const en: Content = {
  meta: {
    title: 'Pension Amour | Freshly baked bread at the southern foot of Yatsugatake (sample site)',
    description:
      'A sample website for Pension Amour, about 1,150 m up at the southern foot of the Yatsugatake Mountains in Hokuto, Yamanashi. An 8-minute walk from Kai-Oizumi Station. Breakfast is homemade bread, fresh from the oven.',
  },
  demo: {
    notice: 'This is a sample website created for a proposal.',
  },
  innName: 'Pension Amour',
  area: 'YATSUGATAKE',
  nav: {
    home: 'Home',
    rooms: 'Rooms',
    onsen: 'Hot spring',
    cuisine: 'Dining',
    facilities: 'Facilities',
    plans: 'Plans',
    access: 'Access',
    sightseeing: 'Sightseeing',
    guide: 'Guide',
    news: 'News',
  },
  pages: {
    onsen: { title: 'Hot spring', lead: '' },
    rooms: { title: 'Rooms', lead: 'Five rooms: twins, a triple and Japanese-Western rooms suited to families.' },
    cuisine: { title: 'Dining', lead: 'A Western full-course dinner with highland vegetables, and homemade bread for breakfast.' },
    facilities: { title: 'Facilities', lead: 'A living room with a wood stove, private baths, and bread making.' },
    plans: { title: 'Plans', lead: '' },
    access: { title: 'Access', lead: 'An 8-minute walk from Kai-Oizumi Station on the JR Koumi Line.' },
    sightseeing: { title: 'Sightseeing', lead: 'Hot springs, skiing and fruit picking around the southern foot of Yatsugatake.' },
    guide: { title: 'Guide & FAQ', lead: 'Check-in and check-out, payment, cancellation policy and more.' },
    news: { title: 'News', lead: 'News from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
  },
  home: {
    title: ['A forest inn at the foot', 'of Yatsugatake.'],
    lead: 'About 1,150 m up and an 8-minute walk from Kai-Oizumi Station. A pension with a wood-stove living room and homemade bread for breakfast, prepared from early morning.',
    introHeading: 'Close to the station, surrounded by nature',
    cardsHeading: 'More about Amour',
  },
  about: {
    concept: {
      body: [
        'Amour is a pension about 1,150 m up at the southern foot of the Yatsugatake Mountains. There are five rooms: twins, a triple and Japanese-Western rooms. We serve a Western full-course dinner with highland vegetables, and homemade bread fresh from the oven for breakfast.',
      ],
    },
    story: {
      episodes: [
        {
          kind: 'craft',
          label: 'Our care',
          title: 'Bread prepared from early morning',
          body: [
            'We prepare and bake the breakfast bread every morning, so breakfast cannot be served earlier. We have also turned the balcony into a covered deck and renovated the toilets and washroom.',
          ],
        },
        {
          kind: 'land',
          label: 'This land',
          title: 'Four seasons at the foot of Yatsugatake',
          body: [
            'Fresh green in spring, blue skies and pasture breezes in summer, autumn leaves and insect songs in autumn, and snow, a warm fire and starry skies in winter. At about 1,150 m, even snack bags puff up with the air pressure.',
          ],
        },
        {
          kind: 'future',
          label: 'Looking ahead',
          title: 'Find what you left behind',
          body: ['Come to the southern foot of Yatsugatake, where you are sure to find something you forgot in the city.'],
        },
      ],
    },
    local: {
      heading: 'The southern foot of Yatsugatake',
      lead: 'In the forest about 1,150 m up, close to Kai-Oizumi Station.',
      items: [
        { title: 'Highland vegetables', text: 'Dinner is a homemade Western full course with plenty of highland vegetables.' },
        { title: 'Ski slopes', text: 'Sun Meadows Kiyosato, the nearest ski area, is about 15 minutes by car.' },
        { title: 'Starry skies', text: 'Winter is the season of snow, a warm fire and starry skies.' },
      ],
    },
  },
  rooms: {
    labels: { size: 'Size', beds: 'Beds', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'room',
        name: 'Japanese-Western rooms (2)',
        text: 'A Western room with beds joined to a tatami room. One has a double bed and one has twin beds. Suited to families.',
        size: '',
        beds: 'Beds + tatami room',
        capacity: '2–4 guests',
        view: '',
        facilities: ['Air conditioning (central heating in winter)', 'TV', 'Wi-Fi', 'Down duvets'],
      },
      {
        type: 'room',
        name: 'Twin rooms (2) and triple room (1)',
        text: 'The twin rooms have a semi-double and a single bed; the triple has three single beds. The windows look out on trees, and some rooms see the night lights of Kofu.',
        size: '',
        beds: 'Beds',
        capacity: 'Twin 2 / Triple 2–3 guests',
        view: 'Trees',
        facilities: ['Air conditioning (central heating in winter)', 'TV', 'Wi-Fi', 'Down duvets'],
      },
    ],
    amenities: {
      heading: 'About the rooms',
      items: [
        'Toilets, washrooms and baths are shared (toilets with bidet seats, and a washroom for women)',
        'Bath towels are in the rooms; hair dryers, shampoo and soap are in the washroom and bathroom',
        'Toothbrushes and face towels can be rented for ¥100, and yukata for ¥400',
        'A refrigerator and microwave are available',
        'The whole building is non-smoking (there is an outdoor smoking area)',
      ],
    },
  },
  cuisine: {
    meals: [
      {
        name: 'Dinner',
        style: 'Western full course',
        time: '18:30–20:00',
        text: 'A homemade Western full course with plenty of highland vegetables: soup, salad, main dish, second main, rice and dessert.',
      },
      {
        name: 'Breakfast',
        style: 'Fresh-baked bread',
        time: '8:00',
        text: 'Homemade bread, prepared and baked in the morning. Because we time it to the baking, breakfast cannot be served earlier.',
      },
    ],
    menu: {
      heading: 'Bread and celebration cakes',
      note: '',
      items: [
        'After breakfast you can try bread making (2 people or more)',
        'Birthday cakes are available (12 cm ¥3,500, 15 cm ¥4,500)',
        'Please ask about lunch or dinner only',
      ],
    },
    allergy: {
      heading: 'Allergies',
      text: 'If there is anything you cannot eat, please contact us before booking.',
    },
  },
  facilities: {
    items: [
      { name: 'Living room with a wood stove', hours: '', text: 'A living room with a wood stove, a large TV, a counter, games and manga. There is also a massage chair.' },
      { name: 'Bread making', hours: 'From about 9:00', text: 'We prepare the dough. Shape it as you like and take the bread home when it comes out of the oven around 10:00. For 2 people or more; may not be available on busy days.' },
      { name: 'Private baths (2)', hours: '15:00–23:00, 6:30–10:00', text: 'Lockable baths you can use privately with your family. They are not hot springs.' },
      { name: 'Covered deck', hours: '', text: 'We turned the balcony into a covered deck.' },
    ],
    activities: {
      heading: 'Enjoying the foot of Yatsugatake',
      items: [
        { name: 'Skiing', text: 'Stay packages with lift tickets are available.', note: 'Winter' },
        { name: 'Panorama-no-Yu', text: 'An open-air hot spring 9 minutes away on foot. Bath tickets are sold at the inn.', note: 'Adults ¥750' },
        { name: 'Training camps', text: 'Tennis circles and clubs are welcome. Please ask about group discounts or booking the whole inn for about 8 adults or more.', note: '' },
      ],
    },
  },
  plans: {
    note: 'Prices are per adult per night, including tax and service charge. Prices differ on nights before holidays, for small groups and over the New Year.',
    perPerson: 'per adult',
    empty: 'There are no plans available at the moment.',
    book: 'Book this plan',
  },
  access: {
    address: '8240-1548 Nishiide, Oizumi-cho, Hokuto, Yamanashi 409-1501',
    map: 'Map',
    mapQuery: '山梨県北杜市大泉町西井出8240-1548',
    routes: [
      { label: 'By car', value: 'About 10 minutes from Nagasaka IC on the Chuo Expressway toward Oizumi Station (about 2 hours from Tokyo to Nagasaka IC). From the Nagoya side, about 15 minutes from Kobuchizawa IC via the Yatsugatake Kogen Line; turn right at the Tennyosan traffic light.' },
      { label: 'By train', value: 'An 8-minute walk from Kai-Oizumi Station on the JR Koumi Line (about 2 hours by limited express from Shinjuku to Kobuchizawa, then about 23 minutes on the Koumi Line).' },
    ],
    parking: { heading: 'Parking', text: 'Free parking is available.' },
    shuttle: { heading: 'Arrival time', text: 'Please arrive 15:00–18:00 with dinner, or 17:00–22:30 with breakfast only or room only.' },
  },
  sightseeing: {
    spots: [
      { name: 'Kai-Oizumi Onsen Panorama-no-Yu', distance: '9 min on foot', text: 'A day-use hot spring with an open-air bath.' },
      { name: 'Sun Meadows Kiyosato', distance: 'About 15 min by car', text: 'The nearest ski area.' },
      { name: 'Moeginomura and Seisenryo', distance: '', text: 'For a stroll around Kiyosato.' },
      { name: 'Suntory Hakushu Distillery', distance: '', text: 'A whisky distillery.' },
      { name: 'Fruit picking', distance: '', text: 'Cherries (June), blueberries (late June–July), grapes (August–October), apples (October–November).' },
    ],
    course: {
      heading: 'A bread-making morning',
      lead: 'How the bread-making experience after breakfast goes.',
      steps: [
        { time: '8:00', title: 'Breakfast', text: 'Breakfast with fresh-baked bread.' },
        { time: 'About 9:00', title: 'Bread making', text: 'Shape the dough we prepare as you like (20–30 minutes).' },
        { time: 'About 10:00', title: 'Out of the oven', text: 'Take your bread home as a souvenir.' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Guide',
      items: [
        { label: 'Check-in', value: '15:00–18:00 with dinner; 17:00–22:30 with breakfast only or room only' },
        { label: 'Check-out', value: 'By 10:00' },
        { label: 'Payment', value: 'Cash, PayPay, d Barai (credit cards are not accepted)' },
        { label: 'Pets', value: 'Dogs and cats are not allowed inside (they may stay in your car). Hamsters, small birds and the like are allowed in cages (please tell us when booking)' },
        { label: 'Smoking', value: 'The whole building is non-smoking (there is an outdoor smoking area)' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [
        { label: 'From 3 days before', value: '20% of the room charge' },
        { label: 'The day before', value: '70% of the room charge' },
        { label: 'On the day, until 12:00', value: '90% of the room charge' },
        { label: 'On the day after 12:00, or no-show', value: '100% of the room charge' },
      ],
      note: '',
    },
    faq: {
      heading: 'Frequently asked questions',
      items: [
        { q: 'How much is it for children?', a: 'Elementary school children are ¥10,000 with dinner and breakfast. Please ask about rates for ages 0–5.' },
        { q: 'Is there an early booking discount?', a: 'Yes, there is a discount for booking early by email, and a discount for consecutive nights.' },
        { q: 'Can breakfast be served earlier?', a: 'We bake the bread from early morning, so breakfast cannot be served earlier.' },
        { q: 'Is there a hot spring nearby?', a: 'Panorama-no-Yu, with an open-air bath, is 9 minutes away on foot. Bath tickets are sold at the inn for ¥750.' },
      ],
    },
  },
  reserve: {
    heading: 'Reservations & inquiries',
    lead: 'You can also book by phone, fax or email.',
    phoneLabel: 'Phone',
    phone: '+81-551-38-3475',
    hours: 'Fax +81-551-38-0310 / Email: p.amour@nifty.com',
    online: 'Check availability online',
    onlineNote: 'This is a sample site, so bookings made here will not reach the inn.',
  },
  news: {
    heading: 'News',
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
