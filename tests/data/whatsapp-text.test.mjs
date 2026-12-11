import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONTACT, whatsappHref, whatsappMessage } from '../../src/data/adapter.js';

// Mozaika has one building, so the unit line names the floor and the apartment only.
const unit = { block: 'MZ', floor: 14, number: '120' };
const expected = {
  ka: {
    project: 'გამარჯობა, Mozaika 3D ტურიდან გწერთ. [MOZAIKA-3D]',
    unit: 'გამარჯობა, Mozaika 3D ტურიდან გწერთ (სართული 14, ბინა 120). [MOZAIKA-3D]',
  },
  en: {
    project: "Hello, I'm writing from the Mozaika 3D tour. [MOZAIKA-3D]",
    unit: "Hello, I'm writing from the Mozaika 3D tour (floor 14, apt 120). [MOZAIKA-3D]",
  },
  ru: {
    project: 'Здравствуйте, пишу из 3D-тура Mozaika. [MOZAIKA-3D]',
    unit: 'Здравствуйте, пишу из 3D-тура Mozaika (этаж 14, кв. 120). [MOZAIKA-3D]',
  },
};

test('whatsapp text is the project line or the unit line, with no price or id', () => {
  for (const lang of ['ka', 'en', 'ru']) {
    const project = whatsappMessage(lang, null);
    const named = whatsappMessage(lang, unit);
    assert.equal(project, expected[lang].project);
    assert.equal(named, expected[lang].unit);
    assert.equal(named.includes('[MOZAIKA-3D]'), true);
    assert.equal(/\$|MZ-\d{2}-/.test(named), false);
    const href = whatsappHref(lang, unit);
    const url = new URL(href);
    assert.equal(url.searchParams.get('phone'), '995577353581');
    assert.equal(url.searchParams.get('text'), named);
    assert.equal(href.startsWith(`${CONTACT.whatsapp}&text=`), true);
    assert.equal(href.includes('tel:'), false);
  }
});
