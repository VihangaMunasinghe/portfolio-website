/**
 * Tech Stack accordion. Each group's open state lives on `.group.is-open`; the header button
 * mirrors it in aria-expanded, and collapsed bodies get `inert` so their tiles leave the
 * accessibility tree. "Expand all / Collapse all" flips every group at once.
 */
export function initStack(): void {
  const section = document.getElementById('stack');
  if (!section) return;

  const groups = Array.from(section.querySelectorAll<HTMLElement>('.group'));
  const toggleAll = section.querySelector<HTMLButtonElement>('.toggle-all');

  const setOpen = (group: HTMLElement, open: boolean) => {
    group.classList.toggle('is-open', open);
    group.querySelector('.hd')?.setAttribute('aria-expanded', String(open));
    const body = group.querySelector<HTMLElement>('.body');
    if (body) body.inert = !open;
  };

  const syncToggleAll = () => {
    if (!toggleAll) return;
    const allOpen = groups.every((g) => g.classList.contains('is-open'));
    toggleAll.textContent = (allOpen ? toggleAll.dataset.labelCollapse : toggleAll.dataset.labelExpand) ?? '';
  };

  for (const group of groups) {
    setOpen(group, group.classList.contains('is-open'));
    group.querySelector('.hd')?.addEventListener('click', () => {
      setOpen(group, !group.classList.contains('is-open'));
      syncToggleAll();
    });
  }

  toggleAll?.addEventListener('click', () => {
    const open = !groups.every((g) => g.classList.contains('is-open'));
    for (const g of groups) setOpen(g, open);
    syncToggleAll();
  });

  syncToggleAll();
}
