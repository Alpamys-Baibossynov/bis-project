export type Lang = 'en' | 'ru' | 'kk';

export const SUPPORTED_LANGS: Lang[] = ['en', 'ru', 'kk'];

export const LANG_STORAGE_KEY = 'gearrental_lang';

export interface TranslationSchema {
  nav: {
    shop: string;
    bookings: string;
    login: string;
    register: string;
    logout: string;
  };
  common: {
    brand: string;
    items: string;
    filter: string;
    pricePerDay: string;
    min: string;
    max: string;
    availableOnly: string;
    apply: string;
    clear: string;
    all: string;
    cancel: string;
    cancelling: string;
  };
  equipment: {
    allEquipment: string;
    noItems: string;
    loadError: string;
    notFound: string;
    backToCatalog: string;
    catalog: string;
    about: string;
    available: string;
    unavailable: string;
    perDay: string;
    rentalPeriod: string;
    from: string;
    to: string;
    day: string;
    days: string;
    checkAvailability: string;
    checking: string;
    bookNow: string;
    signInToBook: string;
    signIn: string;
    signInHint: string;
    availableForDates: string;
    notAvailableForDates: string;
    checkFailed: string;
    bookingConfirmed: string;
    bookingFailed: string;
  };
  category: {
    cameras: string;
    lenses: string;
    lighting: string;
    audio: string;
    stabilizers: string;
    drones: string;
  };
  booking: {
    account: string;
    myBookings: string;
    noBookings: string;
    browseEquipment: string;
    equipment: string;
    period: string;
    total: string;
    status: string;
    loadError: string;
    cancelError: string;
    statusPending: string;
    statusConfirmed: string;
    statusCancelled: string;
    requestedBy: string;
    confirm: string;
    confirming: string;
    confirmError: string;
  };
  search: {
    placeholder: string;
    resultsFor: string;
    noResults: string;
    equipmentGroup: string;
    categoriesGroup: string;
    bookingsGroup: string;
    loadError: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationSchema> = {
  en: {
    nav: {
      shop: 'Shop',
      bookings: 'My Bookings',
      login: 'Login',
      register: 'Register',
      logout: 'Logout',
    },
    common: {
      brand: 'Gear Rental',
      items: 'items',
      filter: 'Filter:',
      pricePerDay: 'Price/day',
      min: 'Min',
      max: 'Max',
      availableOnly: 'Available only',
      apply: 'Apply',
      clear: 'Clear',
      all: 'All',
      cancel: 'Cancel',
      cancelling: '...',
    },
    equipment: {
      allEquipment: 'All Equipment',
      noItems: 'No items found',
      loadError: 'Failed to load equipment.',
      notFound: 'Not found',
      backToCatalog: '← Catalog',
      catalog: 'Catalog',
      about: 'About',
      available: 'Available',
      unavailable: 'Unavailable',
      perDay: '/ day',
      rentalPeriod: 'Rental Period',
      from: 'From',
      to: 'To',
      day: 'day',
      days: 'days',
      checkAvailability: 'Check Availability',
      checking: 'Checking...',
      bookNow: 'Book Now',
      signInToBook: 'Sign In to Book',
      signIn: 'Sign in',
      signInHint: 'to make a booking',
      availableForDates: 'Available for selected dates',
      notAvailableForDates: 'Not available for selected dates',
      checkFailed: 'Check failed',
      bookingConfirmed: 'Booking confirmed — view in My Bookings',
      bookingFailed: 'Booking failed — please try again',
    },
    category: {
      cameras: 'Cameras',
      lenses: 'Lenses',
      lighting: 'Lighting',
      audio: 'Audio',
      stabilizers: 'Stabilizers',
      drones: 'Drones',
    },
    booking: {
      account: 'Account',
      myBookings: 'My Bookings',
      noBookings: 'No bookings yet',
      browseEquipment: 'Browse Equipment →',
      equipment: 'Equipment',
      period: 'Period',
      total: 'Total',
      status: 'Status',
      loadError: 'Failed to load bookings.',
      cancelError: 'Failed to cancel.',
      statusPending: 'PENDING',
      statusConfirmed: 'CONFIRMED',
      statusCancelled: 'CANCELLED',
      requestedBy: 'Requested by',
      confirm: 'Confirm',
      confirming: 'Confirming…',
      confirmError: 'Failed to confirm booking.',
    },
    search: {
      placeholder: 'Search equipment...',
      resultsFor: 'Results for ',
      noResults: 'Nothing found',
      equipmentGroup: 'Equipment',
      categoriesGroup: 'Categories',
      bookingsGroup: 'Bookings',
      loadError: 'Search failed. Please try again.',
    },
  },
  ru: {
    nav: {
      shop: 'Каталог',
      bookings: 'Мои бронирования',
      login: 'Вход',
      register: 'Регистрация',
      logout: 'Выход',
    },
    common: {
      brand: 'Gear Rental',
      items: 'товар',
      filter: 'Фильтр:',
      pricePerDay: 'Цена/день',
      min: 'От',
      max: 'До',
      availableOnly: 'Только доступные',
      apply: 'Применить',
      clear: 'Сбросить',
      all: 'Все',
      cancel: 'Отменить',
      cancelling: '...',
    },
    equipment: {
      allEquipment: 'Всё оборудование',
      noItems: 'Ничего не найдено',
      loadError: 'Не удалось загрузить оборудование.',
      notFound: 'Не найдено',
      backToCatalog: '← Каталог',
      catalog: 'Каталог',
      about: 'Описание',
      available: 'Доступно',
      unavailable: 'Недоступно',
      perDay: '/ день',
      rentalPeriod: 'Срок аренды',
      from: 'С',
      to: 'По',
      day: 'день',
      days: 'дней',
      checkAvailability: 'Проверить доступность',
      checking: 'Проверка...',
      bookNow: 'Забронировать',
      signInToBook: 'Войдите, чтобы забронировать',
      signIn: 'Войдите',
      signInHint: 'чтобы оформить бронирование',
      availableForDates: 'Доступно на выбранные даты',
      notAvailableForDates: 'Недоступно на выбранные даты',
      checkFailed: 'Ошибка проверки',
      bookingConfirmed: 'Бронирование подтверждено — см. «Мои бронирования»',
      bookingFailed: 'Не удалось забронировать — попробуйте ещё раз',
    },
    category: {
      cameras: 'Камеры',
      lenses: 'Объективы',
      lighting: 'Свет',
      audio: 'Звук',
      stabilizers: 'Стабилизаторы',
      drones: 'Дроны',
    },
    booking: {
      account: 'Аккаунт',
      myBookings: 'Мои бронирования',
      noBookings: 'Бронирований пока нет',
      browseEquipment: 'Выбрать оборудование →',
      equipment: 'Оборудование',
      period: 'Период',
      total: 'Итого',
      status: 'Статус',
      loadError: 'Не удалось загрузить бронирования.',
      cancelError: 'Не удалось отменить.',
      statusPending: 'ОЖИДАЕТ',
      statusConfirmed: 'ПОДТВЕРЖДЕНО',
      statusCancelled: 'ОТМЕНЕНО',
      requestedBy: 'Кто оформил',
      confirm: 'Подтвердить',
      confirming: 'Подтверждение…',
      confirmError: 'Не удалось подтвердить бронирование.',
    },
    search: {
      placeholder: 'Поиск оборудования...',
      resultsFor: 'Результаты: ',
      noResults: 'Ничего не найдено',
      equipmentGroup: 'Оборудование',
      categoriesGroup: 'Категории',
      bookingsGroup: 'Бронирования',
      loadError: 'Ошибка поиска. Попробуйте ещё раз.',
    },
  },
  kk: {
    nav: {
      shop: 'Каталог',
      bookings: 'Менің броньдарым',
      login: 'Кіру',
      register: 'Тіркелу',
      logout: 'Шығу',
    },
    common: {
      brand: 'Gear Rental',
      items: 'зат',
      filter: 'Сүзгі:',
      pricePerDay: 'Баға/күн',
      min: 'Бастап',
      max: 'Дейін',
      availableOnly: 'Тек қолжетімділер',
      apply: 'Қолдану',
      clear: 'Тазалау',
      all: 'Барлығы',
      cancel: 'Болдырмау',
      cancelling: '...',
    },
    equipment: {
      allEquipment: 'Барлық жабдық',
      noItems: 'Ештеңе табылмады',
      loadError: 'Жабдықты жүктеу мүмкін болмады.',
      notFound: 'Табылмады',
      backToCatalog: '← Каталог',
      catalog: 'Каталог',
      about: 'Сипаттама',
      available: 'Қолжетімді',
      unavailable: 'Қолжетімсіз',
      perDay: '/ тәулік',
      rentalPeriod: 'Жалдау мерзімі',
      from: 'Бастап',
      to: 'Дейін',
      day: 'тәулік',
      days: 'тәулік',
      checkAvailability: 'Қолжетімділікті тексеру',
      checking: 'Тексеру...',
      bookNow: 'Броньдау',
      signInToBook: 'Броньдау үшін кіріңіз',
      signIn: 'Кіріңіз',
      signInHint: 'бронь жасау үшін',
      availableForDates: 'Таңдалған күндерге қолжетімді',
      notAvailableForDates: 'Таңдалған күндерге қолжетімсіз',
      checkFailed: 'Тексеру қатесі',
      bookingConfirmed: 'Бронь расталды — «Менің броньдарым»-да қараңыз',
      bookingFailed: 'Броньдау мүмкін болмады — қайта көріңіз',
    },
    category: {
      cameras: 'Камералар',
      lenses: 'Объективтер',
      lighting: 'Жарық',
      audio: 'Дыбыс',
      stabilizers: 'Стабилизаторлар',
      drones: 'Дрондар',
    },
    booking: {
      account: 'Аккаунт',
      myBookings: 'Менің броньдарым',
      noBookings: 'Әзірге бронь жоқ',
      browseEquipment: 'Жабдық таңдау →',
      equipment: 'Жабдық',
      period: 'Мерзім',
      total: 'Барлығы',
      status: 'Күйі',
      loadError: 'Броньдарды жүктеу мүмкін болмады.',
      cancelError: 'Болдырмау мүмкін болмады.',
      statusPending: 'КҮТУДЕ',
      statusConfirmed: 'РАСТАЛДЫ',
      statusCancelled: 'БОЛДЫРМАЛДЫ',
      requestedBy: 'Өтінім иесі',
      confirm: 'Растау',
      confirming: 'Расталуда…',
      confirmError: 'Броньды растау мүмкін болмады.',
    },
    search: {
      placeholder: 'Жабдықты іздеу...',
      resultsFor: 'Нәтижелер: ',
      noResults: 'Ештеңе табылмады',
      equipmentGroup: 'Жабдық',
      categoriesGroup: 'Санаттар',
      bookingsGroup: 'Броньулар',
      loadError: 'Іздеу қатесі. Қайта көріңіз.',
    },
  },
};
