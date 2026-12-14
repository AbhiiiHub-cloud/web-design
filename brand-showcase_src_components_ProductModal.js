export function ProductModal() {
  return `
    <div class="modal-backdrop" data-close-modal hidden></div>
    <section class="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-hidden="true">
      <button class="modal-close" type="button" aria-label="Close product details">×</button>
      <div class="modal-visual"></div>
      <div class="modal-copy">
        <p class="eyebrow modal-category"></p>
        <h2 id="modal-title"></h2>
        <p class="modal-description"></p>
        <div class="purchase-options">
          <label class="purchase-option selected">
            <input type="radio" name="purchase-type" value="one-time" checked />
            <span>One-Time Purchase</span><strong class="one-time-price"></strong>
          </label>
          <label class="purchase-option">
            <input type="radio" name="purchase-type" value="refill" />
            <span>30-Day Auto-Refill <b>SAVE 15%</b></span><strong class="refill-price"></strong>
          </label>
        </div>
        <button class="button modal-add" type="button">ADD TO BAG <span class="modal-add-price"></span></button>
        <h3 class="facts-heading">SUPPLEMENT FACTS <span>PER SERVING</span></h3>
        <table class="facts-table"><tbody></tbody></table>
        <div class="lab-badges">
          <span>FSSAI</span><span>GMP</span><span>3RD-PARTY LAB TESTED</span>
        </div>
        <p class="credential-note">Brand standards shown; verify current product and batch documentation before sale.</p>
      </div>
    </section>`;
}