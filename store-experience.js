/* Customer-first improvements: product details and a guided WhatsApp checkout. */
(() => {
  const grid = document.getElementById("productGrid");
  if (!grid || !Array.isArray(products)) return;

  const detailsDialog = document.createElement("dialog");
  detailsDialog.className = "store-dialog product-dialog";
  detailsDialog.setAttribute("aria-labelledby", "productDialogTitle");
  detailsDialog.innerHTML = `
    <form method="dialog" class="dialog-close-form"><button class="dialog-close" aria-label="إغلاق">×</button></form>
    <div id="productDialogContent"></div>`;
  document.body.appendChild(detailsDialog);

  const checkoutDialog = document.createElement("dialog");
  checkoutDialog.className = "store-dialog checkout-dialog";
  checkoutDialog.setAttribute("aria-labelledby", "checkoutDialogTitle");
  checkoutDialog.innerHTML = `
    <form id="customerCheckoutForm" class="checkout-form">
      <button type="button" class="dialog-close" data-close-checkout aria-label="إغلاق">×</button>
      <span class="eyebrow">خطوة أخيرة</span>
      <h2 id="checkoutDialogTitle">بيانات توصيل طلبك</h2>
      <p class="dialog-intro">أدخل بيانات التواصل والعنوان. سنتواصل معك لتأكيد توفر المنتجات وتكلفة وموعد التوصيل قبل اعتماد الطلب.</p>
      <label>الاسم الكامل<input name="customerName" autocomplete="name" required maxlength="80" placeholder="اسمك الكامل"></label>
      <label>رقم الهاتف<input name="customerPhone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="24" placeholder="مثال: 09xxxxxxxx"></label>
      <label>الولاية / المنطقة<input name="customerRegion" autocomplete="address-level1" required maxlength="80" placeholder="الولاية أو المنطقة"></label>
      <label>العنوان بالتفصيل<textarea name="customerAddress" autocomplete="street-address" required maxlength="300" rows="3" placeholder="المدينة، الحي، أقرب علامة مميزة"></textarea></label>
      <label>طريقة الدفع<select name="payment"><option value="الدفع عند الاستلام">الدفع عند الاستلام</option></select></label>
      <label>ملاحظات إضافية<textarea name="notes" maxlength="300" rows="2" placeholder="اختياري"></textarea></label>
      <div class="checkout-privacy">لن تُحفظ هذه البيانات في الموقع؛ ستُرسل إلى متجر أصول عبر واتساب عند الضغط على إرسال الطلب.</div>
      <button class="primary-button checkout-submit" type="submit">متابعة وإرسال الطلب عبر واتساب</button>
    </form>`;
  document.body.appendChild(checkoutDialog);

  function decorateCards() {
    grid.querySelectorAll(".product-card").forEach(card => {
      if (card.querySelector("[data-details]")) return;
      const heading = card.querySelector("h3");
      if (!heading) return;
      const product = products.find(item => item.name === heading.textContent.trim());
      if (!product) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "details-button";
      button.dataset.details = String(product.id);
      button.textContent = "التفاصيل";
      card.querySelector(".product-info").insertBefore(button, card.querySelector(".product-bottom"));
    });
  }

  const observer = new MutationObserver(decorateCards);
  observer.observe(grid, { childList: true });
  decorateCards();

  grid.addEventListener("click", event => {
    const button = event.target.closest("[data-details]");
    if (!button) return;
    const product = products.find(item => item.id === Number(button.dataset.details));
    if (!product) return;
    const content = document.getElementById("productDialogContent");
    const price = product.price == null ? "السعر يُؤكد عبر واتساب قبل اعتماد الطلب" : formatPrice(product.price);
    content.innerHTML = `
      <img class="dialog-product-image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">
      <span class="product-category">${escapeHTML(product.category)}</span>
      <h2 id="productDialogTitle">${escapeHTML(product.name)}</h2>
      <p class="dialog-product-price">${price}</p>
      <p class="dialog-intro">لضمان دقة المعلومات، يرجى التواصل معنا لتأكيد المواصفات والتوفر قبل إتمام الطلب. الصورة المعروضة من كتالوج المورد وقد تتغير الألوان والمخزونات.</p>
      <div class="dialog-trust-note">التوصيل وتكلفته وموعده يتم تأكيدها معك قبل اعتماد الطلب.</div>
      ${product.supplierUrl ? `<div class="dialog-trust-note">موديل المورد: ${escapeHTML(product.supplierCode)}. ${escapeHTML(product.supplierPrice)}. <a href="${escapeHTML(product.supplierUrl)}" target="_blank" rel="noopener noreferrer">عرض المنتج لدى المورد</a></div>` : ""}
      <button class="primary-button dialog-add-button" type="button" data-dialog-add="${product.id}">أضف إلى السلة</button>`;
    detailsDialog.showModal();
  });

  detailsDialog.addEventListener("click", event => {
    if (event.target === detailsDialog) detailsDialog.close();
    const add = event.target.closest("[data-dialog-add]");
    if (!add) return;
    const productId = add.dataset.dialogAdd;
    detailsDialog.close();
    const cardButton = grid.querySelector('[data-add="' + productId + '"]');
    if (cardButton) cardButton.click();
  });

  const checkoutButton = document.getElementById("checkoutButton");
  checkoutButton.addEventListener("click", event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!cart.length) {
      showToast("أضف بعض المنتجات أولاً");
      return;
    }
    openCart(false);
    checkoutDialog.showModal();
  }, true);

  checkoutDialog.addEventListener("click", event => {
    if (event.target === checkoutDialog || event.target.closest("[data-close-checkout]")) checkoutDialog.close();
  });

  document.getElementById("customerCheckoutForm").addEventListener("submit", event => {
    event.preventDefault();
    if (!cart.length) {
      checkoutDialog.close();
      showToast("السلة فارغة؛ أضف المنتجات من جديد");
      return;
    }
    const form = new FormData(event.currentTarget);
    const name = String(form.get("customerName") || "").trim();
    const phone = String(form.get("customerPhone") || "").trim();
    const region = String(form.get("customerRegion") || "").trim();
    const address = String(form.get("customerAddress") || "").trim();
    const notes = String(form.get("notes") || "").trim();
    if (!name || !phone || !region || !address) return;
    const normalizedPhone = phone.replace(/[\s()-]/g, "");
    if (!/^\+?\d{8,15}$/.test(normalizedPhone)) {
      showToast("يرجى إدخال رقم هاتف صحيح مع رمز الدولة عند الحاجة");
      event.currentTarget.elements.customerPhone.focus();
      return;
    }
    const total = cart.some(item => item.price == null)
      ? "يُحدد بعد تأكيد أسعار المنتجات"
      : formatPrice(cart.reduce((sum, item) => sum + item.price * item.qty, 0));
    const lines = cart.map(item =>
      "- " + item.name + " × " + item.qty + " — " +
      (item.price == null ? "السعر عند الطلب" : formatPrice(item.price * item.qty))
    );
    const message = [
      "مرحباً، أود تأكيد طلب من متجر عزيز أصول.",
      "",
      "المنتجات:",
      ...lines,
      "",
      "الإجمالي المبدئي: " + total,
      "الاسم: " + name,
      "الهاتف: " + phone,
      "الولاية / المنطقة: " + region,
      "العنوان: " + address,
      "طريقة الدفع: " + String(form.get("payment")),
      notes ? "ملاحظات: " + notes : ""
    ].filter(Boolean).join("\n");
    const url = "https://wa.me/249111040532?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener,noreferrer");
    checkoutDialog.close();
    showToast("تم تجهيز طلبك؛ أرسله في واتساب لتأكيده");
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (detailsDialog.open) detailsDialog.close();
      if (checkoutDialog.open) checkoutDialog.close();
    }
  });
})();