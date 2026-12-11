// Header, menu and footer strings added in the Maison rebuild (kept out of en.ts so ru.ts/uz.ts keep their shape).
import type { SectionStrings } from '@/lib/i18n';

const en = { lali: 'Lali', language: 'Language', telegram: 'Telegram' };
export default {
  en,
  ru: { lali: 'Лали', language: 'Язык', telegram: 'Telegram' },
  uz: { lali: 'Lali', language: 'Til', telegram: 'Telegram' },
} satisfies SectionStrings<typeof en>;
