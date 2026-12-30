// Ofrece la descarga del sistema de quien visita. Sin JavaScript quedan las dos.
{
  const p = (navigator.userAgentData?.platform || navigator.platform || "").toLowerCase();
  const movil = navigator.maxTouchPoints > 1 && p.startsWith("mac") || /android|iphone|ipad/i.test(navigator.userAgent);
  const sistema = movil ? "" : p.startsWith("win") ? "windows" : p.startsWith("mac") ? "mac" : "";
  if (sistema) document.querySelector(".descarga").prepend(document.querySelector(`.descarga [data-sistema="${sistema}"]`));
  document.querySelector(".descarga").dataset.visita = sistema || "otro";
}

for (const b of document.querySelectorAll(".orden button")) b.addEventListener("click", async () => {
  const codigo = b.previousElementSibling, antes = b.textContent;
  try {
    await navigator.clipboard.writeText(codigo.textContent);
    b.textContent = b.dataset.hecho;
  } catch {
    getSelection().selectAllChildren(codigo);
    b.textContent = b.dataset.aMano;
  }
  setTimeout(() => { b.textContent = antes; }, 1800);
});
