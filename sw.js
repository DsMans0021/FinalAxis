const CACHE = "final-lab-v24";
const CORE = [
  "./",
  "./index.html",
  "./404.html",
  "./offline.html",
  "./manifest.webmanifest",
  "./assets/style.css",
  "./assets/site.js",
  "./assets/search-index.json",
  "./assets/icon.svg",
  "./assets/sans.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./index.html",
  "./formulas.html",
  "./exams.html",
  "./physics/deformation.html",
  "./physics/energy-transfer.html",
  "./physics/final-exam-2.html",
  "./physics/final-exam-3.html",
  "./physics/final-exam-4.html",
  "./physics/final-exam-5.html",
  "./physics/final-exam.html",
  "./physics/first-law.html",
  "./physics/fluid-dynamics.html",
  "./physics/fluids.html",
  "./physics/formulas.html",
  "./physics/gravitation.html",
  "./physics/ideal-gas.html",
  "./physics/index.html",
  "./physics/revision.html",
  "./physics/second-law.html",
  "./physics/units.html",
  "./physics/viscosity.html",
  "./physics/zeroth-law.html",
  "./chemistry/corrosion.html",
  "./chemistry/electrochemistry.html",
  "./chemistry/fertilizer-cement.html",
  "./chemistry/final-exam-2.html",
  "./chemistry/final-exam-3.html",
  "./chemistry/final-exam-4.html",
  "./chemistry/final-exam-5.html",
  "./chemistry/final-exam.html",
  "./chemistry/formulas.html",
  "./chemistry/gases.html",
  "./chemistry/index.html",
  "./chemistry/material-balance.html",
  "./chemistry/pollution.html",
  "./chemistry/revision.html",
  "./chemistry/solutions.html",
  "./chemistry/units.html",
  "./chemistry/water-treatment.html",
  "./algebra/complex-numbers.html",
  "./algebra/conic-sections.html",
  "./algebra/final-exam-2.html",
  "./algebra/final-exam-3.html",
  "./algebra/final-exam-4.html",
  "./algebra/final-exam-5.html",
  "./algebra/final-exam.html",
  "./algebra/formulas.html",
  "./algebra/gauss-method.html",
  "./algebra/index.html",
  "./algebra/numerical-analysis.html",
  "./algebra/revision.html",
  "./algebra/theory-of-equations.html",
  "./mechanics/equilibrium.html",
  "./mechanics/final-exam-2.html",
  "./mechanics/final-exam-3.html",
  "./mechanics/final-exam-4.html",
  "./mechanics/final-exam-5.html",
  "./mechanics/final-exam.html",
  "./mechanics/forces.html",
  "./mechanics/formulas.html",
  "./mechanics/friction.html",
  "./mechanics/impulsive-motion.html",
  "./mechanics/index.html",
  "./mechanics/linear-motion.html",
  "./mechanics/moments.html",
  "./mechanics/plane-motion.html",
  "./mechanics/projectiles.html",
  "./mechanics/relative-motion.html",
  "./mechanics/revision.html",
  "./mechanics/vectors.html",
  "./mechanics/wrench.html"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE).map(key => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then(hit => hit || caches.match("./offline.html")))
    );
    return;
  }

  // CSS/JS: network-first so a deployment is visible immediately, with cache fallback for offline
  if (url.pathname.endsWith(".css") || url.pathname.endsWith(".js")) {
    event.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(cache => cache.put(req, copy));
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(cache => cache.put(req, copy));
      return res;
    }).catch(() => caches.match("./offline.html")))
  );
});
