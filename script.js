(() => {
  const body = document.body;
  const textScale = document.getElementById("textScale");
  const contrastToggle = document.getElementById("contrastToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const pageSearch = document.getElementById("pageSearch");
  const searchNotice = document.getElementById("searchNotice");
  const yearTargets = document.querySelectorAll("[data-current-year]");
  const chatButtons = Array.from(document.querySelectorAll(".floating-chat"));
  const filterButtons = Array.from(document.querySelectorAll(".chip-btn"));
  const filterItems = Array.from(document.querySelectorAll("[data-category]"));
  const clockDate = document.getElementById("clockDate");
  const clockTime = document.getElementById("clockTime");
  const hourHand = document.getElementById("hourHand");
  const minHand = document.getElementById("minHand");
  const secHand = document.getElementById("secHand");
  const weatherTemp = document.getElementById("weatherTemp");
  const weatherDesc = document.getElementById("weatherDesc");
  const weatherMeta = document.getElementById("weatherMeta");
  const weatherStatus = document.getElementById("weatherStatus");
  const weatherIcon = document.getElementById("weatherIcon");
  const aboutBrandVideo = document.getElementById("aboutBrandVideo");
  const brandReelBtn = document.getElementById("brandReelBtn");
  const aboutPlayBtn = document.getElementById("aboutPlayBtn");
  const aboutPauseBtn = document.getElementById("aboutPauseBtn");
  const countUps = Array.from(document.querySelectorAll(".count-up"));
  const homePlayableVideo = document.getElementById("homePlayableVideo");
  const playDemoBtn = document.getElementById("playDemoBtn");
  const pauseDemoBtn = document.getElementById("pauseDemoBtn");
  const newsAudio = document.getElementById("newsAudio");
  const audioPlayBtn = document.getElementById("audioPlayBtn");
  const audioPauseBtn = document.getElementById("audioPauseBtn");
  const pollChoices = document.getElementById("pollChoices");
  const pollResult = document.getElementById("pollResult");
  const startReactionBtn = document.getElementById("startReactionBtn");
  const catchReactionBtn = document.getElementById("catchReactionBtn");
  const reactionStatus = document.getElementById("reactionStatus");

  let fontSizePercent = 100;

  if (textScale) {
    textScale.addEventListener("click", () => {
      fontSizePercent = fontSizePercent >= 120 ? 100 : fontSizePercent + 10;
      body.style.fontSize = `${fontSizePercent}%`;
      textScale.setAttribute("aria-label", `Text size ${fontSizePercent} percent`);
    });
  }

  if (contrastToggle) {
    contrastToggle.addEventListener("click", () => {
      body.classList.toggle("high-contrast");
      const isEnabled = body.classList.contains("high-contrast");
      contrastToggle.setAttribute("aria-label", isEnabled ? "Disable high contrast mode" : "Enable high contrast mode");
      contrastToggle.setAttribute("aria-pressed", String(isEnabled));
      
      // Add visual feedback
      contrastToggle.style.animation = "none";
      setTimeout(() => {
        contrastToggle.style.animation = "togglePulse 0.4s ease";
      }, 10);
      
      // Save preference to localStorage
      localStorage.setItem("contrastMode", String(isEnabled));
    });
    
    // Set initial state from localStorage
    const savedContrastMode = localStorage.getItem("contrastMode") === "true";
    if (savedContrastMode) {
      body.classList.add("high-contrast");
      contrastToggle.setAttribute("aria-label", "Disable high contrast mode");
      contrastToggle.setAttribute("aria-pressed", "true");
    } else {
      contrastToggle.setAttribute("aria-pressed", "false");
    }
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  if (pageSearch) {
    const searchableItems = Array.from(document.querySelectorAll(".searchable"));
    pageSearch.addEventListener("input", () => {
      const query = pageSearch.value.trim().toLowerCase();
      let matchCount = 0;

      searchableItems.forEach((item) => {
        const text = item.textContent.toLowerCase();
        const matched = !query || text.includes(query);
        item.hidden = !matched;
        if (matched) {
          matchCount += 1;
        }
      });

      if (searchNotice) {
        searchNotice.textContent = query
          ? `${matchCount} result(s) found for "${query}".`
          : "Type in the search box to find content on this page.";
      }
    });
  }

  yearTargets.forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  const ensureChatPanel = () => {
    if (document.getElementById("siteChatPanel")) return;
    const panel = document.createElement("div");
    panel.id = "siteChatPanel";
    panel.className = "chat-panel";
    panel.innerHTML = `
      <div class="chat-panel-header">
        <strong>Angel World Support</strong>
        <button class="chat-close" aria-label="Close chat">×</button>
      </div>
      <div class="chat-panel-body" role="log" aria-live="polite">
        <div class="chat-msg bot">Hi! Need help? Ask me anything.</div>
      </div>
      <form class="chat-panel-input" aria-label="Send message">
        <input type="text" class="chat-text" placeholder="Type a message..." aria-label="Message input" />
        <button type="submit" class="chat-send">Send</button>
      </form>
    `;
    document.body.appendChild(panel);

    panel.querySelector(".chat-close").addEventListener("click", () => {
      panel.classList.remove("open");
    });

    const form = panel.querySelector(".chat-panel-input");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = panel.querySelector(".chat-text");
      const v = input.value.trim();
      if (!v) return;
      const bodyEl = panel.querySelector(".chat-panel-body");
      const userMsg = document.createElement("div");
      userMsg.className = "chat-msg user";
      userMsg.textContent = v;
      bodyEl.appendChild(userMsg);
      input.value = "";
      bodyEl.scrollTop = bodyEl.scrollHeight;
      setTimeout(() => {
        const bot = document.createElement("div");
        bot.className = "chat-msg bot";
        bot.textContent = "Thanks! We'll get back to you shortly.";
        bodyEl.appendChild(bot);
        bodyEl.scrollTop = bodyEl.scrollHeight;
      }, 700);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const p = document.getElementById("siteChatPanel");
        if (p) p.classList.remove("open");
      }
    });
  };

  const openChatPanel = () => {
    // If a third-party chat widget is loaded (e.g., Tawk.to), open it instead
    try {
      if (window.Tawk_API && typeof window.Tawk_API.toggle === "function") {
        window.Tawk_API.toggle();
        return;
      }
      if (window.Tawk_API && typeof window.Tawk_API.maximize === "function") {
        window.Tawk_API.maximize();
        return;
      }
    } catch (e) {
      // ignore and fall back to local chat panel
    }

    ensureChatPanel();
    const panel = document.getElementById("siteChatPanel");
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) {
      const input = panel.querySelector(".chat-text");
      input.focus();
    }
  };

  if (chatButtons.length) {
    chatButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openChatPanel();
      });
    });
  }

  if (filterButtons.length && filterItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-filter");
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        filterItems.forEach((item) => {
          const category = item.getAttribute("data-category");
          const matched = selected === "all" || selected === category;
          item.hidden = !matched;
        });
      });
    });
  }

  const setLiveClock = () => {
    if (!clockTime || !clockDate) {
      return;
    }
    const now = new Date();
    clockTime.textContent = now.toLocaleTimeString();
    clockDate.textContent = now.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    if (hourHand && minHand && secHand) {
      const seconds = now.getSeconds();
      const minutes = now.getMinutes() + seconds / 60;
      const hours = (now.getHours() % 12) + minutes / 60;
      secHand.style.transform = `rotate(${seconds * 6}deg)`;
      minHand.style.transform = `rotate(${minutes * 6}deg)`;
      hourHand.style.transform = `rotate(${hours * 30}deg)`;
    }
  };

  setLiveClock();
  setInterval(setLiveClock, 1000);

  const loadWeather = async () => {
    if (!weatherTemp || !weatherDesc || !weatherMeta) {
      return;
    }
    try {
      const lat = 5.6992;
      const lon = -0.187;
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error("Weather fetch failed");
      }
      const data = await res.json();
      const current = data.current || {};
      const weatherInfo = {
        0: { label: "Sunny", icon: "☀️", desc: "Clear sky" },
        1: { label: "Mostly sunny", icon: "🌤️", desc: "Mainly clear" },
        2: { label: "Partly cloudy", icon: "⛅", desc: "Partly cloudy" },
        3: { label: "Cloudy", icon: "☁️", desc: "Overcast" },
        45: { label: "Foggy", icon: "🌫️", desc: "Fog" },
        48: { label: "Foggy", icon: "🌫️", desc: "Fog" },
        51: { label: "Light drizzle", icon: "🌦️", desc: "Light drizzle" },
        53: { label: "Drizzle", icon: "🌦️", desc: "Drizzle" },
        55: { label: "Heavy drizzle", icon: "🌧️", desc: "Heavy drizzle" },
        61: { label: "Light rain", icon: "🌧️", desc: "Light rain" },
        63: { label: "Rainy", icon: "🌧️", desc: "Rain" },
        65: { label: "Heavy rain", icon: "⛈️", desc: "Heavy rain" },
        71: { label: "Snow", icon: "❄️", desc: "Snow" },
        80: { label: "Showers", icon: "🌦️", desc: "Rain showers" },
        81: { label: "Showers", icon: "🌧️", desc: "Rain showers" },
        82: { label: "Heavy showers", icon: "⛈️", desc: "Heavy rain" },
        95: { label: "Thunderstorm", icon: "⛈️", desc: "Thunderstorm" },
        96: { label: "Thunderstorm", icon: "⛈️", desc: "Thunderstorm" },
        99: { label: "Thunderstorm", icon: "⛈️", desc: "Thunderstorm" },
      };
      const weatherCode = Number(current.weather_code);
      const currentWeather = weatherInfo[weatherCode] || { label: "Partly cloudy", icon: "⛅", desc: "Partly cloudy" };
      weatherTemp.textContent = String(Math.round(current.temperature_2m ?? 31));
      if (weatherStatus) weatherStatus.textContent = currentWeather.label;
      if (weatherIcon) weatherIcon.textContent = currentWeather.icon;
      weatherDesc.textContent = currentWeather.desc;
      weatherMeta.textContent = `Humidity ${current.relative_humidity_2m ?? 71}% | Wind ${Math.round(
        current.wind_speed_10m ?? 8
      )} km/h`;
    } catch (_) {
      weatherTemp.textContent = "31";
      if (weatherStatus) weatherStatus.textContent = "Partly cloudy";
      if (weatherIcon) weatherIcon.textContent = "⛅";
      weatherDesc.textContent = "Partly cloudy";
      weatherMeta.textContent = "Humidity 71% | Wind 8 km/h";
    }
  };

  loadWeather();

  const animateCount = (el) => {
    const target = Number(el.getAttribute("data-target"));
    if (!Number.isFinite(target)) {
      return;
    }
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = String(current);
    }, 30);
  };

  if (countUps.length) {
    countUps.forEach((el) => animateCount(el));
  }

  if (homePlayableVideo && playDemoBtn && pauseDemoBtn) {
    playDemoBtn.addEventListener("click", () => {
      homePlayableVideo.play().catch(() => {});
    });
    pauseDemoBtn.addEventListener("click", () => {
      homePlayableVideo.pause();
    });
  }

  if (newsAudio && audioPlayBtn && audioPauseBtn) {
    audioPlayBtn.addEventListener("click", () => {
      newsAudio.play().catch(() => {});
    });
    audioPauseBtn.addEventListener("click", () => {
      newsAudio.pause();
    });
  }

  if (brandReelBtn && aboutBrandVideo) {
    brandReelBtn.addEventListener("click", () => {
      aboutBrandVideo.scrollIntoView({ behavior: "smooth", block: "center" });
      aboutBrandVideo.play().catch(() => {});
    });
  }

  if (aboutBrandVideo && aboutPlayBtn && aboutPauseBtn) {
    aboutPlayBtn.addEventListener("click", () => {
      aboutBrandVideo.play().catch(() => {});
    });
    aboutPauseBtn.addEventListener("click", () => {
      aboutBrandVideo.pause();
    });
  }

  if (pollChoices && pollResult) {
    const items = Array.from(pollChoices.querySelectorAll("span[data-poll]"));
    items.forEach((item) => {
      item.addEventListener("click", () => {
        items.forEach((x) => x.classList.remove("active"));
        item.classList.add("active");
        pollResult.textContent = `Selected: ${item.getAttribute("data-poll")}`;
      });
    });
  }

  if (startReactionBtn && catchReactionBtn && reactionStatus) {
    let startTime = 0;
    let timeoutId;
    startReactionBtn.addEventListener("click", () => {
      reactionStatus.textContent = "Get ready...";
      catchReactionBtn.disabled = true;
      clearTimeout(timeoutId);
      const delay = Math.floor(Math.random() * 2000) + 1000;
      timeoutId = setTimeout(() => {
        startTime = performance.now();
        catchReactionBtn.disabled = false;
        reactionStatus.textContent = "NOW! Click Catch Now!";
      }, delay);
    });

    catchReactionBtn.addEventListener("click", () => {
      const result = Math.round(performance.now() - startTime);
      catchReactionBtn.disabled = true;
      reactionStatus.textContent = `Great! Your reaction time: ${result} ms`;
    });
  }
})();
