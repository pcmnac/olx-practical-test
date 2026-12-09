import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

const pages = [
  {
    page: 1,
    total_pages: 2,
    ads: [
      {
        id: '1',
        title: 'Red bike',
        created: '10 Feb',
        description: 'A red bike',
        city_label: 'Warsaw',
        params: [['Brand', 'Acme']],
      },
    ],
  },
  {
    page: 2,
    total_pages: 2,
    ads: [
      {
        id: '2',
        title: 'Blue car',
        created: '11 Feb',
        description: 'A blue car',
        city_label: 'Krakow',
      },
    ],
  },
];

const wait = { timeout: 4000 };

describe('App', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => pages }),
    );
  });
  afterEach(() => vi.unstubAllGlobals());

  it('redirects to the list, opens an item and goes back to the page it came from', async () => {
    render(<App />);
    expect(await screen.findByText('Red bike', {}, wait)).toBeInTheDocument();
    expect(window.location.pathname).toBe('/list');

    await userEvent.click(
      within(screen.getByText('Red bike').closest('.card')).getByRole('link'),
    );
    expect(await screen.findByText(/A red bike/, {}, wait)).toBeInTheDocument();
    expect(screen.getByText('Brand')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('link', { name: /back/i }));
    expect(await screen.findByText('Red bike', {}, wait)).toBeInTheDocument();
    expect(window.location.search).toBe('?page=1');
  });

  it('shows the error when an item does not exist', async () => {
    window.history.pushState({}, '', '/list/unknown');
    render(<App />);
    expect(
      await screen.findByText('Item not found', {}, wait),
    ).toBeInTheDocument();
  });

  it('loads the page requested in the URL', async () => {
    window.history.pushState({}, '', '/list?page=2');
    render(<App />);
    expect(await screen.findByText('Blue car', {}, wait)).toBeInTheDocument();
  });
});
