/**
 * One money formatter for the whole storefront.
 *
 * Amounts arrive from the server as floats/strings and every page used to
 * render them with its own ad-hoc helper ("$1234.56", "USD 1,234.56", ...).
 * Intl.NumberFormat gives one consistent, locale-correct result with the
 * thousands separator and the currency symbol or code, so the cart, the
 * pending page, the success page and the order-status page cannot drift
 * apart. The currency always comes from the order (or the store config),
 * never from a hardcoded '$'.
 */
export function formatMoney(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(Number(amount) || 0);
}
