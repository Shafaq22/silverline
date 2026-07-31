/* ==========================================================================
   SILVERLINE DENTAL CARE - INTERACTIVE JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMarqueeLoop();
  initHoloMouseEffect();
  setMinDateToday();
});

/* 1. SEAMLESS INFINITE RIGHT-TO-LEFT MARQUEE DUPING */
function initMarqueeLoop() {
  const track = document.getElementById('marqueeTrack');
  if (!track) return;

  // Clone all child photo cards for continuous smooth right-to-left marquee loop
  const cards = Array.from(track.children);
  cards.forEach(card => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });
}

/* 2. GALLERY FILTER TABS */
function filterMarquee(category) {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  
  // Highlight active tab button
  event.target.classList.add('active');

  const track = document.getElementById('marqueeTrack');
  const cards = track.querySelectorAll('.enlarged-photo-card');

  cards.forEach(card => {
    const cat = card.getAttribute('data-category');
    if (category === 'All' || cat === category) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

/* 3. LIGHTBOX PHOTO MODAL */
function openLightbox(imgUrl, captionText) {
  const modal = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');

  img.src = imgUrl;
  caption.textContent = captionText;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const modal = document.getElementById('lightboxModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

/* 4. BOOKING MODAL & FORM SUBMISSION */
function openBookingModal() {
  const modal = document.getElementById('bookingModal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function setMinDateToday() {
  const dateInput = document.getElementById('preferredDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }
}

function submitAppointment(e) {
  e.preventDefault();
  
  const name = document.getElementById('patientName').value.trim();
  const phone = document.getElementById('patientPhone').value.trim();
  const service = document.getElementById('serviceRequired').value;
  const date = document.getElementById('preferredDate').value;
  const time = document.getElementById('preferredTime').value;
  const type = document.getElementById('patientType').value;
  const notes = document.getElementById('patientNotes').value.trim();

  if (!name || !phone) {
    alert('Please provide your full name and contact phone number.');
    return;
  }

  // Create WhatsApp confirmation string for instant clinic connection
  const waMsg = `Hello Silverline Dental Care, I would like to book an appointment:%0A%0A` +
    `*Name:* ${encodeURIComponent(name)}%0A` +
    `*Phone:* ${encodeURIComponent(phone)}%0A` +
    `*Patient Status:* ${encodeURIComponent(type)}%0A` +
    `*Service:* ${encodeURIComponent(service)}%0A` +
    `*Date:* ${encodeURIComponent(date)} (${encodeURIComponent(time)})%0A` +
    `*Notes:* ${encodeURIComponent(notes || 'None')}`;

  const waUrl = `https://wa.me/917996411672?text=${waMsg}`;

  // Close modal and present feedback dialog
  closeBookingModal();
  
  const confirmChoice = confirm(
    `Thank you, ${name}!\n\nYour appointment request for ${service} on ${date} (${time}) has been registered.\n\nWould you like to open WhatsApp to send these details directly to Silverline Dental Care reception (+91 7996411672)?`
  );

  if (confirmChoice) {
    window.open(waUrl, '_blank');
  }
}

/* 5. DETAILED SERVICES MODAL DATA & CONTROLLER */
const serviceDetailsMap = {
  rct: {
    title: "Root Canal Treatment (RCT)",
    badge: "Clinic Speciality",
    img: "images/service_rct.png",
    overview: "Root Canal Treatment is designed to eliminate bacteria from the infected root canal, prevent reinfection of the tooth, and save the natural tooth. At Silverline Dental Care in Kolar, we utilize rotary endodontics and digital apex locators for precise, virtually painless procedures.",
    benefits: [
      "Salvages natural tooth structure and avoids extraction",
      "Painless single or double sitting rotary technology",
      "Prevents infection from spreading to surrounding jawbone",
      "Restores full chewing efficiency and tooth strength"
    ],
    duration: "45 - 60 minutes per sitting"
  },
  laser: {
    title: "Advanced Laser Dentistry",
    badge: "Cutting-Edge Tech",
    img: "images/service_laser.jpg",
    overview: "Dental lasers deliver light energy in a narrow, concentrated beam. Silverline Dental Care leverages soft tissue lasers for pain-free gum reshaping, aphtous ulcer treatment, cavity decontamination, and accelerated wound healing without scalpels or sutures.",
    benefits: [
      "Minimally invasive with significantly reduced bleeding",
      "Minimizes postoperative swelling and speeds up healing",
      "Reduces or eliminates the need for local anesthesia",
      "Maximum precision targeting diseased tissue only"
    ],
    duration: "30 - 45 minutes"
  },
  reshaping: {
    title: "Tooth Reshaping & Dental Contouring",
    badge: "Cosmetic Perfection",
    img: "images/service_reshaping.png",
    overview: "Tooth reshaping (odontoplasty) involves subtle removal of dental enamel to alter tooth length, shape, or surface contour. It is an ideal, cost-effective solution for fixing minor overlaps, chips, or uneven tooth margins.",
    benefits: [
      "Instant aesthetic enhancement for chipped or uneven teeth",
      "Completely painless & completed in a single appointment",
      "Improves oral hygiene by removing areas where plaque accumulates",
      "No healing downtime required"
    ],
    duration: "30 minutes"
  },
  implants: {
    title: "Dental Implantation & Restoration",
    badge: "Permanent Replacement",
    img: "images/service_implants.png",
    overview: "Dental implants provide a permanent base for replacement teeth that look, feel, and function just like natural teeth. Titanium posts fuse with your jawbone to support custom porcelain crowns.",
    benefits: [
      "Permanent solution with lifelong durability",
      "Preserves adjacent healthy teeth without grinding",
      "Prevents bone loss and facial sagging caused by missing teeth",
      "Restores 100% natural bite strength"
    ],
    duration: "Surgical placement + 3-4 months osseointegration"
  },
  whitening: {
    title: "Professional Teeth Whitening",
    badge: "Instant Brightness",
    img: "images/service_whitening.png",
    overview: "Erasing stubborn stains from coffee, tea, or smoking, our in-office whitening procedures use dental-grade whitening agents activated by specialized light to lift enamel discoloration safely.",
    benefits: [
      "Brightens teeth up to 6 to 8 shades in a single visit",
      "Formulated with desensitizing agents for sensitive teeth",
      "Long-lasting results compared to over-the-counter kits",
      "Safe for tooth enamel and gums"
    ],
    duration: "45 minutes"
  },
  ortho: {
    title: "Orthodontics & Clear Aligners",
    badge: "Smile Alignment",
    img: "images/service_ortho.png",
    overview: "Correct misaligned teeth and jaw bite issues with modern metal braces, ceramic braces, or invisible aligners.",
    benefits: [
      "Properly aligns teeth and improves bite functionality",
      "Prevents uneven enamel wear and jaw joint strain",
      "Options for invisible, removable clear aligner trays",
      "Suitable for teenagers and adult patients alike"
    ],
    duration: "6 - 18 months depending on case complexity"
  }
};

function openServiceModal(serviceKey) {
  const data = serviceDetailsMap[serviceKey];
  if (!data) return;

  const container = document.getElementById('serviceModalBody');
  
  container.innerHTML = `
    <div class="modal-header">
      <div class="holo-badge">
        <svg class="svg-icon icon-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        <span>${data.badge}</span>
      </div>
      <h3>${data.title}</h3>
      <p>Silverline Dental Care • Specialized Procedure</p>
    </div>

    <div class="modal-img-wrap" style="height: 200px; border-radius: 14px; overflow: hidden; margin-bottom: 1.25rem;">
      <img src="${data.img}" alt="${data.title}" style="width:100%; height:100%; object-fit:cover;">
    </div>

    <p style="font-size: 0.95rem; color: var(--text-sub); line-height:1.6; margin-bottom: 1.25rem;">
      ${data.overview}
    </p>

    <h4 style="font-family: var(--font-heading); font-size: 1.05rem; margin-bottom: 0.75rem; color:#fff;">Key Clinical Benefits:</h4>
    <ul style="list-style: none; margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem;">
      ${data.benefits.map(b => `
        <li style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.875rem; color: var(--text-muted);">
          <svg class="svg-icon icon-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          ${b}
        </li>
      `).join('')}
    </ul>

    <div style="background: rgba(7, 12, 24, 0.5); padding: 0.8rem 1rem; border-radius: 10px; border: 1px solid rgba(255,255,255,0.08); margin-bottom: 1.5rem; font-size: 0.85rem; color: var(--cyan-glow);">
      <strong>Average Duration:</strong> ${data.duration}
    </div>

    <div style="display: flex; gap: 1rem;">
      <button class="holo-btn btn-primary btn-block" onclick="closeServiceModal(); openBookingModal();">
        Schedule Appointment For ${data.title}
      </button>
    </div>
  `;

  const modal = document.getElementById('serviceModal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeServiceModal() {
  const modal = document.getElementById('serviceModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

/* 6. FAQ TOGGLING */
function toggleFaq(element) {
  const activeItem = document.querySelector('.faq-item.active');
  if (activeItem && activeItem !== element) {
    activeItem.classList.remove('active');
  }
  element.classList.toggle('active');
}

/* 7. MOBILE NAVIGATION TOGGLE */
document.getElementById('mobileToggle')?.addEventListener('click', () => {
  const nav = document.getElementById('navMenu');
  nav.classList.toggle('active');
});

// Close mobile nav on click of link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navMenu')?.classList.remove('active');
  });
});

/* 8. HOLOGRAPHIC MOUSE TILT & SHINE EFFECT */
function initHoloMouseEffect() {
  const cards = document.querySelectorAll('.holo-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const shine = card.querySelector('.holo-card-shine');
      if (shine) {
        shine.style.transform = `translate(${x - rect.width / 2}px, ${y - rect.height / 2}px)`;
      }
    });
  });
}
