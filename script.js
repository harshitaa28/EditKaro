const portfolioItems = [
  {
    title: "Snackable Founder Reel",
    category: "short",
    label: "Short-form",
    format: "9:16",
    description: "A punchy reel edit with kinetic captions, speed ramps, emoji beats, and a clear CTA for social growth.",
    gradient: "linear-gradient(135deg, #ff5d4d, #ffd166, #b8ff2c)",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  },
  {
    title: "Creator Deep-Dive Episode",
    category: "long",
    label: "Long-form",
    format: "16:9",
    description: "A long-form YouTube cut with chapters, B-roll rhythm, retention resets, and polished sound design.",
    gradient: "linear-gradient(135deg, #111217, #3fd7ff, #f7f8ff)",
    video: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    title: "Rank Push Montage",
    category: "gaming",
    label: "Gaming",
    format: "16:9",
    description: "High-impact gaming highlights with HUD-aware crops, beat drops, shake accents, and kill-sync transitions.",
    gradient: "linear-gradient(135deg, #7c5cff, #3fd7ff, #111217)",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  },
  {
    title: "Derby Night Hype Cut",
    category: "football",
    label: "Football",
    format: "9:16",
    description: "A dramatic football edit using crowd pulses, speed ramps, texture overlays, and match-day typography.",
    gradient: "linear-gradient(135deg, #b8ff2c, #111217, #ff5d4d)",
    video: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    title: "Beauty Product Launch",
    category: "ecommerce",
    label: "eCommerce",
    format: "1:1",
    description: "A conversion-focused product ad with macro shots, benefit callouts, offer framing, and clean motion.",
    gradient: "linear-gradient(135deg, #ff7db8, #fffdf6, #ff5d4d)",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  },
  {
    title: "Mini Documentary Trailer",
    category: "documentary",
    label: "Documentary",
    format: "16:9",
    description: "A documentary-style trailer with interview pacing, archival texture, captions, and cinematic transitions.",
    gradient: "linear-gradient(135deg, #103946, #3fd7ff, #f4f0e8)",
    video: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    title: "Neon Grade Before/After",
    category: "grading",
    label: "Color Grading",
    format: "4:5",
    description: "A color grade showcase moving from flat footage to rich skin tones, contrast, and branded mood.",
    gradient: "linear-gradient(135deg, #232323, #ff5d4d, #3fd7ff)",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  },
  {
    title: "Anime AMV Energy Cut",
    category: "anime",
    label: "Anime",
    format: "9:16",
    description: "A stylized anime edit with flash frames, impact typography, glitch transitions, and music-led pacing.",
    gradient: "linear-gradient(135deg, #7c5cff, #ff7db8, #3fd7ff)",
    video: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    title: "App Install Performance Ad",
    category: "ads",
    label: "Ads",
    format: "4:5",
    description: "A paid social ad concept with problem-solution framing, UI motion, proof points, and CTA end card.",
    gradient: "linear-gradient(135deg, #111217, #b8ff2c, #3fd7ff)",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  }
];

const grid = document.querySelector(".portfolio-grid");
const filters = document.querySelectorAll(".filter");
const lightbox = document.querySelector(".lightbox");
const lightboxCard = document.querySelector(".lightbox-card");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxCategory = document.querySelector("#lightbox-category");
const lightboxDescription = document.querySelector("#lightbox-description");
const lightboxVideo = document.querySelector("#lightbox-video");
const closeLightbox = document.querySelector(".close-lightbox");
const menuToggle = document.querySelector(".menu-toggle");
const topNav = document.querySelector(".top-nav");

function renderPortfolio(filter = "all") {
  const visibleItems = filter === "all"
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === filter);

  grid.innerHTML = visibleItems.map((item, index) => `
    <article class="video-card reveal visible" style="--thumb-gradient: ${item.gradient}" data-index="${portfolioItems.indexOf(item)}" tabindex="0" aria-label="Open ${item.title} preview">
      <div class="thumb">
        <video src="${item.video}" muted loop playsinline preload="metadata"></video>
        <span class="video-label">${item.label}</span>
        <span class="play-dot"></span>
      </div>
      <div class="card-copy">
        <div class="card-meta">
          <span>${item.label}</span>
          <span>${item.format}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    </article>
  `).join("");

  [...grid.querySelectorAll(".video-card")].forEach((card, index) => {
    const previewVideo = card.querySelector("video");
    card.style.transitionDelay = `${index * 45}ms`;
    card.addEventListener("mouseenter", () => {
      previewVideo.play().catch(() => {});
    });
    card.addEventListener("mouseleave", () => {
      previewVideo.pause();
      previewVideo.currentTime = 0;
    });
    card.addEventListener("click", () => openPreview(Number(card.dataset.index)));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPreview(Number(card.dataset.index));
      }
    });
  });
}

function openPreview(index) {
  const item = portfolioItems[index];
  lightboxTitle.textContent = item.title;
  lightboxCategory.textContent = item.label;
  lightboxDescription.textContent = item.description;
  lightboxCard.style.setProperty("--active-gradient", item.gradient);
  lightboxVideo.src = item.video;
  lightboxVideo.load();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  closeLightbox.focus();
}

function hidePreview() {
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");
  lightboxVideo.load();
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((filter) => filter.classList.remove("active"));
    button.classList.add("active");
    renderPortfolio(button.dataset.filter);
  });
});

closeLightbox.addEventListener("click", hidePreview);
document.querySelector(".lightbox-backdrop").addEventListener("click", hidePreview);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hidePreview();
    topNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

menuToggle.addEventListener("click", () => {
  const isOpen = topNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".top-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    topNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

renderPortfolio();
