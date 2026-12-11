import { PROJECT } from './project.config.js';

// Mozaika facts as published on biograpi.ge (project page, technical details), and the
// Bitrix24 catalogue for the apartment count. Nothing here is estimated.
const L = (ka, en, ru) => ({ ka, en, ru });
const S = (text) => L(text, text, text);
const row = (label, lines) => ({ label, lines });
const group = (title, rows) => ({ title, rows });

const facts = [
  group(L('მდებარეობა', 'Location', 'Расположение'), [
    row(L('მისამართი', 'Address', 'Адрес'), [PROJECT.address]),
    row(L('რუკა', 'Map', 'Карта'), [{ ...S(PROJECT.map.google), href: PROJECT.map.google }]),
  ]),
  group(L('სართულიანობა', 'Storeys', 'Этажность'), [
    row(L('სულ', 'In all', 'Всего'), [L('23 სართული', '23 floors', '23 этажа')]),
    row(L('კომერციული და საპარკინგე', 'Commercial and parking', 'Коммерция и паркинг'), [L('სართულები -1–4 (მხოლოდ წარწერა)', 'Floors -1 to 4 (label only)', 'Этажи с -1 по 4 (только подпись)')]),
    row(L('საცხოვრებელი', 'Residential', 'Жилые'), [L('სართულები 5–22', 'Floors 5–22', 'Этажи 5–22')]),
  ]),
  group(L('ბინები', 'Apartments', 'Квартиры'), [
    row(L('სულ', 'In all', 'Всего'), [L('184 ბინა, სართულზე 6–11', '184 apartments, 6–11 a floor', '184 квартиры, 6–11 на этаже')]),
  ]),
  group(L('ინფრასტრუქტურა', 'Amenities', 'Инфраструктура'), [
    row(L('ლიფტები', 'Lifts', 'Лифты'), [L('პრემიუმ ხარისხისა და სიმძლავრის', 'Premium, high-capacity', 'Премиум-класса, повышенной мощности')]),
  ]),
];

export const BLOCK_FACT_IDS = ['MZ'];
export const BLOCK_FACTS = { MZ: facts };

export function factLine(line, lang) {
  if (!line) return '';
  return line[lang] || line.en || line.ka || '';
}
