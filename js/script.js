/* =============================================
   ATRAYEE DAS — PORTFOLIO JS
   Three.js + GSAP Powered Interactions
   ============================================= */

// ── Preloader ──────────────────────────────────────────
const preloader = document.getElementById("preloader");
const preloaderFill = document.getElementById("preloader-fill");
const preloaderPercent = document.getElementById("preloader-percent");

let progress = 0;
const loadInterval = setInterval(() => {
  progress += Math.random() * 18;
  if (progress >= 100) {
    progress = 100;
    clearInterval(loadInterval);
    setTimeout(() => {
      preloader.classList.add("hidden");
      document.body.style.overflow = "auto";
      initAll();
    }, 400);
  }
  preloaderFill.style.width = progress + "%";
  preloaderPercent.textContent = Math.floor(progress) + "%";
}, 80);

document.body.style.overflow = "hidden";

// ── Custom Cursor ──────────────────────────────────────
const cursor = document.getElementById("cursor");
const cursorFollower = document.getElementById("cursor-follower");
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener("mousemove", (e) => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + "px";
  cursor.style.top = my + "px";
});

function animateCursorFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  cursorFollower.style.left = fx + "px";
  cursorFollower.style.top = fy + "px";
  requestAnimationFrame(animateCursorFollower);
}
animateCursorFollower();

document.querySelectorAll("a, button, input, textarea, .card-3d, .about-card, .sim-card, .project-card, .skill-category, .tech-item").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.style.width = "16px";
    cursor.style.height = "16px";
    cursorFollower.style.width = "70px";
    cursorFollower.style.height = "70px";
    cursorFollower.style.borderColor = "rgba(124,92,252,1)";
    cursorFollower.style.backgroundColor = "rgba(124,92,252,0.1)";
    cursorFollower.style.boxShadow = "0 0 20px rgba(124,92,252,0.5)";
  });
  el.addEventListener("mouseleave", () => {
    cursor.style.width = "8px";
    cursor.style.height = "8px";
    cursorFollower.style.width = "36px";
    cursorFollower.style.height = "36px";
    cursorFollower.style.borderColor = "rgba(124,92,252,0.5)";
    cursorFollower.style.backgroundColor = "transparent";
    cursorFollower.style.boxShadow = "none";
  });
});

// ── Main Init ──────────────────────────────────────────
function initAll() {
  initHeroCanvas();
  initSkillsCanvas();
  initNavbar();
  initScrollReveal();
  initCardTilt();
  initHamburger();
  initContactForm();
  initParallax();
}

// ── Three.js Hero Canvas ────────────────────────────────
function initHeroCanvas() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.parentElement.offsetWidth, canvas.parentElement.offsetHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.parentElement.offsetWidth / canvas.parentElement.offsetHeight, 0.1, 1000);
  camera.position.z = 5;

  // Particle geometry
  const count = 1800;
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const alphas = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    sizes[i] = Math.random() * 2 + 0.5;
    alphas[i] = Math.random() * 0.6 + 0.2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

  const vertShader = `
    attribute float size;
    varying float vAlpha;
    void main() {
      vAlpha = 0.4 + 0.6 * (position.z + 4.0) / 8.0;
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = size * (280.0 / -mvPos.z);
      gl_Position = projectionMatrix * mvPos;
    }
  `;
  const fragShader = `
    varying float vAlpha;
    void main() {
      vec2 xy = gl_PointCoord * 2.0 - 1.0;
      float r = dot(xy, xy);
      if (r > 1.0) discard;
      float a = (1.0 - r) * vAlpha;
      gl_FragColor = vec4(0.53, 0.40, 0.99, a * 0.7);
    }
  `;

  const mat = new THREE.ShaderMaterial({
    vertexShader: vertShader,
    fragmentShader: fragShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  // Wireframe sphere
  const sphereGeo = new THREE.IcosahedronGeometry(2, 1);
  const sphereMat = new THREE.MeshBasicMaterial({
    color: 0x7c5cfc,
    wireframe: true,
    transparent: true,
    opacity: 0.04,
  });
  const sphere = new THREE.Mesh(sphereGeo, sphereMat);
  sphere.position.set(3, 0.5, -2);
  scene.add(sphere);

  // Mouse parallax
  let mouseX = 0, mouseY = 0;
  document.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  let clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    particles.rotation.y = elapsed * 0.04;
    particles.rotation.x = Math.sin(elapsed * 0.02) * 0.1;

    sphere.rotation.x = elapsed * 0.3;
    sphere.rotation.y = elapsed * 0.2;

    camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.04;
    camera.position.y += (mouseY * 0.3 - camera.position.y) * 0.04;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", () => {
    const w = canvas.parentElement.offsetWidth;
    const h = canvas.parentElement.offsetHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
}

// ── Three.js Skills Canvas ──────────────────────────────
function initSkillsCanvas() {
  const container = document.getElementById("skills-canvas");
  if (!container || typeof THREE === "undefined") return;

  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;";
  container.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.offsetWidth, container.offsetHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, container.offsetWidth / container.offsetHeight, 0.1, 1000);
  camera.position.z = 8;

  // Torus knot
  const torusGeo = new THREE.TorusKnotGeometry(2.5, 0.15, 120, 16);
  const torusMat = new THREE.MeshBasicMaterial({
    color: 0x7c5cfc,
    wireframe: true,
    transparent: true,
    opacity: 0.05,
  });
  const torus = new THREE.Mesh(torusGeo, torusMat);
  torus.position.set(-8, 0, -4);
  scene.add(torus);

  const torusGeo2 = new THREE.TorusKnotGeometry(1.8, 0.1, 80, 12);
  const torus2 = new THREE.Mesh(torusGeo2, new THREE.MeshBasicMaterial({
    color: 0xb47bff, wireframe: true, transparent: true, opacity: 0.04
  }));
  torus2.position.set(10, 2, -5);
  scene.add(torus2);

  let clk = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clk.getElapsedTime();
    torus.rotation.x = t * 0.2;
    torus.rotation.y = t * 0.15;
    torus2.rotation.x = -t * 0.18;
    torus2.rotation.z = t * 0.12;
    renderer.render(scene, camera);
  }
  animate();
}

