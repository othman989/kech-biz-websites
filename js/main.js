/**
 * Marrakech Pitch Proposals Hub - Main Engine
 * Handles client-side routing, search, filtering, pitch drawers,
 * multilingual template rendering, and interactive modal behavior.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Active State Tracker
  let activeLang = "en"; // 'en' or 'fr'
  let currentPreviewId = null;

  // DOM Elements - Master Wrappers
  const hubView = document.getElementById("hub-view");
  const previewView = document.getElementById("preview-view");

  // DOM Elements - Hub Controls
  const cardsGrid = document.getElementById("cards-grid");
  const searchInput = document.getElementById("search-input");
  const filterBtns = document.querySelectorAll(".filter-btn");

  // DOM Elements - Pitch Drawer
  const pitchDrawer = document.getElementById("pitch-drawer");
  const drawerClientName = document.getElementById("drawer-client-name");
  const pitchCurrentStatus = document.getElementById("pitch-current-status");
  const pitchAngle = document.getElementById("pitch-angle");
  const pitchAudience = document.getElementById("pitch-audience");
  const drawerCloseBtn = document.getElementById("drawer-close-btn");

  // DOM Elements - Booking Modal
  const bookingModal = document.getElementById("booking-modal");
  const modalSheet = document.getElementById("modal-sheet");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const bookingForm = document.getElementById("booking-form");

  // ==========================================
  // ROUTING CONTROLLER
  // ==========================================
  function router() {
    const hash = window.location.hash || "#/";
    
    // Close any open sheets on route transition
    closePitchDrawer();
    closeBookingModal();

    if (hash === "#/" || hash === "") {
      // Show Hub, Hide Standalone Previews
      hubView.classList.remove("hidden");
      previewView.classList.add("hidden");
      document.body.className = ""; // Reset body classes
      renderHubGrid();
    } else if (hash.startsWith("#/preview/")) {
      const businessId = hash.replace("#/preview/", "");
      const business = BUSINESSES[businessId];

      if (business) {
        currentPreviewId = businessId;
        // Hide Hub, Show Standalone Previews
        hubView.classList.add("hidden");
        previewView.classList.remove("hidden");
        renderClientLandingPage(business);
      } else {
        // Fallback to hub if slug not found
        window.location.hash = "#/";
      }
    } else {
      // Fallback
      window.location.hash = "#/";
    }
  }

  window.addEventListener("hashchange", router);
  window.addEventListener("load", router);

  // ==========================================
  // HUB / DASHBOARD ENGINE
  // ==========================================
  let activeFilter = "all";

  function renderHubGrid() {
    cardsGrid.innerHTML = "";
    const searchTerm = searchInput.value.toLowerCase().trim();

    Object.values(BUSINESSES).forEach(biz => {
      // Apply filters
      const matchesFilter = activeFilter === "all" || biz.type === activeFilter;
      
      // Apply search query
      const matchesSearch = 
        biz.name.toLowerCase().includes(searchTerm) || 
        biz.location.toLowerCase().includes(searchTerm) || 
        biz.phone.includes(searchTerm);

      if (matchesFilter && matchesSearch) {
        const card = document.createElement("div");
        card.className = "business-card";
        card.style.setProperty("--card-accent", biz.theme.primary);

        card.innerHTML = `
          <div class="card-top">
            <div class="card-category">${biz.type === 'restaurant' ? '🍴 Restaurant' : '✨ Salon & Spa'}</div>
            <h3 class="card-name">${biz.name}</h3>
            <div class="card-meta">
              <div class="meta-item">
                <span>📍 Location:</span> <strong>${biz.location}, Marrakech</strong>
              </div>
              <div class="meta-item">
                <span>📞 Phone:</span> <a href="tel:${biz.phone.replace(/\s+/g, '')}">${biz.phone}</a>
              </div>
              <div class="meta-item">
                <span>🌐 Website:</span> <span style="color: #ef4444; font-weight:600;">None (Offline)</span>
              </div>
            </div>
          </div>
          <div class="card-actions">
            <button class="btn-pitch" data-id="${biz.id}">
              💡 Read B2B Pitch Guide
            </button>
            <a href="#/preview/${biz.id}" class="btn-preview">
              👁️ Preview Standalone Demo
            </a>
          </div>
        `;
        cardsGrid.appendChild(card);
      }
    });

    // Re-attach pitch button events
    document.querySelectorAll(".btn-pitch").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.getAttribute("data-id");
        openPitchDrawer(BUSINESSES[id]);
      });
    });
  }

  // Live Search
  searchInput.addEventListener("input", renderHubGrid);

  // Filter Buttons Action
  filterBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      filterBtns.forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      activeFilter = e.target.getAttribute("data-filter");
      renderHubGrid();
    });
  });

  // ==========================================
  // DESIGNER B2B PITCH DRAWER CONTROLLER
  // ==========================================
  function openPitchDrawer(biz) {
    drawerClientName.textContent = biz.name;
    pitchCurrentStatus.textContent = biz.pitch.currentStatus;
    pitchAngle.textContent = biz.pitch.pitchAngle;
    pitchAudience.textContent = biz.pitch.targetAudience;
    pitchDrawer.classList.add("open");
  }

  function closePitchDrawer() {
    pitchDrawer.classList.remove("open");
  }

  drawerCloseBtn.addEventListener("click", closePitchDrawer);

  // ==========================================
  // MULTILINGUAL LANDING PAGE RENDERING
  // ==========================================
  function renderClientLandingPage(biz) {
    const copy = biz.languages[activeLang];
    
    // Set dynamic custom variable theme tokens on container
    previewView.style.setProperty("--primary", biz.theme.primary);

    // Apply Page Styling Layouts (Light/Dark themes & Fonts)
    let bodyClass = "";
    if (biz.theme.bg === "dark") {
      bodyClass += " preview-theme-dark";
    } else {
      bodyClass += " preview-theme-light";
    }

    if (biz.theme.font === "serif") {
      bodyClass += " font-serif-classic";
    } else if (biz.theme.font === "display") {
      bodyClass += " font-display-luxury";
    } else {
      bodyClass += " font-sans-serif";
    }
    document.body.className = bodyClass;

    // Generate dynamic trust metrics
    const rating = ((biz.name.charCodeAt(0) % 4) / 10 + 4.6).toFixed(1);
    const reviewsCount = 100 + (biz.name.charCodeAt(1) * 7) % 250;
    
    // Localized landmark based on location
    const getLandmark = (loc, lang) => {
      const locLower = loc.toLowerCase();
      if (locLower.includes("medina")) {
        return lang === 'en' ? "Steps away from Jemaa el-Fnaa" : "À quelques pas de Jemaa el-Fnaa";
      } else if (locLower.includes("gueliz")) {
        return lang === 'en' ? "Near Carré Eden Shopping" : "Proche du centre Carré Eden";
      } else if (locLower.includes("hivernage")) {
        return lang === 'en' ? "In the luxury Hivernage district" : "Dans le quartier chic d'Hivernage";
      } else if (locLower.includes("mellah")) {
        return lang === 'en' ? "Near historic Bahia Palace" : "Près du Palais de la Bahia";
      } else {
        return lang === 'en' ? "In core Marrakech" : "Au cœur de Marrakech";
      }
    };
    const landmark = getLandmark(biz.location, activeLang);

    // Experience showcase data
    const isRest = biz.type === 'restaurant';
    const showcaseItems = isRest 
      ? [
          {
            name: activeLang === 'en' ? "The Clay-Pot Tajine" : "L'authentique Tajine",
            desc: activeLang === 'en' ? "Slow-cooked over hot wood embers for 6 hours using Atlas spices." : "Mijoté pendant 6 heures sur des braises de bois avec des épices de l'Atlas."
          },
          {
            name: activeLang === 'en' ? "Hand-Rolled Couscous" : "Le Couscous Tradition",
            desc: activeLang === 'en' ? "Perfect semolina grains steamed three times for absolute lightness." : "Grains de semoule fine roulés à la main et cuits à la vapeur trois fois."
          },
          {
            name: activeLang === 'en' ? "Medina Charcoal Grills" : "Les Grillades au Feu de Bois",
            desc: activeLang === 'en' ? "Freshly spiced meats seared to juicy perfection over red-hot coals." : "Viandes épicées saisies à la perfection sur du charbon de bois ardent."
          }
        ]
      : [
          {
            name: activeLang === 'en' ? "Traditional Moroccan Hammam" : "Le Hammam Traditionnel",
            desc: activeLang === 'en' ? "Complete black soap skin exfoliation and tadelakt-plaster clay wrap." : "Gommage complet au savon noir et enveloppement à l'argile traditionnelle."
          },
          {
            name: activeLang === 'en' ? "Haute Coiffure & Styling" : "Bespoke Coiffure & Soins",
            desc: activeLang === 'en' ? "Premium luxury hair treatments infused with organic Argan essence." : "Soins capillaires d'exception infusés d'huile d'Argan biologique."
          },
          {
            name: activeLang === 'en' ? "Argan Relaxation Oil Massage" : "Massage Relaxant à l'Argan",
            desc: activeLang === 'en' ? "A full-body soothing massage using handcrafted pure botanical oils." : "Modelage apaisant du corps aux huiles botaniques pures façonnées à la main."
          }
        ];

    // Reviews database pool
    const reviewsPool = isRest 
      ? [
          { name: "Sarah", country: "USA", flag: "🇺🇸", text: activeLang === 'en' ? "The slow-cooked food here was the absolute highlight of our Marrakech trip! Stunning flavor." : "Le plat mijoté a été le clou de notre voyage à Marrakech ! Une saveur exceptionnelle." },
          { name: "Jean-Pierre", country: "France", flag: "🇫🇷", text: activeLang === 'en' ? "Authentic taste, wonderful traditional greeting. You can feel the heritage in every single dish." : "Goût authentique, accueil traditionnel merveilleux. On sent le savoir-faire dans chaque plat." },
          { name: "Liam", country: "UK", flag: "🇬🇧", text: activeLang === 'en' ? "A culinary masterpiece hidden in the city. The service was friendly and the prices extremely fair." : "Un chef-d'œuvre culinaire caché en ville. Le service est adorable et les prix très corrects." }
        ]
      : [
          { name: "Emily", country: "UK", flag: "🇬🇧", text: activeLang === 'en' ? "An oasis of pure calm! The hammam scrub left my skin feeling incredible. Highly recommend to anyone." : "Une oasis de calme absolue ! Le gommage m'a laissé la peau incroyablement douce." },
          { name: "Marc", country: "Belgium", flag: "🇧🇪", text: activeLang === 'en' ? "Beautiful traditional tadelakt interior. Extremely talented staff and wonderful pampering." : "Magnifique décor en tadelakt traditionnel. Personnel très doué et soins exceptionnels." },
          { name: "Chantal", country: "France", flag: "🇫🇷", text: activeLang === 'en' ? "The best argan massage I've ever had. No prepayment, easy booking over WhatsApp, 10/10." : "Le meilleur massage à l'argan que j'ai fait. Pas d'avance, réservation simple sur WhatsApp, 10/10." }
        ];

    // Map label coordinate styling based on location
    const mapCenterLabel = biz.location;

    // Compile dynamic HTML components with the 10 High-Converting Sections
    previewView.innerHTML = `
      <!-- Back to Dashboard CTA (Invisible to final clients, invaluable to pitching designers) -->
      <a href="#/" class="back-hub-cta">
        ⬅️ Back to Pitch Portal
      </a>

      <!-- 1. STANDALONE FLOATING HEADER -->
      <header class="client-header">
        <div class="client-logo">${biz.name.split(" ")[0]}</div>
        <div class="client-header-actions">
          <div class="lang-switcher">
            <button class="lang-btn ${activeLang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
            <button class="lang-btn ${activeLang === 'fr' ? 'active' : ''}" data-lang="fr">FR</button>
          </div>
          <button class="client-top-cta btn-open-booking">${copy.cta}</button>
        </div>
      </header>

      <!-- 1. HERO SECTION (Instant Trust + Action) -->
      <section class="client-hero" style="background-image: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.5)), url('${biz.theme.heroImage}');">
        <div class="client-hero-content">
          <div class="hero-badge">
            <i class="${isRest ? 'fa-solid fa-utensils' : 'fa-solid fa-sparkles'}"></i> 
            ${isRest ? (activeLang === 'en' ? 'Authentic Marrakech Dining' : 'Cuisine Traditionnelle de Marrakech') : (activeLang === 'en' ? 'Luxury Beauty & Wellness' : 'Salon de Coiffure & Spa de Luxe')}
          </div>
          <h1 class="client-hero-tagline">${copy.tagline}</h1>
          <p class="client-hero-desc">${copy.description}</p>
          
          <div class="client-hero-btns">
            <button class="btn-client-primary btn-open-booking">
              <i class="fa-brands fa-whatsapp"></i> ${copy.cta}
            </button>
            <a href="#location-hours" class="btn-client-secondary">
              <i class="fa-solid fa-map-location-dot"></i> ${activeLang === 'en' ? 'Get Directions' : 'Itinéraire & Accès'}
            </a>
          </div>

          <div class="hero-trust-signals">
            <span class="trust-pill"><i class="fa-solid fa-star" style="color: #f59e0b;"></i> <strong>${rating} on Google</strong> (${reviewsCount} reviews)</span>
            <span class="trust-pill"><i class="fa-solid fa-clock"></i> ${activeLang === 'en' ? 'Open Today' : 'Ouvert Aujourd\'hui'}</span>
            <span class="trust-pill"><i class="fa-solid fa-location-dot"></i> ${landmark}</span>
          </div>
        </div>
      </section>

      <!-- 2. SOCIAL PROOF STRIP (Immediate Credibility) -->
      <div class="social-proof-strip">
        <div class="proof-item">
          <div class="proof-stars">
            <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
          </div>
          <p class="proof-text"><strong>${rating}/5.0 Google Rating</strong></p>
        </div>
        <div class="proof-item">
          <i class="fa-solid fa-award proof-icon"></i>
          <p class="proof-text"><strong>${activeLang === 'en' ? 'Top-Rated in Marrakech' : 'Recommandé par les Voyageurs'}</strong></p>
        </div>
        <div class="proof-item">
          <i class="fa-solid fa-circle-check proof-icon"></i>
          <p class="proof-text"><strong>${activeLang === 'en' ? 'Best Experience Guaranteed' : 'Service de Qualité Garanti'}</strong></p>
        </div>
      </div>

      <!-- 3. EXPERIENCE / SIGNATURE OFFERING -->
      <section class="experience-section">
        <div class="section-header">
          <h2 class="client-body-title">${activeLang === 'en' ? 'Savor Our Experience' : 'Découvrez l\'Expérience'}</h2>
          <p class="section-subtitle">${activeLang === 'en' ? 'We craft outcomes, memories, and authentic sensations.' : 'Nous créons des moments, des souvenirs et des émotions uniques.'}</p>
        </div>
        <div class="experience-grid">
          ${showcaseItems.map((item, idx) => `
            <div class="experience-card">
              <div class="exp-icon-box" style="background: var(--primary);">
                <i class="${isRest ? (idx === 0 ? 'fa-solid fa-fire' : idx === 1 ? 'fa-solid fa-wheat-awn' : 'fa-solid fa-drumstick-bite') : (idx === 0 ? 'fa-solid fa-hot-tub-person' : idx === 1 ? 'fa-solid fa-scissors' : 'fa-solid fa-spa')}"></i>
              </div>
              <h3 class="exp-card-title">${item.name}</h3>
              <p class="exp-card-desc">${item.desc}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 4. WHY PEOPLE CHOOSE US (Differentiation) -->
      <section class="why-us-section">
        <div class="why-us-container">
          <div class="why-us-image" style="background-image: url('${isRest ? 'assets/restaurant_hero.png' : 'assets/spa_hero.png'}');"></div>
          <div class="why-us-content">
            <h2 class="why-title">${activeLang === 'en' ? 'Why Guests Love Us' : 'Ce Qui Fait Notre Différence'}</h2>
            <p class="why-desc">${activeLang === 'en' ? 'We are passionate about preserving traditional Moroccan heritage while offering a comfortable, pristine, and modern atmosphere.' : 'Nous avons à cœur de préserver les traditions marocaines tout en offrant un accueil confortable, moderne et irréprochable.'}</p>
            
            <ul class="why-list">
              <li>
                <div class="list-bullet"><i class="fa-solid fa-location-dot"></i></div>
                <div class="list-text">
                  <strong>${activeLang === 'en' ? 'Prime Marrakech Spot' : 'Emplacement Idéal'}</strong>
                  <span>${activeLang === 'en' ? 'Centrally located and highly accessible with nearby parking.' : 'Au cœur de la ville, très facile d\'accès avec parking à proximité.'}</span>
                </div>
              </li>
              <li>
                <div class="list-bullet"><i class="fa-solid fa-sparkles"></i></div>
                <div class="list-text">
                  <strong>${activeLang === 'en' ? 'Impeccable & Spotless Space' : 'Hygiène & Confort Absolus'}</strong>
                  <span>${activeLang === 'en' ? 'Our establishment adheres to strict, premium standards of hygiene.' : 'Notre établissement respecte des normes d\'hygiène strictes et haut de gamme.'}</span>
                </div>
              </li>
              <li>
                <div class="list-bullet"><i class="fa-solid fa-user-tie"></i></div>
                <div class="list-text">
                  <strong>${activeLang === 'en' ? 'Expert & Attentive Team' : 'Équipe Expérimentée'}</strong>
                  <span>${activeLang === 'en' ? 'Craftsmen who have spent decades honing their traditional arts.' : 'Des professionnels passionnés qui perfectionnent leur art depuis des années.'}</span>
                </div>
              </li>
              <li>
                <div class="list-bullet"><i class="fa-solid fa-handshake"></i></div>
                <div class="list-text">
                  <strong>${activeLang === 'en' ? 'Friendly Multilingual Service' : 'Service Multilingue Chaleureux'}</strong>
                  <span>${activeLang === 'en' ? 'We welcome you warmly in English, French, and Arabic.' : 'Nous vous accueillons avec plaisir en français, anglais et arabe.'}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 5. GALLERY (Trust Without Reading) -->
      <section class="gallery-section">
        <div class="section-header">
          <h2 class="client-body-title">${activeLang === 'en' ? 'Step Inside Our Space' : 'Galerie Photos'}</h2>
          <p class="section-subtitle">${activeLang === 'en' ? 'Take a visual tour through our authentic local atmosphere.' : 'Découvrez l\'ambiance unique de notre établissement en images.'}</p>
        </div>
        <div class="gallery-grid">
          <div class="gallery-item" style="background-image: url('${biz.theme.heroImage}');">
            <div class="gallery-overlay"><span>${activeLang === 'en' ? 'The Entrance' : 'L\'Accueil'}</span></div>
          </div>
          <div class="gallery-item" style="background-image: url('assets/marrakech_portal_bg.png');">
            <div class="gallery-overlay"><span>${activeLang === 'en' ? 'The Atmosphere' : 'Le Cadre'}</span></div>
          </div>
          <div class="gallery-item" style="background-image: url('assets/restaurant_hero.png');">
            <div class="gallery-overlay"><span>${activeLang === 'en' ? 'Our Craft' : 'Notre Savoir-faire'}</span></div>
          </div>
          <div class="gallery-item" style="background-image: url('${isRest ? 'assets/restaurant_hero.png' : 'assets/spa_hero.png'}');">
            <div class="gallery-overlay"><span>${activeLang === 'en' ? 'The Details' : 'Les Détails'}</span></div>
          </div>
        </div>
      </section>

      <!-- 6. MENU / SERVICES SECTION (Interactive Clickable Cards) -->
      <section id="menu-services" class="client-body">
        <div class="section-header">
          <h2 class="client-body-title">${copy.menuTitle}</h2>
          <p class="section-subtitle">${activeLang === 'en' ? '💡 Click on any card below to pre-select it for an instant WhatsApp reservation!' : '💡 Cliquez sur une carte ci-dessous pour la pré-sélectionner et réserver directement !'}</p>
        </div>
        <div class="menu-grid">
          ${copy.items.map(item => `
            <div class="menu-item-card clickable-item-card" data-item-name="${item.name}" data-item-price="${item.price}">
              <div class="menu-item-header">
                <h4 class="menu-item-name">${item.name}</h4>
                <span class="menu-item-price">${item.price}</span>
              </div>
              <p class="menu-item-desc">${item.desc}</p>
              <div class="item-click-badge" style="color: var(--primary);">
                <i class="fa-solid fa-hand-pointer"></i> ${activeLang === 'en' ? 'Tap to Book' : 'Réserver ce service'}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 7. HOW TO VISIT OR BOOK (Zero Friction) -->
      <section class="how-to-book-section">
        <div class="section-header">
          <h2 class="client-body-title">${activeLang === 'en' ? 'Book in 3 Simple Steps' : 'Comment Réserver ?'}</h2>
          <p class="section-subtitle">${activeLang === 'en' ? 'No complicated forms, no credit card required. Direct and instant.' : 'Sans formulaires compliqués ni carte bancaire. Simple, direct et rapide.'}</p>
        </div>
        <div class="steps-grid">
          <div class="step-card">
            <div class="step-number">1</div>
            <h4>${activeLang === 'en' ? 'Send a WhatsApp Message' : 'Envoyez un message'}</h4>
            <p>${activeLang === 'en' ? 'Click our booking button or tap a card to start a chat.' : 'Cliquez sur le bouton ou choisissez une formule pour lancer la discussion.'}</p>
          </div>
          <div class="step-card">
            <div class="step-number">2</div>
            <h4>${activeLang === 'en' ? 'Choose Date & Time' : 'Validez votre créneau'}</h4>
            <p>${activeLang === 'en' ? 'Our friendly team confirms your slot in less than 5 minutes.' : 'Notre équipe vous confirme votre réservation en moins de 5 minutes.'}</p>
          </div>
          <div class="step-card">
            <div class="step-number">3</div>
            <h4>${activeLang === 'en' ? 'Come & Savor' : 'Venez profiter'}</h4>
            <p>${activeLang === 'en' ? 'Pay only upon arrival. Your table or treatment slot is 100% secured!' : 'Payez directement sur place. Votre table ou soin est garanti à 100% !'}</p>
          </div>
        </div>
        
        <div class="triple-cta-row">
          <button class="btn-client-primary btn-open-booking">
            <i class="fa-brands fa-whatsapp"></i> ${activeLang === 'en' ? 'WhatsApp Booking' : 'Réservation WhatsApp'}
          </button>
          <a href="tel:${biz.phone.replace(/\s+/g, '')}" class="btn-client-call">
            <i class="fa-solid fa-phone"></i> ${activeLang === 'en' ? 'Call Directly' : 'Nous Appeler'}
          </a>
          <a href="#location-hours" class="btn-client-directions">
            <i class="fa-solid fa-map-pin"></i> ${activeLang === 'en' ? 'Get Location Map' : 'Voir le Plan'}
          </a>
        </div>
      </section>

      <!-- 8. LOCATION & OPENING HOURS (Essential) -->
      <section class="location-hours-section" id="location-hours">
        <div class="section-header">
          <h2 class="client-body-title">${activeLang === 'en' ? 'Visit or Find Us' : 'Nous Situer & Horaires'}</h2>
        </div>
        
        <div class="location-grid">
          <!-- Vector interactive map mockup - 100% responsive, custom HSL styling and offline perfect -->
          <div class="map-mockup-wrapper">
            <div class="map-card-floating">
              <h6>${biz.name}</h6>
              <p><i class="fa-solid fa-location-dot" style="color:var(--primary);"></i> ${biz.location}, Marrakech</p>
              <a href="https://maps.google.com/?q=${encodeURIComponent(biz.name + ' ' + biz.location + ' Marrakech')}" target="_blank" class="map-link-btn">
                ${activeLang === 'en' ? 'Open in Google Maps' : 'Ouvrir Google Maps'} <i class="fa-solid fa-up-right-from-square"></i>
              </a>
            </div>
            
            <svg viewBox="0 0 400 300" class="svg-map-element" xmlns="http://www.w3.org/2000/svg">
              <rect width="100%" height="100%" fill="var(--map-bg, #f3f4f6)" rx="16"/>
              <!-- Grid Lines -->
              <line x1="50" y1="0" x2="50" y2="300" stroke="rgba(0,0,0,0.04)" stroke-width="1" />
              <line x1="150" y1="0" x2="150" y2="300" stroke="rgba(0,0,0,0.04)" stroke-width="1" />
              <line x1="250" y1="0" x2="250" y2="300" stroke="rgba(0,0,0,0.04)" stroke-width="1" />
              <line x1="350" y1="0" x2="350" y2="300" stroke="rgba(0,0,0,0.04)" stroke-width="1" />
              <line x1="0" y1="80" x2="400" y2="80" stroke="rgba(0,0,0,0.04)" stroke-width="1" />
              <line x1="0" y1="180" x2="400" y2="180" stroke="rgba(0,0,0,0.04)" stroke-width="1" />
              <!-- Roads -->
              <path d="M0,100 Q150,120 400,90" fill="none" stroke="var(--map-road, #fff)" stroke-width="12" />
              <path d="M200,0 Q180,150 220,300" fill="none" stroke="var(--map-road, #fff)" stroke-width="12" />
              <path d="M100,50 Q280,220 380,300" fill="none" stroke="var(--map-road, #fff)" stroke-width="8" />
              <!-- Landmark labels -->
              <circle cx="80" cy="110" r="14" fill="#f59e0b" fill-opacity="0.2" />
              <circle cx="80" cy="110" r="4" fill="#f59e0b" />
              <text x="80" y="132" font-size="9" font-family="sans-serif" font-weight="600" fill="#6b7280" text-anchor="middle">
                ${mapCenterLabel.includes('Medina') ? 'Jemaa el-Fnaa' : 'Carré Eden'}
              </text>
              
              <!-- Business Pulsing pin -->
              <g transform="translate(205, 125)">
                <circle cx="0" cy="0" r="18" fill="var(--primary)" class="map-pulse-circle" fill-opacity="0.3" />
                <circle cx="0" cy="0" r="8" fill="var(--primary)" />
                <path d="M-6,-6 L6,6 M6,-6 L-6,6" stroke="#fff" stroke-width="2" />
              </g>
              <text x="205" y="152" font-size="10" font-family="sans-serif" font-weight="700" fill="var(--primary)" text-anchor="middle">
                ${biz.name}
              </text>
            </svg>
          </div>
          
          <div class="hours-card">
            <div class="open-badge-container">
              <span class="pulse-green-dot"></span>
              <span class="open-now-label"><strong>${activeLang === 'en' ? '🟢 OPEN NOW' : '🟢 OUVERT ACTUELLEMENT'}</strong></span>
            </div>
            
            <table class="hours-table">
              <tr>
                <td>${activeLang === 'en' ? 'Monday - Sunday' : 'Lundi - Dimanche'}</td>
                <td style="text-align: right; font-weight: 600;">
                  ${isRest ? '11:30 AM - 11:30 PM' : '10:00 AM - 9:00 PM'}
                </td>
              </tr>
            </table>
            
            <div class="hours-address-box">
              <h6>${activeLang === 'en' ? 'Physical Address' : 'Adresse Physique'}</h6>
              <p><i class="fa-solid fa-location-dot"></i> Rue de la Riad, ${biz.location}, Marrakech, Maroc</p>
              <p style="font-size:0.85rem; margin-top:5px; color:#9ca3af;"><i class="fa-solid fa-circle-info"></i> ${activeLang === 'en' ? 'Located near key city center points.' : 'Situé à proximité des points d\'accès principaux.'}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 9. REVIEWS SECTION (Decision Maker) -->
      <section class="reviews-section">
        <div class="section-header">
          <h2 class="client-body-title">${activeLang === 'en' ? 'What Guests Say' : 'Paroles de Nos Visiteurs'}</h2>
          <p class="section-subtitle">${activeLang === 'en' ? 'Loved by travelers and locals alike. Honest opinions.' : 'Recommandé par nos clients locaux et les voyageurs de passage.'}</p>
        </div>
        
        <div class="reviews-grid">
          ${reviewsPool.map(rev => `
            <div class="review-card">
              <div class="rev-header">
                <div class="rev-user">
                  <div class="rev-avatar" style="background: var(--primary); color:#000;">${rev.name[0]}</div>
                  <div>
                    <h5 class="rev-name">${rev.name} <span class="rev-flag">${rev.flag}</span></h5>
                    <span class="rev-country">${rev.country}</span>
                  </div>
                </div>
                <div class="rev-stars">
                  <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                </div>
              </div>
              <p class="rev-text">"${rev.text}"</p>
            </div>
          `).join('')}
        </div>
        
        <p class="reviews-outro">${activeLang === 'en' ? 'Join hundreds of happy customers this week!' : 'Rejoignez des centaines de clients ravis cette semaine !'}</p>
      </section>

      <!-- 10. FINAL CTA (Close the Loop) -->
      <section class="final-cta-section" style="background-image: linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.75)), url('assets/marrakech_portal_bg.png');">
        <div class="final-cta-content">
          <h2 class="final-cta-title">${activeLang === 'en' ? 'Book Your Marrakech Experience Today' : 'Réservez Votre Table / Soin Aujourd\'hui'}</h2>
          <p class="final-cta-desc">${copy.bookingSub}</p>
          
          <div class="final-cta-buttons">
            <button class="btn-client-primary btn-open-booking" style="padding: 18px 45px; font-size:1.15rem;">
              <i class="fa-brands fa-whatsapp"></i> ${copy.cta}
            </button>
            <a href="#location-hours" class="btn-client-secondary" style="padding: 18px 45px; font-size:1.15rem;">
              <i class="fa-solid fa-compass"></i> ${activeLang === 'en' ? 'Get Directions Now' : 'Obtenir l\'Itinéraire'}
            </a>
          </div>
          
          <div class="final-reassurance">
            <span><i class="fa-solid fa-check"></i> ${activeLang === 'en' ? 'No prepayment required' : 'Aucun paiement d\'avance'}</span>
            <span><i class="fa-solid fa-check"></i> ${activeLang === 'en' ? 'Instant WhatsApp response' : 'Réponse WhatsApp instantanée'}</span>
            <span><i class="fa-solid fa-check"></i> ${activeLang === 'en' ? 'Secured table/treatment' : 'Créneau/Table garanti'}</span>
          </div>
        </div>
      </section>

      <!-- STANDALONE FOOTER -->
      <footer class="client-footer">
        <p style="margin-bottom: 15px; font-weight: 600; text-transform:uppercase; letter-spacing:1.1px; color:#fff;">
          ${activeLang === 'en' ? 'Contact Us Directly' : 'Nous Joindre Directement'}
        </p>
        <a href="tel:${biz.phone.replace(/\s+/g, '')}" class="client-footer-phone">
          📞 ${biz.phone}
        </a>
        <p>&copy; 2026 ${biz.name}. ${activeLang === 'en' ? 'All rights reserved.' : 'Tous droits réservés.'}</p>
        <p style="font-size: 0.75rem; color: #4b5563; margin-top: 10px;">
          ${activeLang === 'en' ? 'Designed for client proposal purposes.' : 'Conçu dans le cadre d\'une proposition de service.'}
        </p>
      </footer>
    `;

    // Re-attach language switcher actions inside the rendered preview
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        activeLang = e.target.getAttribute("data-lang");
        renderClientLandingPage(biz); // Instantly re-renders text with new language
      });
    });

    // Re-attach modal trigger elements
    document.querySelectorAll(".btn-open-booking").forEach(btn => {
      btn.addEventListener("click", () => openBookingModal());
    });

    // Attach Click Event Listeners to Clickable Menu Cards!
    document.querySelectorAll(".clickable-item-card").forEach(card => {
      card.addEventListener("click", (e) => {
        const itemName = e.currentTarget.getAttribute("data-item-name");
        const itemPrice = e.currentTarget.getAttribute("data-item-price");
        openBookingModal(itemName, itemPrice);
      });
    });
  }

  // ==========================================
  // LEAD RESERVATION MODAL CONTROLLER
  // ==========================================
  function openBookingModal(prefillItem = null, prefillPrice = null) {
    const biz = BUSINESSES[currentPreviewId];
    if (!biz) return;

    const copy = biz.languages[activeLang];

    // Customize booking details based on active language
    const titleText = activeLang === 'en' ? 'Book Appointment' : 'Prendre Rendez-vous';
    const subText = activeLang === 'en' 
      ? `Send an instant booking request to ${biz.name}. We will confirm your slot via WhatsApp!` 
      : `Envoyez une demande de réservation instantanée à ${biz.name}. Nous confirmerons votre créneau par WhatsApp !`;
    
    const labelName = activeLang === 'en' ? 'Your Name' : 'Votre Nom Complet';
    const labelDate = activeLang === 'en' ? 'Preferred Date & Time' : 'Date & Heure Souhaitées';
    const labelNote = activeLang === 'en' ? 'Special Requests / Order Details' : 'Demandes Particulières / Détails';
    const buttonText = activeLang === 'en' ? 'Send WhatsApp Request' : 'Envoyer la Demande WhatsApp';
    const directCallText = activeLang === 'en' ? 'Or Call Us Now:' : 'Ou Appelez-nous Directement :';

    // Formulate prefilled textarea note if they clicked a specific item
    let defaultNoteText = "";
    if (prefillItem) {
      defaultNoteText = activeLang === 'en'
        ? `Order Request: ${prefillItem} (${prefillPrice})`
        : `Demande de commande : ${prefillItem} (${prefillPrice})`;
    }

    bookingModal.innerHTML = `
      <div class="modal-sheet" id="modal-sheet">
        <button class="modal-close" id="modal-close-btn">&times;</button>
        <h3 class="modal-title">${titleText}</h3>
        ${prefillItem ? `<div class="modal-prefill-pill"><i class="fa-solid fa-tag"></i> ${prefillItem} - ${prefillPrice}</div>` : ''}
        <p class="modal-subtitle">${subText}</p>
        
        <form id="booking-form">
          <div class="modal-group">
            <label class="modal-label">${labelName}</label>
            <input type="text" class="modal-input" required placeholder="Sofia El Alami">
          </div>
          <div class="modal-group">
            <label class="modal-label">${labelDate}</label>
            <input type="datetime-local" class="modal-input" required>
          </div>
          <div class="modal-group">
            <label class="modal-label">${labelNote}</label>
            <textarea class="modal-input" rows="3" placeholder="${activeLang === 'en' ? 'Table for 4 / Highlights...' : 'Table pour 4 personnes / Remarques...'}">${defaultNoteText}</textarea>
          </div>
          <button type="submit" class="modal-submit-btn">
            💬 ${buttonText}
          </button>
        </form>

        <div class="modal-direct-call">
          <p class="direct-call-label">${directCallText}</p>
          <a href="tel:${biz.phone.replace(/\s+/g, '')}" class="direct-call-link">
            📞 ${biz.phone}
          </a>
        </div>
      </div>
    `;

    bookingModal.classList.add("open");

    // Close Button Event
    document.getElementById("modal-close-btn").addEventListener("click", closeBookingModal);

    // Form Submit Event
    document.getElementById("booking-form").addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = e.target.querySelectorAll("input")[0].value;
      const date = e.target.querySelectorAll("input")[1].value;
      const note = e.target.querySelector("textarea").value;
      
      // Compile WhatsApp API message body
      const message = activeLang === 'en'
        ? `Hello ${biz.name}, I would like to book a slot.\nName: ${name}\nDate/Time: ${date}\nDetails: ${note}\n(Demo Proposal Request)`
        : `Bonjour ${biz.name}, je souhaite effectuer une réservation.\nNom: ${name}\nDate/Heure: ${date}\nDétails: ${note}\n(Demande de Démonstration)`;
      
      const cleanPhone = biz.phone.replace(/[^+\d]/g, "");
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
      
      // Simulate submission & route user to WhatsApp
      alert(activeLang === 'en' 
        ? "Reservation compiled! Opening WhatsApp to send your request directly to the business owner."
        : "Réservation compilée ! Ouverture de WhatsApp pour envoyer votre demande directement au propriétaire."
      );
      
      window.open(whatsappUrl, "_blank");
      closeBookingModal();
    });
  }

  function closeBookingModal() {
    bookingModal.classList.remove("open");
  }

  // Click outside modal to close
  bookingModal.addEventListener("click", (e) => {
    if (e.target === bookingModal) {
      closeBookingModal();
    }
  });
});
