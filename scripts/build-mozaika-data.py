#!/usr/bin/env python3
"""Build public/data/apartments.json for Mozaika from a Bitrix24 catalogue export.

Input: scripts/mozaika-bitrix-2026-12-10.txt, one row per apartment, rows separated by ';':
  floor, number, total m2, living m2, summer m2, status code, price USD (0 unless available), view code, side index
It was read (read-only) from the Bitrix24 product catalogue, section MOZAIKA, property ფართის ტიპი = ბინა.
It holds no client or deal data.

The catalogue has no apartment type, no room count and no floor drawings for Mozaika, so the site
shows area, view and side only. Prices are stored only for available apartments.

Usage: python3 -I scripts/build-mozaika-data.py
"""
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'scripts' / 'mozaika-bitrix-2026-12-10.txt'
OUT = ROOT / 'public' / 'data' / 'apartments.json'
SNAPSHOT = {'date': '2026-12-10', 'time': '21:48'}
BLOCK = 'MZ'
STATUS = {'A': 'available', 'R': 'reserved', 'S': 'sold', 'Q': 'queue', 'N': 'nfs'}
# The catalogue's "ხედი" values (one misspelling folded in).
VIEW = {
    's': {'ka': 'გაზაფხულის ქუჩა', 'en': 'Gazapkhuli Street', 'ru': 'ул. Газапхули'},
    'y': {'ka': 'გამწვანებული ეზო', 'en': 'Landscaped yard', 'ru': 'Озеленённый двор'},
    'b': {'ka': 'გაზაფხულის ქუჩა და ეზო', 'en': 'Street and yard', 'ru': 'Улица и двор'},
}
# The catalogue's "მხარე" values in the order of the export, as compass codes.
SIDES = ['W/N/E', 'E', 'W/S/E', 'W', 'N/E', 'S/E', 'S/W/SW', 'W/N', 'E/N', 'W/S', 'W', 'N/E/W', 'E/S/W']


def main():
    rows = [r.split(',') for r in SRC.read_text(encoding='utf-8').strip().split(';')]
    apts = []
    for pos, r in enumerate(rows, 1):
        floor, number, total, living, summer, st, price, view, side = r
        status = STATUS[st]
        a = {
            'id': f'{BLOCK}-{int(floor):02d}-{int(number):03d}',
            'block': BLOCK,
            'floor': int(floor),
            'number': str(int(number)),
            'position': pos,
            'type_key': 'MZ-APT',
            'area_m2': round(float(total), 2),
            'living_m2': round(float(living), 2),
            'summer_m2': round(float(summer), 2),
            'status': status,
            'orientation': SIDES[int(side)],
            'view': VIEW[view],
            'source': 'bitrix24',
        }
        if status == 'available' and float(price) > 0:
            p = float(price)
            a['price_usd'] = int(p) if p == int(p) else round(p, 2)
            a['price_per_m2_usd'] = round(p / a['area_m2'], 2)
        apts.append(a)
    if len(apts) != 184:
        raise SystemExit(f'expected 184 apartments, got {len(apts)}')
    per_floor = Counter(a['floor'] for a in apts)
    doc = {
        'schema_version': 2,
        'meta': {
            'project': 'Mozaika by Biograpi Living',
            'updated': SNAPSHOT['date'],
            'residential_floors': [5, 22],
            'notes': [
                '184 apartments on floors 5–22 (Bitrix24 catalogue, section MOZAIKA, apartments only).',
                f"Status and list price are the Bitrix24 catalog snapshot of {SNAPSHOT['date']} {SNAPSHOT['time']} Asia/Tbilisi. Prices are stored only for available apartments.",
                'The catalogue has no apartment type, room count or floor drawing for Mozaika: the site shows area, view and side.',
            ],
            'site_snapshot': {'date': SNAPSHOT['date'], 'time': SNAPSHOT['time'], 'note': 'Bitrix24 catalog, read-only'},
        },
        'blocks': [{
            'id': BLOCK,
            'name': {'ka': 'მოზაიკა', 'en': 'Mozaika', 'ru': 'Мозаика'},
            'floors': 22,
            'residential_floors': [5, 22],
            'has_data': True,
            'apartments_per_floor': max(per_floor.values()),
        }],
        'types': [{'key': 'MZ-APT', 'block': BLOCK, 'kind': 'apartment', 'bedrooms': None}],
        'apartments': apts,
    }
    OUT.write_text(json.dumps(doc, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    c = Counter(a['status'] for a in apts)
    print(f'wrote {OUT.relative_to(ROOT)}: {len(apts)} apartments, {dict(c)}')


if __name__ == '__main__':
    main()
