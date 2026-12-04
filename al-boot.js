/* Avatar Legends - avvio (avatar-gdr.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Si carica per primo dal riquadro "in cima": prepara i dati salvati, il tema e l'ingresso riservato. */
(function () {
  /* I dati salvati nel browser prendono il prefisso "avl:", cosi' non si mescolano con quelli
     di altri forum sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^(wg|al)[-_]/, S = Storage.prototype;
    ['getItem', 'setItem', 'removeItem'].forEach(function (m) {
      var o = S[m];
      S[m] = function (k) {
        var a = [].slice.call(arguments);
        if (typeof k === 'string' && P.test(k)) a[0] = 'avl:' + k;
        return o.apply(this, a);
      };
    });
  } catch (e) {}
  /* segnale per la base di emergenza in "Colori e stili": la grafica completa e' arrivata */
  document.documentElement.classList.add('av-skin');
  /* tema: giorno o notte */
  try { if (localStorage.getItem('wg-theme') === 'light') document.documentElement.classList.add('wg-light'); } catch (e) {}
  /* ingresso riservato: chi non ha un account vede solo questa schermata */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  document.documentElement.classList.add('al-locked');
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<div class="al-box"><div class="al-mark"><svg viewBox="0 0 40 40" width="46" height="46" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="10.5"/><path d="M20 1.5v7M20 31.5v7M1.5 20h7M31.5 20h7"/><circle cx="20" cy="20" r="3.2" fill="currentColor" stroke="none"/></svg></div><h1>Avatar Legends</h1>' +
    '<div class="al-sub">GDR play by forum a Republic City</div>' +
    '<p>Il forum &egrave; riservato agli utenti registrati. Accedi con il tuo account ForumFree oppure registrati per entrare in citt&agrave;.</p>' +
    '<div class="al-actions"><a class="al-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="al-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1090762">Registrati</a></div></div>';
  b.appendChild(g);
})();
