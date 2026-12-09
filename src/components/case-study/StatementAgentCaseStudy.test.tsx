import { render, screen, within } from '@testing-library/react';
import { beforeAll, describe, expect, it } from 'vitest';

beforeAll(() => {
  // Simulate a visitor who prefers reduced motion: everything should render in its final state.
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
    }),
  });
});

const load = async () => (await import('./StatementAgentCaseStudy')).default;

describe('StatementAgentCaseStudy', () => {
  it('tells the four-part story with headings in order', async () => {
    const CaseStudy = await load();
    render(<CaseStudy />);

    const article = screen.getByRole('article', { name: /300 clients/i });
    const headings = within(article).getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(headings).toEqual([
      '300 clients.Every month.Typed in by hand.',
      'What it was costing',
      'An AI bookkeeper that learned how this firm works.',
      'Then we fixed the paperwork.',
    ]);
    expect(within(article).getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual(['Measured', 'Projected']);
    expect(screen.getByRole('link', { name: /build something like this/i })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('button', { name: /watch demo with sound/i })).toBeInTheDocument();
  });

  it('gives every animated number its final value, and shows final values with reduced motion', async () => {
    const CaseStudy = await load();
    const { container } = render(<CaseStudy />);

    for (const value of ['1.5 hours', '450 hours', '$189,000', '286 of 321', '375 hours', '$157,000']) {
      expect(screen.getByText(value, { selector: '.sr-only' })).toBeInTheDocument();
    }
    const visible = Array.from(container.querySelectorAll('[aria-hidden="true"] .absolute')).map((n) => n.textContent);
    expect(visible).toEqual(expect.arrayContaining(['1.5', '450', '$189,000', '286', '0', '375', '$157,000']));
  });

  it('keeps estimates labelled and never names the firm', async () => {
    const CaseStudy = await load();
    const { container } = render(<CaseStudy />);

    expect(screen.getByText(/our estimate: 1\.5 hours per client per month, at about \$35 an hour/i)).toBeInTheDocument();
    expect(screen.getByText(/projected at the firm’s target of 15 minutes/i)).toBeInTheDocument();
    expect(container.innerHTML).not.toMatch(/oakland|business & tax advisors/i);
    expect(container.innerHTML).not.toContain('—');
    for (const img of screen.getAllByRole('img')) {
      expect(img).toHaveAttribute('loading', 'lazy');
      expect(img).toHaveAttribute('width');
      expect(img).toHaveAttribute('height');
    }
  });
});
