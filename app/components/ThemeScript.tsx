export default function ThemeScript() {
  const themeScript = `
    (function() {
      try {
        var theme = localStorage.getItem('light-mode');
        if (theme === 'true') {
          document.documentElement.classList.add('light');
        } else {
          document.documentElement.classList.remove('light');
        }
      } catch (e) {}
    })();
  `;

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: themeScript,
      }}
    />
  );
}
