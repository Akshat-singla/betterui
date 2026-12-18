const STORAGE_KEY = 'bettertab.search-tabs.v1';

function newTab() {
  return { id: Math.random().toString(36).slice(2, 10), query: '' };
}

function restoreTabs() {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (!saved) return { tabs: [newTab()], activeId: null };
    const state = JSON.parse(saved);
    const tabs = Array.isArray(state.tabs)
      ? state.tabs.filter((tab) => tab && typeof tab.id === 'string' && typeof tab.query === 'string')
      : [];
    if (!tabs.length) return { tabs: [newTab()], activeId: null };
    return {
      tabs,
      activeId: tabs.some((tab) => tab.id === state.activeId) ? state.activeId : tabs[0].id,
    };
  } catch (error) {
    console.warn('Could not restore BetterTab search tabs.', error);
    return { tabs: [newTab()], activeId: null };
  }
}

export function createSearchTabs({ root, addButton, search }) {
  let { tabs, activeId } = restoreTabs();
  if (!activeId) activeId = tabs[0].id;

  const activeTab = () => tabs.find((tab) => tab.id === activeId);

  function persist() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ tabs, activeId }));
    } catch (error) {
      console.warn('Could not save BetterTab search tabs.', error);
    }
  }

  function saveDraft() {
    const current = activeTab();
    if (current) current.query = search.getDraft();
  }

  function labelFor(tab, index) {
    const query = tab.query.trim();
    if (!query) return index === 0 ? 'New Tab' : `New Tab ${index + 1}`;
    return query.length > 24 ? `${query.slice(0, 23)}...` : query;
  }

  function render() {
    root.replaceChildren();
    tabs.forEach((tab, index) => {
      const item = document.createElement('div');
      item.className = 'tab-item';
      item.setAttribute('role', 'presentation');
      item.setAttribute('aria-selected', String(tab.id === activeId));

      const select = document.createElement('button');
      select.className = 'tab-select';
      select.type = 'button';
      select.setAttribute('role', 'tab');
      select.setAttribute('aria-selected', String(tab.id === activeId));
      select.textContent = labelFor(tab, index);
      select.title = tab.query || 'New Tab';
      select.addEventListener('click', () => activate(tab.id));

      const close = document.createElement('button');
      close.className = 'tab-close';
      close.type = 'button';
      close.setAttribute('aria-label', `Close ${labelFor(tab, index)}`);
      close.textContent = '×';
      close.addEventListener('click', () => closeTab(tab.id));

      item.append(select, close);
      root.append(item);
    });
  }

  function activate(id) {
    saveDraft();
    activeId = id;
    search.setDraft(activeTab()?.query || '');
    persist();
    render();
  }

  function closeTab(id) {
    saveDraft();
    const index = tabs.findIndex((tab) => tab.id === id);
    if (index < 0) return;
    if (tabs.length === 1) {
      tabs[0].query = '';
      activeId = tabs[0].id;
      search.setDraft('');
    } else {
      tabs.splice(index, 1);
      if (activeId === id) {
        activeId = tabs[Math.min(index, tabs.length - 1)].id;
        search.setDraft(activeTab()?.query || '');
      }
    }
    persist();
    render();
  }

  addButton.addEventListener('click', () => {
    saveDraft();
    const tab = newTab();
    tabs.push(tab);
    activeId = tab.id;
    search.setDraft('');
    persist();
    render();
    search.focus();
  });

  document.addEventListener('input', (event) => {
    if (!(event.target instanceof HTMLInputElement) || !event.target.classList.contains('sr-input')) return;
    saveDraft();
    persist();
    render();
  });

  search.setDraft(activeTab()?.query || '');
  render();
}
