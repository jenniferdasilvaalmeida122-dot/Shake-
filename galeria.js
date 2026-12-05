(() => {
  const main = document.getElementById("main");
  const observed = new WeakSet();

  async function carregarGaleria(track) {
    track.dataset.galleryState = "loading";
    const fotos = [...track.querySelectorAll("img")];
    for (const foto of fotos) {
      foto.fetchPriority = "high";
      foto.loading = "eager";
    }
    await Promise.allSettled(fotos.map(foto => foto.decode()));
    track.dataset.galleryState = "ready";
  }

  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      carregarGaleria(target);
    }
  }, { rootMargin: "1500px 0px" });

  function observar(track) {
    if (observed.has(track)) return;
    observed.add(track);
    observer.observe(track);
  }

  main.querySelectorAll(".shake-gallery-track").forEach(observar);
  // Framer can replace the initial HTML while mounting the responsive layout.
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches(".shake-gallery-track")) observar(node);
        node.querySelectorAll(".shake-gallery-track").forEach(observar);
      }
    }
  }).observe(main, { childList: true, subtree: true });
})();
