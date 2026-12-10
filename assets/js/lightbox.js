// Project card thumbnails link to the full-size image; when JS is available,
// open it in the shared <dialog> instead of navigating away.
(() => {
  const dialog = document.getElementById("project-lightbox");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const image = dialog.querySelector("img");
  const triggers = document.querySelectorAll("#home-my-work [data-lightbox]");

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const thumbnail = trigger.querySelector("img");
      image.src = trigger.href;
      image.alt = thumbnail ? thumbnail.alt : "";
      dialog.showModal();
    });
  });

  // showModal() handles Esc, the focus trap and focus return; this closes it
  // when the backdrop is clicked.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
