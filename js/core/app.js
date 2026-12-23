const PP = window.PP || {};
PP.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    PP.router.init();
  },
  applyTheme() {
    let t = PP.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = PP.storage.getSettings(); s.theme = theme; PP.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    PP.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo data for PodcastPad' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    PP.storage.saveLogs([
      { id: 'l1', title: 'Sample log entry', date: new Date().toISOString().slice(0,10), notes: 'Loaded from sample' }
    ]);
    PP.utils.toast('Sample data loaded', 'success');
    PP.router.navigate('dashboard');
  }
};
window.PP = PP;
