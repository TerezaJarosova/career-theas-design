document.addEventListener('DOMContentLoaded', () => {

    /* Seznam nerozdělitelných slov */
  const shortWords = [
   'a','i','k','o','s','u','v','z','ať','co','do','je','ke','na','od','po','se','ve','za','ze','bez','nad','pod','pro','při','ten','díky','mezi','mimo','před','tato','tyto','během','kromě','okolo','podle','proti','včetně'
  ];

  /* Výběr elementů pro úpravu mezer */
  const selectors = 'p, span, h1, h2, h3, h4, h5, h6';
  const elements = document.querySelectorAll(selectors);

  /* Uloží obsah vybraných elementů */
  elements.forEach(el => {
    let html = el.innerHTML;

    /* Nahradí mezery pevnou mezerou */
    shortWords.forEach(word => {
      const regex = new RegExp(`\\b(${word})\\s+(?=\\S)`, 'gi');
      html = html.replace(regex, '$1&nbsp;');
    });

    /* Aktualizuje obsah vybraných elementů */
    el.innerHTML = html;
  });
});
