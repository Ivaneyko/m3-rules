// Puts the theme chosen in the theme builder on every page; loaded in <head>, so nothing flashes.
(() => {
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem('m3-theme'));
    } catch {
      return null;
    }
  };
  const style = document.head.appendChild(document.createElement('style'));
  const font = document.head.appendChild(document.createElement('link'));
  font.rel = 'stylesheet';
  window.applyTheme = () => {
    const theme = read();
    style.textContent = theme?.css ?? '';
    if (theme?.font && theme.font !== 'Roboto Flex') font.href = `https://fonts.googleapis.com/css2?family=${theme.font.replaceAll(' ', '+')}:wght@400;500;700&display=swap`;
    else font.removeAttribute('href');
  };
  window.applyTheme();
  addEventListener('storage', (event) => event.key === 'm3-theme' && window.applyTheme());
})();
