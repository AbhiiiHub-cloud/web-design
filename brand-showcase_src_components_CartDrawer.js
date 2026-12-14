export function CartDrawer() {
  return `
    <div class="cart-backdrop" data-close-cart hidden></div>
    <aside class="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" aria-hidden="true">
      <div class="cart-header">
        <h2 id="cart-title">YOUR BAG <span class="cart-count-label">(0)</span></h2>
        <button class="cart-close" type="button" aria-label="Close bag">×</button>
      </div>
      <div class="shipping-meter">
        <p class="shipping-message">ADD <strong class="shipping-remaining">₹1,499</strong> FOR FREE SHIPPING</p>
        <div class="shipping-track"><span></span></div>
      </div>
      <div class="cart-items"></div>
      <p class="cart-empty">YOUR BAG IS CURRENTLY EMPTY.</p>
      <div class="cart-footer" hidden>
        <div class="cart-discount" hidden></div>
        <div class="cart-subtotal-row"><span>SUBTOTAL</span><strong class="cart-subtotal"></strong></div>
        <p class="cart-tax-note">Taxes calculated at checkout.</p>
        <button class="button checkout-button" type="button" disabled>CONTINUE TO CHECKOUT <span>↗</span></button>
        <small>Checkout integration required before launch.</small>
      </div>
    </aside>`;
}