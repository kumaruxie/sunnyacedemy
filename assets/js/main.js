/**
 * Payment Gateway Redirect Hook:
 * Replace "" with your live Razorpay / Cashfree / Cosmofeed checkout URL
 * when ready. While empty, CTA buttons smoothly scroll to the #enroll offer section.
 */
const PAYMENT_GATEWAY_URL = "";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sticky bottom bar visibility after scrolling past Hero
  const stickyBar = document.getElementById("stickyBar");
  const hero = document.getElementById("hero");

  if (stickyBar && hero) {
    const onScroll = () => {
      const rect = hero.getBoundingClientRect();
      if (rect.bottom < 80) {
        stickyBar.classList.add("visible");
      } else {
        stickyBar.classList.remove("visible");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 2. FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-btn");
    const panel = item.querySelector(".faq-panel");
    if (!btn || !panel) return;

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        const p = other.querySelector(".faq-panel");
        if (p) p.style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  // 3. Direct Payment Gateway Hook (only redirects if PAYMENT_GATEWAY_URL is set)
  if (PAYMENT_GATEWAY_URL && PAYMENT_GATEWAY_URL.trim() !== "") {
    document.querySelectorAll("[data-buy-cta]").forEach((el) => {
      el.setAttribute("href", PAYMENT_GATEWAY_URL);
    });
  }
});
