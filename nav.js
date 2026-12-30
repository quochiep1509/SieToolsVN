(() => {
  // Tự xác định prefix đường dẫn gốc dựa theo vị trí file nav.js
  const scriptEl = document.currentScript;
  const baseUrl = scriptEl
    ? new URL("./", scriptEl.src).href
    : "/";

  const NAV_ITEMS = [
    { label: "Home", href: baseUrl },
    { label: "Chat with Siebot", href: new URL("siebot/", baseUrl).href },
    { label: "Quick Ref For CB", href: new URL("quickrefcb/", baseUrl).href },
    { label: "Quick Technical Data", href: new URL("quicktechinfo/", baseUrl).href }
  ];

  // 1. Inject CSS một lần
  if (!document.getElementById("shared-nav-style")) {
    const style = document.createElement("style");
    style.id = "shared-nav-style";
    style.textContent = `
      /* Ép toàn bộ body/html không có khoảng hở thừa ở đầu trang */
      html, body {
        margin: 0 !important;
        padding: 0 !important;
      }

      .site-header-wrapper {
        width: 100%;
        background-color: transparent;
        border-bottom: 1px solid rgba(0, 230, 220, 0.25);
        margin-top: 0 !important;
        margin-bottom: 24px;
        box-sizing: border-box;
      }
      .site-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 8px 16px;
        width: 100%;
        max-width: 1100px;
        margin-left: auto;
        margin-right: auto;
        font-family: 'Comfortaa', sans-serif;
        box-sizing: border-box;
        zoom: 1;
      }
      .site-header .brand {
        color: #ffffff;
        font-size: 18px;
        font-weight: bold;
        text-decoration: none;
        letter-spacing: 0.5px;
      }
      .site-header .dropdown {
        position: relative;
        display: inline-block;
      }
      .site-header .dropbtn {
        background: transparent;
        border: 1px solid #00e6dc;
        border-radius: 4px;
        color: #00e6dc;
        padding: 4px 6px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: auto;
        margin: 0;
      }
      .site-header .dropbtn svg {
        width: 18px;
        height: 18px;
      }
      .site-header .dropbtn:hover,
      .site-header .dropbtn:focus {
        background-color: rgba(0, 230, 220, 0.15);
        outline: none;
      }
      .site-header .dropdown-menu {
        display: none;
        position: absolute;
        right: 0;
        top: calc(100% + 6px);
        background-color: #08083a;
        min-width: 180px;
        border: 1px solid #00e6dc;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
        z-index: 2000;
        text-align: left;
        overflow: hidden;
      }
      .site-header .dropdown-menu.show {
        display: block;
      }
      .site-header .dropdown-menu a {
        color: #ffffff;
        padding: 6px 12px;
        text-decoration: none;
        display: block;
        font-size: 12px;
        white-space: nowrap;
        border-bottom: 1px solid rgba(0, 230, 220, 0.15);
      }
      .site-header .dropdown-menu a:last-child {
        border-bottom: none;
      }
      .site-header .dropdown-menu a:hover,
      .site-header .dropdown-menu a.active {
        background: linear-gradient(to right, #00e6dc 0%, #00ffba 100%);
        color: #000000;
      }
    `;
    document.head.appendChild(style);
  }

  // 2. Render header vào placeholder (hoặc chèn đầu <body> nếu chưa có)
  const mount = document.getElementById("site-header-mount");
  
  const wrapper = document.createElement("div");
  wrapper.className = "site-header-wrapper";

  const header = document.createElement("header");
  header.className = "site-header";

  const currentPath = location.pathname.replace(/index\.html$/, "");
  const linksHtml = NAV_ITEMS.map((item) => {
    const itemPath = new URL(item.href).pathname.replace(/index\.html$/, "");
    const isActive = currentPath === itemPath ? ' class="active"' : "";
    return `<a href="${item.href}"${isActive}>${item.label}</a>`;
  }).join("");

  header.innerHTML = `
    <a href="${baseUrl}" class="brand">SieToolsVN</a>
    <div class="dropdown">
      <button type="button" class="dropbtn" id="sharedMenuBtn" aria-label="Menu" aria-expanded="false" aria-controls="sharedDropdownMenu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>
      <nav class="dropdown-menu" id="sharedDropdownMenu" aria-label="Main navigation">
        ${linksHtml}
      </nav>
    </div>
  `;

  wrapper.appendChild(header);

  if (mount) {
    mount.replaceWith(wrapper);
  } else {
    document.body.prepend(wrapper);
  }

  // 3. Sự kiện bật/tắt
  const btn = header.querySelector("#sharedMenuBtn");
  const menu = header.querySelector("#sharedDropdownMenu");

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = menu.classList.toggle("show");
    btn.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", (e) => {
    if (!header.contains(e.target)) {
      menu.classList.remove("show");
      btn.setAttribute("aria-expanded", "false");
    }
  });
})();
