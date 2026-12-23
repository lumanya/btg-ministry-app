// Run with: npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { calmCaps, clock, seedTitle, videoLinkExpired } from './clips.ts';

test('all-caps Instagram titles read in sentence case', () => {
  assert.equal(seedTitle('DUNIA NI ULIMWENGU WA ROHONI.. KUSHINDWA KUELEWA HILI…'), 'Dunia ni ulimwengu wa rohoni.. kushindwa kuelewa hili…');
  assert.equal(seedTitle('FUNDISHO LA KRISTO HALIMBANI MTU'), 'Fundisho la Kristo halimbani mtu');
  assert.equal(seedTitle('“YESU NI BWANA”'), '“Yesu ni Bwana”');
});

test('titles that already use lower case are left alone', () => {
  assert.equal(seedTitle('The Vision of Paul'), 'The Vision of Paul');
});

test('clock', () => {
  assert.equal(clock(750), '12:30');
  assert.equal(clock(3725), '1:02:05');
});

test('calmCaps turns capitals into sentences, keeping names of God', () => {
  assert.equal(calmCaps('LIGHT FROM LIGHT. LIFE FROM LIFE IN CHRIST'), 'Light from light. Life from life in Christ');
  assert.equal(calmCaps('NINAKIRI\nYESU NI BWANA'), 'Ninakiri\nYesu ni Bwana');
  assert.equal(calmCaps('Already written well.'), 'Already written well.');
});

test('expired Instagram video links are spotted from their oe time', () => {
  const at = Date.UTC(2026, 11, 24, 6, 8, 42);
  const url = `https://scontent.cdninstagram.com/v.mp4?_nc_ht=x&oe=${Math.floor(at / 1000).toString(16).toUpperCase()}&_nc_sid=1`;
  assert.equal(videoLinkExpired(url, at - 60 * 60 * 1000), false);
  assert.equal(videoLinkExpired(url, at - 2 * 60 * 1000), true); // within the 5-minute margin
  assert.equal(videoLinkExpired(url, at + 1000), true);
  assert.equal(videoLinkExpired('https://x/v.mp4', at), false);
  assert.equal(videoLinkExpired(null, at), false);
});
