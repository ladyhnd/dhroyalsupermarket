/* =========================================================
   DH ROYAL SUPERMARKET — DEPARTMENT CATALOG MODALS & UI SCRIPT
   ========================================================= */

const DEPARTMENTS_CATALOG = {
  produce: {
    key: "produce",
    eyebrow: "Department 01 • Fresh Daily",
    title: "Fresh Produce & Farm Staples",
    subtitle: "Handpicked seasonal harvest, grains, tubers, and everyday cooking staples priced in Nigerian Naira (₦).",
    defaultInquiryType: "bulk-retail",
    items: [
      {
        name: "Ripe Roma & Plum Tomatoes",
        price: "₦2,800",
        size: "2.5 kg Basket",
        material: "Woven palm/rattan basket + breathable liner",
        origin: "Jos & Northern Farm Belt",
        description: "Firm, vibrant red tomatoes selected daily for stews, sauces, and fresh salads.",
        image: "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Sweet Bell Peppers (Tatashe & Mix)",
        price: "₦3,500",
        size: "1.5 kg Pack",
        material: "Ventilated food-grade produce crate/bag",
        origin: "Local Partner Farms",
        description: "Crisp, aromatic peppers ideal for jollof base, stir-fries, and grilled dishes.",
        image: "https://images.unsplash.com/photo-1626296282654-4f1764d1e4f1?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Crunchy Orange Carrots",
        price: "₦1,800",
        size: "1.2 kg Bundle",
        material: "Perforated LDPE fresh-keep bag",
        origin: "Highland Farms",
        description: "Sweet, snap-fresh carrots washed and graded for soups, rice dishes, and juicing.",
        image: "https://images.unsplash.com/photo-1589307006150-0f2b0d11b7b2?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Fresh Green Cabbage Heads",
        price: "₦2,200",
        size: "2 Heads (~2.0 kg)",
        material: "Natural outer leaf wrap + food film",
        origin: "Seasonal Farm Harvest",
        description: "Tight, crisp green leaves suited for coleslaw, salads, and sautéed greens.",
        image: "https://images.unsplash.com/photo-1606631884144-8f7f382d1ee5?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Tender Broccoli Florets",
        price: "₦3,200",
        size: "750 g Tray",
        material: "Recyclable food tray + breathable wrap",
        origin: "Cold-Chain Farm Supply",
        description: "Dense, nutrient-rich green florets ready for steaming, roasting, or wok cooking.",
        image: "https://images.unsplash.com/photo-1612871490658-2347f0e7d837?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Purple Garden Eggplant",
        price: "₦2,400",
        size: "1.5 kg Pack",
        material: "Kraft/mesh produce pouch",
        origin: "Regional Growers",
        description: "Glossy, tender purple eggplants for stews, roasting, and hearty sides.",
        image: "https://images.unsplash.com/photo-1619701748624-3f3a85912b26?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Creamy Cauliflower Heads",
        price: "₦2,900",
        size: "1.0 kg Pack",
        material: "Food-safe protective wrap",
        origin: "Fresh Produce Aisle",
        description: "Compact white curds great for roasting, rice alternatives, and creamy soups.",
        image: "https://images.unsplash.com/photo-1627983175795-0b0b6b4d4fba?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Long-Grain Parboiled Rice Bag",
        price: "₦42,500",
        size: "25 kg Sack",
        material: "Heavy-duty woven polypropylene sack",
        origin: "Milled Grain Staple",
        description: "Stone-free, non-sticky parboiled rice grains for family kitchens and events.",
        image: "images/dept-produce.jpg"
      },
      {
        name: "Golden Refined Cooking Oil",
        price: "₦14,800",
        size: "4 Litre Jerrycan",
        material: "BPA-free HDPE food-grade jug with tamper seal",
        origin: "Refined Culinary Oil",
        description: "Clear, high-smoke-point cooking oil for frying, baking, and everyday meal prep.",
        image: "https://images.unsplash.com/photo-1626056087728-05c3d180911a?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  beverages: {
    key: "beverages",
    eyebrow: "Department 02 • Beverages & Snacks",
    title: "Beverages, Dairy & Pantry",
    subtitle: "Refreshments, morning coffee & tea, dairy essentials, and pantry snacks for home or office.",
    defaultInquiryType: "corporate-pantry",
    items: [
      {
        name: "Pure Table Bottled Water Pack",
        price: "₦3,600",
        size: "12 x 75 cl Pack",
        material: "Recyclable PET bottles + shrink-wrap film",
        origin: "Hygienic Bottling Line",
        description: "Crisp, balanced drinking water convenient for desks, meetings, and home fridges.",
        image: "images/dept-beverages.jpg"
      },
      {
        name: "Roasted Arabica & Robusta Coffee",
        price: "₦8,900",
        size: "250 g Tin / Pouch",
        material: "Aroma-lock foil pouch / coated metal tin",
        origin: "Roasted Ground & Instant",
        description: "Rich, full-bodied morning coffee blend suited for drip brewers, presses, and mugs.",
        image: "https://images.unsplash.com/photo-1516213335993-159eca2981af?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Iced & Cold-Brew Ready Coffee",
        price: "₦4,500",
        size: "6 x 330 ml Bottles",
        material: "Food-grade glass/PET bottles with screw caps",
        origin: "Chilled Beverage Shelf",
        description: "Smooth chilled coffee drinks for afternoon boosts and quick team refreshments.",
        image: "https://images.unsplash.com/photo-1509635214689-98ef31ec7e82?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Full-Cream Liquid & Evaporated Milk",
        price: "₦6,400",
        size: "6 x 170 g / 1 L Pack",
        material: "Aseptic Tetra Pak / tinplate with pull tab",
        origin: "Dairy & Breakfast Aisle",
        description: "Creamy dairy milk for tea, coffee, cereal bowls, and baking recipes.",
        image: "images/corp-pantry.jpg"
      },
      {
        name: "100% Tropical Fruit Juice Cartons",
        price: "₦7,800",
        size: "6 x 1 Litre Carton",
        material: "Multi-layer aseptic paperboard carton",
        origin: "Fruit Beverage Line",
        description: "Refreshing fruit juice blend packed with vitamin C for family meals and guests.",
        image: "images/dept-beverages.jpg"
      },
      {
        name: "Toasted Oat & Honey Granola",
        price: "₦5,200",
        size: "750 g Stand Pouch",
        material: "Resealable matte food-grade pouch",
        origin: "Breakfast Pantry",
        description: "Crunchy toasted oats and grains that pair easily with milk, yogurt, or fruit.",
        image: "images/corp-pantry.jpg"
      },
      {
        name: "Golden Butter Cream Crackers",
        price: "₦2,100",
        size: "400 g Family Pack",
        material: "Moisture-barrier BOPP inner sleeves + carton",
        origin: "Bakery & Snack Aisle",
        description: "Light, crisp crackers ideal with spreads, cheese, tea, or mid-day snacking.",
        image: "images/dept-beverages.jpg"
      },
      {
        name: "Classic Herbal & Black Tea Bags",
        price: "₦3,400",
        size: "100 Tea Bags (200 g)",
        material: "Unbleached paper tea bags + outer box",
        origin: "Hot Beverage Selection",
        description: "Fragrant tea bags for warm morning cups and soothing evening infusions.",
        image: "https://images.unsplash.com/photo-1516213335993-159eca2981af?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Smooth Peanut & Nut Spread",
        price: "₦4,100",
        size: "510 g Jar",
        material: "Clear food-grade jar with safety lid",
        origin: "Pantry Spreads",
        description: "Richly ground nut spread for toast, sandwiches, and quick energy snacks.",
        image: "images/corp-pantry.jpg"
      }
    ]
  },

  household: {
    key: "household",
    eyebrow: "Department 03 • Home & Hygiene",
    title: "Household & Cleaning Essentials",
    subtitle: "Reliable laundry care, dishwashing liquids, surface cleaners, tissues, and hygiene staples.",
    defaultInquiryType: "bulk-retail",
    items: [
      {
        name: "Concentrated Dishwashing Liquid",
        price: "₦2,600",
        size: "1 Litre Bottle",
        material: "Recyclable HDPE bottle + flip-top cap",
        origin: "Kitchen & Dish Care",
        description: "Grease-cutting formula that rinses clean on plates, glassware, and cookware.",
        image: "images/dept-household.jpg"
      },
      {
        name: "Multi-Surface Antibacterial Spray",
        price: "₦3,300",
        size: "750 ml Trigger Bottle",
        material: "High-density plastic bottle + trigger sprayer",
        origin: "Surface Sanitation",
        description: "Fast-drying cleaner for countertops, dining tables, tiles, and high-touch areas.",
        image: "https://images.unsplash.com/photo-1555955208-94f6fafea771?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Ultra-Soft 2-Ply Bath Tissue",
        price: "₦4,800",
        size: "12 Rolls Mega Pack",
        material: "Virgin/recycled tissue paper + outer bag",
        origin: "Paper & Tissue Aisle",
        description: "Absorbent, strong 2-ply rolls designed for everyday home and washroom comfort.",
        image: "images/corp-consumables.jpg"
      },
      {
        name: "Antibacterial Liquid Hand Wash",
        price: "₦2,950",
        size: "500 ml Pump Bottle",
        material: "Recyclable PET/HDPE bottle + pump dispenser",
        origin: "Personal Hygiene",
        description: "Gentle cleansing hand soap with a fresh scent that leaves skin feeling clean.",
        image: "https://images.unsplash.com/photo-1555955208-94f6fafea771?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Heavy-Duty Laundry Detergent",
        price: "₦6,200",
        size: "2 kg Pack",
        material: "Laminated moisture-resistant detergent bag",
        origin: "Laundry Care",
        description: "Effective stain-lifting laundry detergent formulated for whites and colored fabrics.",
        image: "images/dept-household.jpg"
      },
      {
        name: "Dual-Action Kitchen Scrub Sponges",
        price: "₦1,450",
        size: "6-Piece Value Pack",
        material: "Cellulose foam + non-scratch scouring fiber",
        origin: "Cleaning Tools",
        description: "Durable sponges built to tackle baked-on residue without scratching cookware.",
        image: "https://images.unsplash.com/photo-1548289037-3c1bb8f6fd1d?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Drawstring Refuse & Trash Bags",
        price: "₦3,100",
        size: "30 Bags (50 L Roll)",
        material: "Tear-resistant LLDPE polyethylene film",
        origin: "Waste & Bin Liners",
        description: "Leak-resistant bin liners sized for kitchen bins, office wastebaskets, and bins.",
        image: "images/corp-consumables.jpg"
      },
      {
        name: "C-Fold & Interleaved Paper Towels",
        price: "₦5,500",
        size: "20 Packs x 150 Sheets",
        material: "Absorbent paper sheets + protective sleeve",
        origin: "Washroom & Kitchen Care",
        description: "Convenient folded hand towels for quick drying in busy kitchens and offices.",
        image: "images/corp-consumables.jpg"
      },
      {
        name: "Citrus & Linen Room Freshener",
        price: "₦2,750",
        size: "300 ml Aerosol Can",
        material: "Recyclable steel/aluminum aerosol canister",
        origin: "Home & Office Freshness",
        description: "Light, inviting fragrance mist that refreshes living rooms, lounges, and halls.",
        image: "images/dept-household.jpg"
      }
    ]
  },

  corporate: {
    key: "corporate",
    eyebrow: "Department 04 • B2B & Bulk",
    title: "Corporate Pantry & Bulk Supply",
    subtitle: "Carton and weekly replenishment bundles with consolidated invoicing for offices and teams.",
    defaultInquiryType: "corporate-pantry",
    items: [
      {
        name: "Weekly Office Pantry Starter Bundle",
        price: "₦48,000",
        size: "15–20 Staff / Week",
        material: "Corrugated carton + sealed inner packs",
        origin: "Corporate Pantry Line",
        description: "Balanced weekly mix of water packs, coffee, tea, milk, and biscuits for small teams.",
        image: "images/corp-pantry.jpg"
      },
      {
        name: "Executive Boardroom Hospitality Crate",
        price: "₦36,500",
        size: "24-Count Assorted Case",
        material: "Divided corrugated display/shipping carton",
        origin: "Executive Supply",
        description: "Curated beverages, bottled water, and light snacks ready for client meetings.",
        image: "images/dept-corporate.jpg"
      },
      {
        name: "Bottled Table Water Wholesale Carton",
        price: "₦6,800",
        size: "20 x 75 cl Carton",
        material: "Recyclable PET bottles + heavy carton",
        origin: "Bulk Hydration",
        description: "High-volume water carton ideal for reception areas, offices, and training rooms.",
        image: "images/dept-corporate.jpg"
      },
      {
        name: "Office Coffee & Tea Station Bulk Kit",
        price: "₦29,400",
        size: "300+ Servings Bundle",
        material: "Foil pouches, tea boxes & sealed milk tins",
        origin: "Breakroom Essentials",
        description: "High-yield coffee, tea bags, and creamer/milk bundle for daily staff stations.",
        image: "images/corp-pantry.jpg"
      },
      {
        name: "Monthly Facility Hygiene Carton",
        price: "₦41,000",
        size: "Bulk Janitorial Case",
        material: "Reinforced corrugated shipping carton",
        origin: "Facility & Hygiene",
        description: "Combined case of bath tissue, hand wash refills, surface spray, and bin liners.",
        image: "images/corp-consumables.jpg"
      },
      {
        name: "Assorted Snack & Biscuit Carton",
        price: "₦24,500",
        size: "36 Individual Packs",
        material: "Sealed snack wrappers + master carton",
        origin: "Team Breakroom",
        description: "Variety pack of crackers, cookies, and nut snacks for afternoon staff energy.",
        image: "images/dept-corporate.jpg"
      },
      {
        name: "Commercial Dish & Surface Care Pack",
        price: "₦19,800",
        size: "4 x 4 L Gallons",
        material: "Heavy-duty HDPE gallon jugs + carton",
        origin: "Pantry Sanitation",
        description: "Large-format dishwashing and multi-purpose cleaner jugs for frequent restocking.",
        image: "images/corp-consumables.jpg"
      },
      {
        name: "Staff Event & Seminar Refreshment Box",
        price: "₦55,000",
        size: "50-Guest Supply Pack",
        material: "Food-grade packs + heavy-duty cartons",
        origin: "Corporate Events",
        description: "Ready-to-serve drinks, snacks, and napkins planned for workshops and team days.",
        image: "images/dept-corporate.jpg"
      },
      {
        name: "Custom Weekly Restock Subscription",
        price: "₦75,000",
        size: "Tailored Headcount Plan",
        material: "Custom-packed cartons + itemized invoice",
        origin: "Scheduled B2B Delivery",
        description: "Recurring weekly delivery with consolidated billing and flexible item adjustments.",
        image: "images/corp-pantry.jpg"
      }
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("department-modal");
  const modalDialog = modal ? modal.querySelector(".dept-modal-dialog") : null;
  const modalEyebrow = document.getElementById("dept-modal-eyebrow");
  const modalTitle = document.getElementById("dept-modal-title");
  const modalSubtitle = document.getElementById("dept-modal-subtitle");
  const modalBody = document.getElementById("dept-modal-body");
  const modalCount = document.getElementById("dept-modal-count");
  const closeBtn = document.getElementById("dept-modal-close");
  const closeBottomBtn = document.getElementById("dept-modal-close-bottom");
  const contactLink = document.getElementById("dept-modal-contact-link");
  const tabButtons = Array.from(document.querySelectorAll(".dept-tab-btn"));

  const inquirySelect = document.getElementById("inquiry-type");
  const messageBox = document.getElementById("message-box");
  const contactForm = document.getElementById("contact-inquiry-form");
  const formFeedback = document.getElementById("form-feedback");
  const navToggle = document.getElementById("nav-toggle");

  let lastFocusedElement = null;
  let activeDeptKey = "produce";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderDepartment(deptKey) {
    const dept = DEPARTMENTS_CATALOG[deptKey] || DEPARTMENTS_CATALOG.produce;
    activeDeptKey = dept.key;

    if (modalEyebrow) modalEyebrow.textContent = dept.eyebrow;
    if (modalTitle) modalTitle.textContent = dept.title;
    if (modalSubtitle) modalSubtitle.textContent = dept.subtitle;
    if (modalCount) modalCount.textContent = `Showing ${dept.items.length} items in ${dept.title}`;

    tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.tabDept === dept.key;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });

    if (modalBody) {
      modalBody.innerHTML = dept.items
        .map((item, idx) => {
          const itemNumber = String(idx + 1).padStart(2, "0");
          return `
            <article class="catalog-item-card">
              <div class="catalog-item-media">
                <img
                  src="${escapeHtml(item.image)}"
                  alt="${escapeHtml(item.name)} — ${escapeHtml(item.size)}"
                  class="catalog-item-img"
                  loading="lazy"
                />
                <span class="catalog-item-index">#${itemNumber}</span>
              </div>
              <div class="catalog-item-body">
                <div class="catalog-item-top">
                  <h3 class="catalog-item-name">${escapeHtml(item.name)}</h3>
                  <span class="catalog-item-price">${escapeHtml(item.price)}</span>
                </div>
                <p class="catalog-item-desc">${escapeHtml(item.description)}</p>
                <dl class="catalog-item-specs">
                  <div class="catalog-spec-row">
                    <dt class="catalog-spec-label">Size / Pack:</dt>
                    <dd class="catalog-spec-value">${escapeHtml(item.size)}</dd>
                  </div>
                  <div class="catalog-spec-row">
                    <dt class="catalog-spec-label">Material:</dt>
                    <dd class="catalog-spec-value">${escapeHtml(item.material)}</dd>
                  </div>
                  <div class="catalog-spec-row">
                    <dt class="catalog-spec-label">Source / Line:</dt>
                    <dd class="catalog-spec-value">${escapeHtml(item.origin)}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  class="catalog-item-action"
                  data-select-item="${escapeHtml(item.name)}"
                  data-select-price="${escapeHtml(item.price)}"
                  data-select-size="${escapeHtml(item.size)}"
                  data-select-dept="${escapeHtml(dept.key)}"
                >
                  Select for Inquiry / Fitting
                </button>
              </div>
            </article>
          `;
        })
        .join("");

      modalBody.scrollTop = 0;
    }
  }

  function openDepartmentModal(deptKey, triggerElement = null) {
    if (!modal) return;
    lastFocusedElement = triggerElement || document.activeElement;
    renderDepartment(deptKey);
    modal.hidden = false;
    document.body.classList.add("modal-open");

    if (modalDialog) {
      modalDialog.focus({ preventScroll: true });
    }
  }

  function closeDepartmentModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  // Open modal when clicking any department card or explicit trigger
  document.querySelectorAll("[data-open-dept]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const deptKey = trigger.getAttribute("data-open-dept");
      if (deptKey && DEPARTMENTS_CATALOG[deptKey]) {
        if (trigger.tagName === "A" && trigger.getAttribute("href") === "#departments") {
          event.preventDefault();
        }
        openDepartmentModal(deptKey, trigger);
      }
    });
  });

  // Also allow clicking directly on a .dept-card (outside interactive buttons/links)
  document.querySelectorAll(".dept-card[data-department]").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("button, a")) return;
      const deptKey = card.getAttribute("data-department");
      if (deptKey && DEPARTMENTS_CATALOG[deptKey]) {
        openDepartmentModal(deptKey, card.querySelector(".btn-dept-modal") || card);
      }
    });
  });

  // Switch tabs inside modal
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const deptKey = btn.getAttribute("data-tab-dept");
      if (deptKey && DEPARTMENTS_CATALOG[deptKey]) {
        renderDepartment(deptKey);
      }
    });
  });

  // Select an item inside the modal to prefill contact inquiry
  if (modalBody) {
    modalBody.addEventListener("click", (event) => {
      const actionBtn = event.target.closest("[data-select-item]");
      if (!actionBtn) return;

      const itemName = actionBtn.getAttribute("data-select-item");
      const itemPrice = actionBtn.getAttribute("data-select-price");
      const itemSize = actionBtn.getAttribute("data-select-size");
      const deptKey = actionBtn.getAttribute("data-select-dept");
      const dept = DEPARTMENTS_CATALOG[deptKey];

      if (inquirySelect && dept && dept.defaultInquiryType) {
        inquirySelect.value = dept.defaultInquiryType;
      }

      if (messageBox) {
        const note = `Hello DH Royal Supermarket, I would like details/availability for: ${itemName} (${itemSize}, ${itemPrice}).`;
        messageBox.value = messageBox.value.trim()
          ? `${messageBox.value.trim()}\n${note}`
          : note;
      }

      closeDepartmentModal();
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      if (messageBox) {
        setTimeout(() => messageBox.focus(), 350);
      }
    });
  }

  if (contactLink) {
    contactLink.addEventListener("click", () => {
      const dept = DEPARTMENTS_CATALOG[activeDeptKey];
      if (inquirySelect && dept && dept.defaultInquiryType) {
        inquirySelect.value = dept.defaultInquiryType;
      }
      if (messageBox && dept && !messageBox.value.trim()) {
        messageBox.value = `Hello DH Royal Supermarket, I would like to inquire about items in ${dept.title} or book a fitting.`;
      }
      closeDepartmentModal();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeDepartmentModal);
  }

  if (closeBottomBtn) {
    closeBottomBtn.addEventListener("click", closeDepartmentModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeDepartmentModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) {
      closeDepartmentModal();
    }
  });

  // Close mobile nav menu after clicking any nav link
  document.querySelectorAll(".nav-link, .btn-order").forEach((link) => {
    link.addEventListener("click", () => {
      if (navToggle && navToggle.checked) {
        navToggle.checked = false;
      }
    });
  });

  // Friendly submission confirmation for the contact form
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("full-name");
      const customerName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "there";

      formFeedback.hidden = false;
      formFeedback.textContent = `Thank you, ${customerName}! Your inquiry/fitting request has been recorded. Our team will follow up shortly.`;
      contactForm.reset();
    });
  }
});