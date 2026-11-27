# overburt.github.io

Solo reindirizzamenti: il gioco **Biglietto d'auguri - GAME** prima era pubblicato su
`https://overburt.github.io/xmas-26/` e ora è su **https://overmob.github.io/xmas-26/**
(repository [overmob/xmas-26](https://github.com/overmob/xmas-26)).

- `xmas-26/index.html` porta al nuovo indirizzo conservando i parametri (`?level=…`, `?debug`).
- `xmas-26/sw.js` sostituisce il vecchio service worker di chi aveva installato il gioco: svuota la cache, si disinstalla e porta le schede al nuovo indirizzo.
- `404.html` porta al gioco qualsiasi altro vecchio indirizzo sotto `/xmas-26/`.
