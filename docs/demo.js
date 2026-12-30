// Los dos equipos de la portada: lo que se pulsa en uno brinca al otro. Sin JavaScript, el dibujo se queda como está.
{
  const escena = document.querySelector(".escena"), hilo = escena.querySelector(".hilo"), bola = escena.querySelector(".bola");
  const aviso = document.querySelector(".aviso"), quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const cosa = (lado, que) => escena.querySelector(`[data-lado="${lado}"] [data-que="${que}"]`);
  const largo = hilo.getTotalLength();
  let turno = 0;

  const poner = k => { const p = hilo.getPointAtLength(largo * k); bola.setAttribute("transform", `translate(${p.x} ${p.y})`); };
  const llega = (lado, que) => {
    const c = cosa(lado, que), equipo = escena.querySelector(`[data-lado="${lado}"]`);
    c.classList.remove("falta");
    for (const [e, clase] of [[c, "cae"], [equipo, "bota"]]) { e.classList.remove(clase); void e.getBoundingClientRect(); e.classList.add(clase); }
    aviso.textContent = aviso.dataset[lado].replace("*", c.dataset.nombre);
  };
  const brinca = (desde, que) => {
    const mio = ++turno, al = desde === "pc" ? "mac" : "pc";
    if (quieto.matches) { poner(al === "mac" ? 1 : 0); llega(al, que); return; }
    let inicio;
    requestAnimationFrame(function paso(ahora) {
      if (mio !== turno) return;
      inicio ??= ahora;
      const k = Math.min((ahora - inicio) / 620, 1);
      poner(al === "mac" ? k : 1 - k);
      if (k < 1) requestAnimationFrame(paso); else llega(al, que);
    });
  };

  escena.classList.add("viva");
  for (const c of escena.querySelectorAll("[data-que]")) {
    const lado = c.closest("[data-lado]").dataset.lado;
    c.setAttribute("tabindex", "0");
    c.setAttribute("role", "button");
    c.setAttribute("aria-label", escena.dataset[lado].replace("*", c.dataset.nombre));
    if (lado === "mac") c.classList.add("falta");
    c.addEventListener("click", () => brinca(lado, c.dataset.que));
    c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); brinca(lado, c.dataset.que); } });
  }
  escena.removeAttribute("role");
  poner(0);
  aviso.textContent = aviso.dataset.inicio;
}
