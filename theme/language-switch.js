(function () {
  const path = window.location.pathname;
  const match = path.match(/\/notes\/(id|en)(\/.*)?$/);

  if (!match) {
    return;
  }

  const current = match[1];
  const next = current === "id" ? "en" : "id";
  const target = path.replace(`/notes/${current}`, `/notes/${next}`);
  const label = next.toUpperCase();

  const container = document.createElement("a");
  container.className = "language-switch";
  container.href = target + window.location.search + window.location.hash;
  container.textContent = label;
  container.setAttribute("aria-label", `Switch notes language to ${label}`);

  const menuBar = document.getElementById("menu-bar");
  if (menuBar) {
    menuBar.appendChild(container);
  }
})();
