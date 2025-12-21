(() => {
  let deferredPrompt = null;

  const isInstalled = () =>
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  if (isInstalled()) return;

  // --------- CREATE MODAL ----------
  const overlay = document.createElement("div");
  overlay.style.cssText = `
    position:fixed;
    inset:0;
    background:rgba(0,0,0,.75);
    display:flex;
    align-items:center;
    justify-content:center;
    z-index:999999;
    backdrop-filter:blur(4px);
  `;

  const modal = document.createElement("div");
  modal.style.cssText = `
    background:#0b0f14;
    color:#fff;
    width:320px;
    border-radius:16px;
    padding:20px;
    text-align:center;
    box-shadow:0 25px 60px rgba(0,0,0,.6);
    font-family:system-ui,sans-serif;
  `;

  modal.innerHTML = `
    <img src="icon-512.png"
         style="width:96px;height:96px;border-radius:20px;margin-bottom:12px">

    <h2 style="margin:8px 0 6px;font-size:20px">
      Install App
    </h2>

    <p style="opacity:.85;font-size:14px;margin-bottom:18px">
      Install for faster access and offline use
    </p>

    <button id="pwaInstallBtn"
      style="
        width:100%;
        padding:12px;
        border-radius:10px;
        border:none;
        background:#8b5cf6;
        color:white;
        font-size:15px;
        cursor:pointer;
        margin-bottom:10px;">
      Install
    </button>

    <button id="pwaCloseBtn"
      style="
        width:100%;
        padding:10px;
        border-radius:10px;
        border:none;
        background:#b91c1c;
        color:white;
        font-size:14px;
        cursor:pointer;">
      Close
    </button>
  `;

  overlay.appendChild(modal);

  const showModal = () => {
    if (!document.body.contains(overlay))
      document.body.appendChild(overlay);
  };

  const hideModal = () => {
    if (document.body.contains(overlay))
      overlay.remove();
  };

  // --------- EVENTS ----------
  window.addEventListener("beforeinstallprompt", e => {
    if (isInstalled()) return;

    e.preventDefault();
    deferredPrompt = e;
    showModal();
  });

  modal.querySelector("#pwaInstallBtn").onclick = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    hideModal();
  };

  modal.querySelector("#pwaCloseBtn").onclick = hideModal;

  window.addEventListener("appinstalled", hideModal);
})();
