{
  // Etiquetas de columna para las tablas apiladas en celular.
  for (const c of document.querySelectorAll('.stack td')) { let i = 0, q = c; while ((q = q.previousElementSibling)) i += q.colSpan; c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || ''; }

  // Marca en el menu la seccion visible.
  const links = [...document.querySelectorAll('.top nav a')];
  const byId = Object.fromEntries(links.map(a => [a.getAttribute('href').slice(1), a]));
  const sectionObserver = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach(a => a.classList.remove('on'));
      const a = byId[e.target.id];
      if (a) { a.classList.add('on'); a.scrollIntoView({ block: 'nearest', inline: 'center' }); }
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => sectionObserver.observe(s));

  // Copiar codigos de color.
  document.querySelectorAll('.copy').forEach(b => b.addEventListener('click', async () => {
    const hex = b.dataset.hex, label = b.textContent;
    try { await navigator.clipboard.writeText(hex); b.textContent = 'Copiado'; }
    catch { b.textContent = hex; }
    setTimeout(() => { b.textContent = label; }, 1400);
  }));
}
