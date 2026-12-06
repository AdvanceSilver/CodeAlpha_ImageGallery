const photos = [
  {
    title: "Morning in the mountains",
    category: "nature",
    location: "Dolomites, Italy",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "A quiet forest path",
    category: "nature",
    location: "Green woodland",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "The last light",
    category: "nature",
    location: "Mountain landscape",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "Lines of the city",
    category: "architecture",
    location: "Modern architecture",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "Concrete and light",
    category: "architecture",
    location: "Urban details",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "A city perspective",
    category: "architecture",
    location: "City buildings",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "Quiet observer",
    category: "animals",
    location: "Wildlife",
    image: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "Into the wild",
    category: "animals",
    location: "Animal portrait",
    image: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "A moment in nature",
    category: "animals",
    location: "Wildlife photography",
    image: "https://images.unsplash.com/photo-1459262838948-3e2de6c1ec80?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "Somewhere by the sea",
    category: "travel",
    location: "Coastal escape",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "The open road",
    category: "travel",
    location: "A journey through nature",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "A place to wander",
    category: "travel",
    location: "Travel photography",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1100&q=85"
  }
];

// HTML ELEMENTS

const galleryGrid = document.getElementById("galleryGrid");
const photoCount = document.getElementById("photoCount");

const filterButtons = document.querySelectorAll(".filter-button");
const navigationLinks = document.querySelectorAll(".top-links a");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxPosition = document.getElementById("lightboxPosition");

const closeLightboxButton = document.getElementById("closeLightbox");
const previousImageButton = document.getElementById("previousImage");
const nextImageButton = document.getElementById("nextImage");

// APP STATE

let visiblePhotos = [...photos];
let currentIndex = 0;
let lastFocusedElement = null;

// CREATE GALLERY

function createGallery(filter = "all") {
  visiblePhotos = filter === "all"
    ? [...photos]
    : photos.filter(photo => photo.category === filter);

  galleryGrid.innerHTML = "";

  photoCount.textContent = visiblePhotos.length;

  if (visiblePhotos.length === 0) {
    galleryGrid.innerHTML =
      '<p class="empty-state">No photographs found in this category.</p>';
    return;
  }

  visiblePhotos.forEach((photo, index) => {
    const card = document.createElement("article");

    card.className = "photo-card";
    card.style.animationDelay = `${index * 45}ms`;

    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open ${photo.title}`);

    card.innerHTML = `
      <img
        src="${photo.image}"
        alt="${photo.title}"
        loading="lazy"
      >

      <div class="photo-info">
        <div>
          <h3>${photo.title}</h3>
          <p>${photo.location}</p>
        </div>

        <span class="open-symbol" aria-hidden="true">↗</span>
      </div>
    `;

    card.addEventListener("click", () => {
      openLightbox(index);
    });

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(index);
      }
    });

    galleryGrid.appendChild(card);
  });
}

// FILTER BUTTONS

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    // Remove highlight from all filters
    filterButtons.forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    // Highlight the selected filter
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    // Display selected category
    createGallery(button.dataset.filter);
  });
});

// OPEN LIGHTBOX

function openLightbox(index) {
  if (!visiblePhotos.length) return;

  lastFocusedElement = document.activeElement;

  currentIndex = index;

  updateLightbox();

  lightbox.classList.add("show");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  closeLightboxButton.focus();
}

// UPDATE LIGHTBOX CONTENT

function updateLightbox() {
  const photo = visiblePhotos[currentIndex];

  lightboxImage.src = photo.image;
  lightboxImage.alt = photo.title;

  lightboxTitle.textContent = photo.title;
  lightboxCategory.textContent = photo.category;

  lightboxPosition.textContent =
    `${currentIndex + 1} / ${visiblePhotos.length}`;
}

// CLOSE LIGHTBOX

function closeLightbox() {
  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

// NEXT IMAGE

function showNextImage() {
  if (!visiblePhotos.length) return;

  currentIndex =
    (currentIndex + 1) % visiblePhotos.length;

  updateLightbox();
}

// PREVIOUS IMAGE

function showPreviousImage() {
  if (!visiblePhotos.length) return;

  currentIndex =
    (currentIndex - 1 + visiblePhotos.length) %
    visiblePhotos.length;

  updateLightbox();
}

// NAVIGATION HIGHLIGHT

function setActiveNavigation(selectedLink) {
  navigationLinks.forEach(link => {
    const isActive = link === selectedLink;

    link.classList.toggle("active", isActive);
    link.setAttribute("aria-current", isActive ? "page" : "false");
  });
}

navigationLinks.forEach(link => {
  link.addEventListener("click", () => {
    setActiveNavigation(link);
  });
});

// UPDATE NAVIGATION WHEN SCROLLING

const pageSections = document.querySelectorAll("#gallery, #about");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {

    const visibleEntries = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

    if (visibleEntries.length === 0) return;

    const activeSection = visibleEntries[0].target.id;

    const activeLink = document.querySelector(
      `.top-links a[href="#${activeSection}"]`
    );

    if (activeLink) {
      setActiveNavigation(activeLink);
    }

  }, {
    threshold: [0.25, 0.5, 0.75]
  });

  pageSections.forEach(section => {
    sectionObserver.observe(section);
  });
}

// LIGHTBOX BUTTON EVENTS

closeLightboxButton.addEventListener("click", closeLightbox);

nextImageButton.addEventListener("click", showNextImage);

previousImageButton.addEventListener("click", showPreviousImage);

// CLOSE WHEN CLICKING OUTSIDE THE IMAGE

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

// KEYBOARD CONTROLS

document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("show")) return;

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowRight") {
    showNextImage();
  }

  if (event.key === "ArrowLeft") {
    showPreviousImage();
  }
});

// INITIALIZE GALLERY

createGallery("all");

filterButtons[0].setAttribute("aria-pressed", "true");