(function () {
      const STORAGE_KEY = "kidsGameFavoritesV1";

      function loadFavorites() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return [];
          const parsed = JSON.parse(raw);
          return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
          return [];
        }
      }

      function saveFavorites(list) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        } catch (e) {
          // ignore storage errors
        }
      }

      const favorites = new Set(loadFavorites());

      document.querySelectorAll(".site-card").forEach(card => {
        const btn = card.querySelector(".fav-btn");
        const link = card.querySelector(".site-link");
        if (!btn || !link) return;

        const id = link.href;

        // Set initial state
        if (favorites.has(id)) {
          btn.classList.add("fav-on");
          btn.textContent = "★";
        } else {
          btn.classList.remove("fav-on");
          btn.textContent = "☆";
        }

        btn.addEventListener("click", e => {
          e.preventDefault();
          e.stopPropagation();
          if (favorites.has(id)) {
            favorites.delete(id);
            btn.classList.remove("fav-on");
            btn.textContent = "☆";
          } else {
            favorites.add(id);
            btn.classList.add("fav-on");
            btn.textContent = "★";
          }
          saveFavorites(Array.from(favorites));
        });
      });
    })();