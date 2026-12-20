import { Lang } from './translations';

type LocalizedNames = Record<Lang, string>;

const cat = (en: string, ru: string, kk: string): LocalizedNames => ({ en, ru, kk });

// Keys include slugs and lowercase display-name variants so lookups work
// from either category_detail.name or a slug.
export const CATEGORY_DISPLAY: Record<string, LocalizedNames> = {
  cameras: cat('Cameras', 'Камеры', 'Камералар'),
  lenses: cat('Lenses', 'Объективы', 'Объективтер'),
  lighting: cat('Lighting', 'Освещение', 'Жарықтандыру'),
  audio: cat('Audio', 'Аудио', 'Аудио'),
  stabilizers: cat('Stabilizers', 'Стабилизаторы', 'Стабилизаторлар'),
  drones: cat('Drones', 'Дроны', 'Дрондар'),
  grip: cat('Grip', 'Операторское', 'Түсірілім жабдықтары'),
};

// Only titles with meaningful translated forms are mapped; pure brand/model
// names (Sony Alpha A7 IV, Canon RF 50mm f/1.2L USM, ...) intentionally fall
// back to the raw API name.
export const EQUIPMENT_DISPLAY: Record<string, LocalizedNames> = {
  '3-point lighting kit (softboxes)': {
    en: '3-Point Lighting Kit (Softboxes)',
    ru: 'Комплект света 3-Point (софтбоксы)',
    kk: '3-Point жарық жинағы (софтбокстар)',
  },
  'godox sl-200w led video light': {
    en: 'Godox SL-200W LED Video Light',
    ru: 'Светодиодный видеосвет Godox SL-200W',
    kk: 'Godox SL-200W жарықдиодты бейне жарығы',
  },
  'rode ntg5 shotgun microphone': {
    en: 'Rode NTG5 Shotgun Microphone',
    ru: 'Микрофон-пушка Rode NTG5',
    kk: 'Rode NTG5 бағытталған микрофоны',
  },
  'sony uwp-d21 wireless lav kit': {
    en: 'Sony UWP-D21 Wireless Lav Kit',
    ru: 'Радиосистема Sony UWP-D21 (петличка)',
    kk: 'Sony UWP-D21 сымсыз петличка жинағы',
  },
  'zoom f6 field recorder': {
    en: 'Zoom F6 Field Recorder',
    ru: 'Полевой рекордер Zoom F6',
    kk: 'Zoom F6 далалық рекордері',
  },
  'dji rs 3 pro gimbal': {
    en: 'DJI RS 3 Pro Gimbal',
    ru: 'Стабилизатор DJI RS 3 Pro',
    kk: 'Тұрақтандырғыш DJI RS 3 Pro',
  },
  'manfrotto 504x fluid head + 535 tripod': {
    en: 'Manfrotto 504X Fluid Head + 535 Tripod',
    ru: 'Масляная голова Manfrotto 504X + штатив 535',
    kk: 'Manfrotto 504X флюидтік басы + 535 штатив',
  },
  'edelkrone sliderplus pro (long)': {
    en: 'Edelkrone SliderPLUS Pro (Long)',
    ru: 'Слайдер Edelkrone SliderPLUS Pro (Long)',
    kk: 'Слайдер Edelkrone SliderPLUS Pro (Ұзын)',
  },
};
