// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ProductBuy } from '@/components/ProductBuy';
import { getProduct, type Product } from '@/lib/catalog';

const add = vi.fn();
vi.mock('next/navigation', () => ({ useParams: () => ({ lang: 'en' }) }));
vi.mock('@/components/Shell', () => ({ useBag: () => ({ lines: [], add, open: vi.fn() }) }));
// jsdom has no IntersectionObserver
vi.stubGlobal('IntersectionObserver', class { observe() {} disconnect() {} });
afterEach(() => { cleanup(); add.mockReset(); });

const base = getProduct('black-tulle-gown')!;
const addButtons = () => screen.getAllByRole('button', { name: 'Add to bag', hidden: false });

test('no sizes in the catalogue: atelier note, Add enabled and adds without a size', () => {
  render(<ProductBuy product={base} />);
  expect(screen.getByText('Size confirmed with the atelier after your request')).toBeTruthy();
  const [btn] = addButtons();
  expect((btn as HTMLButtonElement).disabled).toBe(false);
  fireEvent.click(btn);
  expect(add).toHaveBeenCalledWith(base.slug, null);
});

test('sizes, none chosen: Add disabled with "Choose a size"; sold-out size disabled; choosing enables Add', () => {
  const p: Product = { ...base, sizes: [{ label: 'S', available: true }, { label: 'M', available: false }] };
  render(<ProductBuy product={p} />);
  const [btn] = addButtons();
  expect((btn as HTMLButtonElement).disabled).toBe(true);
  expect(document.getElementById(btn.getAttribute('aria-describedby')!)?.textContent).toBe('Choose a size');
  expect((screen.getByRole('radio', { name: 'M' }) as HTMLInputElement).disabled).toBe(true);
  fireEvent.click(screen.getByRole('radio', { name: 'S' }));
  expect((btn as HTMLButtonElement).disabled).toBe(false);
  fireEvent.click(btn);
  expect(add).toHaveBeenCalledWith(base.slug, 'S');
});
