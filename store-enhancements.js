/* Small, dependency-free UX improvements layered over the existing storefront. */
(() => {
  "use strict";
  const grid = document.getElementById("productGrid");
  const search = document.getElementById("searchInput");
  const status = document.getElementById("catalogStatus");
  const cartToggle = document.getElementById("cartToggle");
  if (!grid || !search || !status) return;

  // Rebuild persisted cart lines from the trusted catalog instead of trusting old browser data.
  try {
    const validIds = new Set(products.map(product => product.id));
    cart = cart.filter(item => item && validIds.has(Number(item.id))).map(item => {
      const product = products.find(entry => entry.id === Number(item.id));
      const qty = Math.min(99, Math.max(1, Math.floor(Number(item.qty) || 1)));
      return { ...product, qty };
    });
    favorites = [...new Set(favorites.map(Number).filter(id => validIds.has(id)))];
    updateCart();
    localStorage.setItem("aziz-asool-favorites", JSON.stringify(favorites));
  } catch (error) {
    console.warn("تعذر تنظيف بيانات السلة المحلية:", error);
  }

  const clearSearch = document.createElement("button");
  clearSearch.type = "button";
  clearSearch.className = "search-clear";
  clearSearch.setAttribute("aria-label", "مسح البحث");
  clearSearch.textContent = "×";
  search.insertAdjacentElement("afterend", clearSearch);
  const syncSearch = () => {
    clearSearch.classList.toggle("is-visible", Boolean(search.value));
    clearSearch.setAttribute("aria-hidden", String(!search.value));
  };
  clearSearch.addEventListener("click", () => {
    search.value = "";
    search.dispatchEvent(new Event("input", { bubbles: true }));
    search.focus();
  });
  search.addEventListener("input", syncSearch);
  syncSearch();

  document.addEventListener("keydown", event => {
    const target = event.target;
    const typing = target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
    if (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      search.focus();
    }
  });

  const updateCatalogStatus = () => {
    const count = grid.querySelectorAll(".product-card").length;
    const term = search.value.trim();
    status.textContent = term
      ? (count ? "وجدنا " + count + " منتجاً تطابق بحثك." : "لا توجد نتائج مطابقة. جرّب كلمة أخرى.")
      : "يعرض المتجر " + count + " منتجاً في هذا القسم.";
  };
  const gridObserver = new MutationObserver(updateCatalogStatus);
  gridObserver.observe(grid, { childList: true });
  updateCatalogStatus();

  document.querySelectorAll("[data-filter]").forEach(button => {
    button.setAttribute("aria-pressed", button.classList.contains("active") ? "true" : "false");
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach(item => {
        item.setAttribute("aria-pressed", item.classList.contains("active") ? "true" : "false");
      });
    });
  });
  document.querySelectorAll("[data-category]").forEach(link => {
    link.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach(item => {
        item.setAttribute("aria-pressed", item.classList.contains("active") ? "true" : "false");
      });
    });
  });

  const decorateCards = () => {
    grid.querySelectorAll(".product-card").forEach(card => {
      const heading = card.querySelector("h3");
      const info = card.querySelector(".product-info");
      if (!heading || !info || info.querySelector("[data-share-product]")) return;
      const product = products.find(item => item.name === heading.textContent.trim());
      if (!product) return;
      const share = document.createElement("button");
      share.type = "button";
      share.className = "share-button";
      share.dataset.shareProduct = String(product.id);
      share.textContent = "مشاركة المنتج";
      share.setAttribute("aria-label", "مشاركة " + product.name);
      const details = info.querySelector("[data-details]");
      if (details) details.insertAdjacentElement("afterend", share);
      else info.appendChild(share);
    });
  };
  decorateCards();
  const cardObserver = new MutationObserver(decorateCards);
  cardObserver.observe(grid, { childList: true });

  grid.addEventListener("click", async event => {
    const button = event.target.closest("[data-share-product]");
    if (!button) return;
    const product = products.find(item => item.id === Number(button.dataset.shareProduct));
    if (!product) return;
    const shareData = {
      title: product.name + " | متجر عزيز أصول",
      text: "اكتشف " + product.name + " في متجر عزيز أصول. للاستفسار عن السعر والتوفر تواصل مع المتجر.",
      url: window.location.href.split("#")[0] + "#products"
    };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareData.text + " " + shareData.url);
        showToast("تم نسخ تفاصيل المنتج للمشاركة");
      } else {
        showToast("يمكنك نسخ اسم المنتج ومشاركته: " + product.name);
      }
    } catch (error) {
      if (error && error.name !== "AbortError") showToast("تعذرت المشاركة الآن");
    }
  });

  if (!document.querySelector(".mobile-store-bar")) {
    const bar = document.createElement("nav");
    bar.className = "mobile-store-bar";
    bar.setAttribute("aria-label", "اختصارات التسوق");
    bar.innerHTML = '<a href="#products">تصفح المنتجات <span aria-hidden="true">←</span></a><button type="button" id="mobileCartButton">سلة المشتريات <span id="mobileCartCount">0</span></button>';
    document.body.appendChild(bar);
    bar.querySelector("#mobileCartButton").addEventListener("click", () => cartToggle && cartToggle.click());
    const count = document.getElementById("cartCount");
    const mobileCount = document.getElementById("mobileCartCount");
    const syncCartCount = () => {
      mobileCount.textContent = count ? count.textContent : "0";
      if (cartToggle && count) cartToggle.setAttribute("aria-label", "عرض السلة، " + count.textContent + " قطعة");
    };
    if (count) new MutationObserver(syncCartCount).observe(count, { childList: true, characterData: true, subtree: true });
    syncCartCount();
  }

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.querySelector(".main-nav");
  if (menuToggle && mainNav) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", String(mainNav.classList.contains("open")));
    });
    mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
    }));
  }

  grid.addEventListener("error", event => {
    const image = event.target;
    if (image && image.tagName === "IMG" && image.closest(".product-card") && !image.dataset.fallbackApplied) {
      image.dataset.fallbackApplied = "true";
      image.alt = image.alt || "صورة المنتج غير متاحة حالياً";
      image.removeAttribute("src");
      image.closest(".product-image").classList.add("image-unavailable");
    }
  }, true);
})();
