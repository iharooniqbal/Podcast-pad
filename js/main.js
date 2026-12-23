document.addEventListener('DOMContentLoaded', () => {
  PP.router.register('dashboard', el => PP.modules.dashboard.render(el));
  PP.router.register('items', el => PP.modules.items.render(el));
  PP.router.register('logs', el => PP.modules.logs.render(el));
  PP.router.register('settings', el => PP.modules.settings.render(el));
  PP.app.init();
});
