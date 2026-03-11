const observer = new MutationObserver(() => {
  const host = document.querySelector("grammarly-popups");
  if (host?.shadowRoot && !host.shadowRoot.querySelector("#gfix")) {
    // Style to hide the overlay and make the content visible and selectable
    const s = document.createElement("style");
    s.id = "gfix";
    s.textContent =
      ".visibleContent,.overlay{display:none!important}.obscuredContent>div:first-child{filter:none!important;user-select:text!important}";
    host.shadowRoot.appendChild(s);

    // Prevent the overlay from blocking interactions with the content
    ["mousedown"].forEach((evt) => {
      document.addEventListener(
        evt,
        (e) => {
          e.stopImmediatePropagation();
        },
        true,
      );
    });
  }
});

observer.observe(document.body, { childList: true, subtree: true });