// ── Navbar Scroll ──────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  });
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
      const mobileMenu = document.getElementById("mobile-menu");
      if (mobileMenu.classList.contains("open")) toggleMenu();
    });
  });
}

// ── Hamburger Menu ─────────────────────────────────────
function initHamburger() {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");
  hamburger.addEventListener("click", toggleMenu);
  function toggleMenu() {
    hamburger.classList.toggle("open");
    mobileMenu.classList.toggle("open");
  }
}

// ── Scroll Reveal ──────────────────────────────────────
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal-up, .reveal-right");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = parseFloat(el.dataset.delay || 0) * 1000;
          setTimeout(() => el.classList.add("visible"), delay);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  elements.forEach((el) => observer.observe(el));
}

// ── 3D Card Tilt ───────────────────────────────────────
function initCardTilt() {
  document.querySelectorAll(".card-3d").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const dx = (x - cx) / cx;
      const dy = (y - cy) / cy;
      card.style.transform = `perspective(800px) rotateY(${dx * 7}deg) rotateX(${-dy * 7}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg) translateY(0)";
    });
  });
}

// ── Parallax Elements ──────────────────────────────────
function initParallax() {
  const orbs = document.querySelectorAll(".portrait-orb");
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    orbs.forEach((orb, i) => {
      orb.style.transform = `translateY(${y * (i % 2 === 0 ? 0.06 : -0.06)}px)`;
    });
  });
}

// ── Contact Form ───────────────────────────────────────
function initContactForm() {
  const form = document.getElementById("contact-form");
  const btn = document.getElementById("form-submit-btn");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const originalHTML = btn.innerHTML;
    btn.innerHTML = "<span>Sending...</span>";
    btn.disabled = true;

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Send to WhatsApp
    const whatsappText = `Hello, I am ${name}.\nEmail: ${email}\nSubject: ${subject}\nMessage:\n${message}`;
    const whatsappUrl = `https://wa.me/918910206311?text=${encodeURIComponent(whatsappText)}`;

    // Send email using FormSubmit
    fetch("https://formsubmit.co/ajax/alipd71@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name: name,
            email: email,
            subject: subject,
            message: message
        })
    })
    .then(response => response.json())
    .then(data => {
        btn.innerHTML = '<span>Message Sent! ✓</span>';
        btn.style.background = "#4ade80";
        
        // Redirect to WhatsApp in the current tab
        window.location.href = whatsappUrl;

        setTimeout(() => {
          btn.innerHTML = originalHTML;
          btn.disabled = false;
          btn.style.background = "";
          form.reset();
        }, 3000);
    })
    .catch(error => {
        btn.innerHTML = '<span>Error! Try Again</span>';
        btn.style.background = "#ef4444";
        setTimeout(() => {
          btn.innerHTML = originalHTML;
          btn.disabled = false;
          btn.style.background = "";
        }, 3000);
    });
  });
}

// ── Ticker Duplicate for Infinite Loop ─────────────────
(function() {
  const track = document.getElementById("ticker-track");
  if (track) {
    const clone = track.innerHTML;
    track.innerHTML += clone;
  }
})();

// ── Typing Animation for Hero Role ─────────────────────
const roles = ["Problem Solver", "Software Engineer", "Web Developer", "AI/ML Enthusiast", "Tech Explorer"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const dynamicRoleEl = document.getElementById("dynamic-role");

function typeRole() {
  if (!dynamicRoleEl) return;
  const currentRole = roles[roleIndex];
  
  if (isDeleting) {
    dynamicRoleEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    dynamicRoleEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = isDeleting ? 40 : 80;

  if (!isDeleting && charIndex === currentRole.length) {
    typeSpeed = 2000; // Pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typeSpeed = 400; // Pause before typing next
  }

  setTimeout(typeRole, typeSpeed);
}

if (dynamicRoleEl) {
  setTimeout(typeRole, 1000);
}
