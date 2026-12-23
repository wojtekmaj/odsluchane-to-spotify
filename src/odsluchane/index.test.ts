import fs from 'node:fs/promises';
import { describe, expect, it, vi } from 'vitest';

import { fetchWithRetry } from '../common/fetch.ts';
import { scrapeSongsFromSource } from './index.ts';

vi.mock(import('../common/fetch.ts'), () => ({
  fetchWithRetry: vi.fn(),
}));

describe('scrapeSongsFromSource', () => {
  it('reads songs in playlist order from a Radio ZET search page', async () => {
    const sourceUrl =
      'https://www.odsluchane.eu/szukaj.php?r=1&date=23-12-2026&time_from=10&time_to=12';
    const html = await fs.readFile(
      new URL('./fixtures/r1-2026-12-23-10-12.html', import.meta.url),
      'utf8',
    );
    vi.mocked(fetchWithRetry).mockResolvedValueOnce(new Response(html));

    const songs = await scrapeSongsFromSource(sourceUrl);

    expect(songs).toEqual([
      {
        playedAt: '10:07',
        rawLabel: 'Czerwone Gitary - Dzien Jeden W Roku',
        artist: 'Czerwone Gitary',
        title: 'Dzien Jeden W Roku',
        sourceUrl,
      },
      {
        playedAt: '10:09',
        rawLabel: 'Damiano David / Tyla / Nile Rodgers - Talk To Me',
        artist: 'Damiano David / Tyla / Nile Rodgers',
        title: 'Talk To Me',
        sourceUrl,
      },
      {
        playedAt: '10:13',
        rawLabel: 'Lady Gaga - Poker Face',
        artist: 'Lady Gaga',
        title: 'Poker Face',
        sourceUrl,
      },
      {
        playedAt: '10:17',
        rawLabel: 'Kuba I Kuba - Chłopaki',
        artist: 'Kuba I Kuba',
        title: 'Chłopaki',
        sourceUrl,
      },
      {
        playedAt: '10:20',
        rawLabel: 'Sugababes - Push The Button',
        artist: 'Sugababes',
        title: 'Push The Button',
        sourceUrl,
      },
    ]);
  });
});
