// Language picker. Add to any page: <script src="./lang.js" defer></script>
// To add wording: 'English': ['Español', 'Polski', 'Deutsch']
(() => {
const T = {
'Lock in a curated bar crawl, track every stop, and summon a ride to the next stop.':['Elige una ruta de bares, sigue cada parada y pide un viaje a la siguiente.','Wybierz trasę po barach, śledź przystanki i zamów przejazd do następnego.'],
'Hit The Crawl':['Empezar la ruta','Ruszamy'],
'Drink responsibly • Never drink and drive • 21+':['Bebe con moderación • Nunca conduzcas si bebes • 21+','Pij odpowiedzialnie • Nigdy nie prowadź po alkoholu • 21+'],
'Last Call? Never. 🥃':['¿Última ronda? Jamás. 🥃','Ostatnia kolejka? Nigdy. 🥃'],
'Official Bar Crawls':['Rutas oficiales','Oficjalne trasy'],
'Pick an included town route below or unlock bonus bar crawl packs in the':['Elige una ruta incluida o desbloquea paquetes extra en la','Wybierz trasę poniżej lub odblokuj dodatkowe w'],
'Route Store':['Tienda de rutas','Sklep z trasami'],'Get Packs':['Ver paquetes','Pakiety'],
'All Crawls':['Todas las rutas','Wszystkie trasy'],'✂️ My Custom':['✂️ Mis rutas','✂️ Moje trasy'],
'Water Access Only':['Solo con acceso por agua','Tylko przy wodzie'],'🚆 Train Crawls':['🚆 En tren','🚆 Pociągiem'],'⭐ Bonus Packs':['⭐ Extras','⭐ Dodatki'],
'Your Crawl Badges & Stats':['Tus insignias y datos','Twoje odznaki i statystyki'],
'Open Route →':['Abrir ruta →','Otwórz trasę →'],'Unlocked!':['¡Conseguida!','Zdobyta!'],
'Crawls':['Rutas','Trasy'],'Map':['Mapa','Mapa'],'Munchies':['Comida','Jedzenie'],'Suggest':['Sugerir','Zaproponuj'],'Squad':['Grupo','Ekipa'],
'Water Access':['Acceso por agua','Dostęp z wody'],'Cards OK':['Acepta tarjeta','Karty OK'],'Drinks':['Bebidas','Drinki'],'🍺 Drinks':['🍺 Bebidas','🍺 Drinki'],
'Spin Next':['Al azar','Losuj'],'Split Tab':['Dividir cuenta','Podziel rachunek'],'Recap':['Resumen','Podsumowanie'],
'All Vibes':['Todo ambiente','Każdy klimat'],'Customize':['Personalizar','Dostosuj'],'Reset':['Reiniciar','Resetuj'],
'Next Hop Destination':['Próxima parada','Następny przystanek'],'Ride Next':['Pedir viaje','Zamów przejazd'],
'Crawl Stops & Ride Links':['Paradas y viajes','Przystanki i przejazdy'],'Tap stop to focus map':['Toca para ver en el mapa','Dotknij, by zobaczyć na mapie'],
'Fit Route':['Ver ruta','Cała trasa'],'Check In':['Registrarme','Zamelduj się'],'Visited ✓':['Visitado ✓','Odwiedzone ✓'],'Rate':['Valorar','Oceń'],
'Open':['Abierto','Otwarte'],'Closed':['Cerrado','Zamknięte'],'Check hours':['Ver horario','Sprawdź godziny'],
'Cards & Cash':['Tarjeta y efectivo','Karta i gotówka'],'Cash Only':['Solo efectivo','Tylko gotówka'],
'Got It, I\'ll Drink Water!':['¡Vale, beberé agua!','Jasne, napiję się wody!'],'Hydration Check!':['¡Hora de hidratarse!','Czas na wodę!'],
'Badge Unlocked!':['¡Nueva insignia!','Nowa odznaka!'],'Get Home Safe':['Vuelve a casa seguro','Wróć bezpiecznie'],
'Uber Home':['Uber a casa','Uber do domu'],'Text Check-In':['Avisar por SMS','Wyślij SMS'],
'Split the Tab':['Dividir la cuenta','Podziel rachunek'],'Total Bill ($)':['Total ($)','Rachunek ($)'],'Tip (%)':['Propina (%)','Napiwek (%)'],'People':['Personas','Osoby'],'Each Person Pays':['Cada uno paga','Na osobę'],
'Suggest a Bar':['Sugerir un bar','Zaproponuj bar'],'Submit Suggestion':['Enviar sugerencia','Wyślij propozycję'],
'App Feedback':['Opiniones','Opinie o aplikacji'],'Send Feedback':['Enviar','Wyślij'],'Submit Rating':['Enviar valoración','Wyślij ocenę'],
'Create New Squad Code':['Crear código de grupo','Utwórz kod ekipy'],'Join':['Unirse','Dołącz'],'Leave Squad':['Salir del grupo','Opuść ekipę'],
'Sign In':['Iniciar sesión','Zaloguj'],'Create Account':['Crear cuenta','Załóż konto'],'Sign Out':['Cerrar sesión','Wyloguj'],
'Bar Name':['Nombre del bar','Nazwa baru'],'Your Nickname (e.g., FrogHopper)':['Tu apodo','Twój pseudonim'],'Craving something specific?':['¿Se te antoja algo?','Masz na coś ochotę?']
};
const DE = 'Eine Kneipentour wählen, jeden Stopp verfolgen und eine Fahrt zum nächsten rufen.|Los geht’s|Trink verantwortungsvoll • Nie betrunken fahren • 21+|Letzte Runde? Niemals. 🥃|Offizielle Kneipentouren|Wähle unten eine Tour oder schalte Bonuspakete frei im|Routen-Shop|Pakete|Alle Touren|✂️ Meine Touren|Nur mit Wasserzugang|🚆 Zugtouren|⭐ Bonuspakete|Deine Abzeichen und Statistik|Tour öffnen →|Freigeschaltet!|Touren|Karte|Essen|Vorschlagen|Gruppe|Wasserzugang|Karte möglich|Getränke|🍺 Getränke|Zufallsstopp|Rechnung teilen|Rückblick|Alle Stile|Anpassen|Zurücksetzen|Nächster Stopp|Fahrt rufen|Stopps und Fahrten|Antippen für Kartenansicht|Ganze Route|Einchecken|Besucht ✓|Bewerten|Geöffnet|Geschlossen|Zeiten prüfen|Karte und Bargeld|Nur Bargeld|Alles klar, ich trinke Wasser!|Trinkpause!|Neues Abzeichen!|Sicher nach Hause|Uber nach Hause|Per SMS melden|Rechnung teilen|Rechnung ($)|Trinkgeld (%)|Personen|Pro Person|Bar vorschlagen|Vorschlag senden|App-Feedback|Feedback senden|Bewertung senden|Neuen Gruppencode erstellen|Beitreten|Gruppe verlassen|Anmelden|Konto erstellen|Abmelden|Name der Bar|Dein Spitzname|Lust auf etwas Bestimmtes?'.split('|');
Object.values(T).forEach((v, n) => v.push(DE[n]));
const MORE = 'Check in at 1 bar|Regístrate en 1 bar|Zamelduj się w 1 barze|In 1 Bar einchecken\nHit 5 bars|Visita 5 bares|Odwiedź 5 barów|5 Bars besuchen\nHit 10+ bars|Visita 10 bares o más|Odwiedź 10+ barów|Mindestens 10 Bars besuchen\nHit 25+ bars|Visita 25 bares o más|Odwiedź 25+ barów|Mindestens 25 Bars besuchen\nFinish 1 full crawl|Completa 1 ruta|Ukończ 1 trasę|1 ganze Tour schaffen\n2 water-access bars|2 bares junto al agua|2 bary przy wodzie|2 Bars am Wasser\n5 water-access bars|5 bares junto al agua|5 barów przy wodzie|5 Bars am Wasser\n3 Cash Only dives|3 bares de solo efectivo|3 bary tylko za gotówkę|3 Bars nur mit Bargeld\nCheck in across 2 areas|Regístrate en 2 zonas|Zamelduj się w 2 rejonach|In 2 Gebieten einchecken\nFinish Wauconda Crawl|Completa la ruta de Wauconda|Ukończ trasę Wauconda|Wauconda-Tour schaffen\n1 Metra crawl stop|1 parada en tren Metra|1 przystanek Metra|1 Metra-Stopp\n3+ Metra stops|3 paradas Metra o más|3+ przystanki Metra|Mindestens 3 Metra-Stopps\nFinish a Metra crawl|Completa una ruta Metra|Ukończ trasę Metra|Eine Metra-Tour schaffen\nLeave 3 ratings|Deja 3 valoraciones|Dodaj 3 oceny|3 Bewertungen abgeben\nRate 3 Divey bars|Valora 3 bares cutres|Oceń 3 speluny|3 Spelunken bewerten\nRate 2 Bougie bars|Valora 2 bares elegantes|Oceń 2 eleganckie bary|2 schicke Bars bewerten\nSuggest a bar|Sugiere un bar|Zaproponuj bar|Eine Bar vorschlagen\nCreate a Squad Code|Crea un código de grupo|Utwórz kod ekipy|Gruppencode erstellen\nSave a Custom Crawl|Guarda una ruta propia|Zapisz własną trasę|Eigene Tour speichern\nUse Munchies finder|Usa el buscador de comida|Użyj wyszukiwarki jedzenia|Essenssuche nutzen\nDesignated Driver Mode Active — Thanks for getting everyone home safe!|Modo conductor designado activo. ¡Gracias por llevar a todos a salvo!|Tryb kierowcy włączony. Dzięki za bezpieczny powrót!|Fahrermodus aktiv. Danke, dass du alle sicher heimbringst!\n🚗 Designated Driver Mode Active — Thanks for getting everyone home safe!|🚗 Modo conductor designado activo. ¡Gracias por llevar a todos a salvo!|🚗 Tryb kierowcy włączony. Dzięki za bezpieczny powrót!|🚗 Fahrermodus aktiv. Danke, dass du alle sicher heimbringst!\nDD Mode ON — Thanks for driving safe! 🚗|Modo conductor activado 🚗|Tryb kierowcy włączony 🚗|Fahrermodus an 🚗\nDD Mode OFF|Modo conductor desactivado|Tryb kierowcy wyłączony|Fahrermodus aus\nEnter your home address first|Escribe primero tu dirección|Najpierw wpisz adres domowy|Gib zuerst deine Adresse ein\nCould not get GPS — check location permissions|Sin GPS: revisa los permisos de ubicación|Brak GPS: sprawdź uprawnienia lokalizacji|Kein GPS: Standortfreigabe prüfen\nFound you, but squad sharing is not connected yet|Te encontramos, pero aún no se comparte con el grupo|Mamy Cię, ale udostępnianie ekipie jeszcze nie działa|Standort gefunden, aber Teilen ist noch nicht verbunden\nCheck-ins and drink count reset|Registros y bebidas reiniciados|Meldunki i drinki wyzerowane|Check-ins und Getränke zurückgesetzt\nKeep at least 2 bars!|¡Deja al menos 2 bares!|Zostaw co najmniej 2 bary!|Mindestens 2 Bars behalten!\nSelect a bathroom rating|Valora el baño|Oceń toaletę|Bitte die Toilette bewerten\nRating saved! ⭐|¡Valoración guardada! ⭐|Ocena zapisana! ⭐|Bewertung gespeichert! ⭐\nSaved Home Address|Dirección de casa|Adres domowy|Heimadresse\nEmergency Contact Phone|Teléfono de emergencia|Telefon alarmowy|Notfallkontakt (Telefon)\nRestore Purchases|Restaurar compras|Przywróć zakupy|Käufe wiederherstellen\nCopy Code|Copiar código|Kopiuj kod|Code kopieren\nShare Invite|Invitar|Zaproś|Einladen\nPing Location|Enviar ubicación|Wyślij lokalizację|Standort senden';
MORE.split('\n').forEach(l => { const [en, ...v] = l.split('|'); T[en] = v; });
const P = [
 [/^(\d+) Stops$/i, ['$1 paradas','Przystanki: $1', '$1 Stopps']],
 [/^Stop #(\d+)$/, ['Parada n.º $1','Przystanek nr $1', 'Stopp $1']],
 [/^(\d+) of (\d+)$/, ['$1 de $2','$1 z $2', '$1 von $2']],
 [/^You've checked in at (\d+) stops!.*$/, ['¡Llevas $1 paradas! Bebe un vaso de agua antes de la siguiente copa.','Masz $1 przystanki za sobą! Wypij szklankę wody przed kolejnym drinkiem.','$1 Stopps geschafft! Trink ein Glas Wasser vor dem nächsten Drink.']]
];
let lang = 'en';
try { lang = localStorage.getItem('barHopprLang') || 'en'; } catch (e) {}
const i = ['es','pl','de'].indexOf(lang);

const tr = s => {
  const k = s.trim();
  if (!k) return s;
  if (T[k]) return s.replace(k, () => T[k][i]);
  const p = P.find(([re]) => re.test(k));
  return p ? k.replace(p[0], p[1][i]) : s;
};
const walk = node => {
  if (node.nodeType === 3) {
    const v = tr(node.nodeValue);
    if (v !== node.nodeValue) node.nodeValue = v;
  } else if (node.nodeType === 1 && !['SCRIPT','STYLE','TEXTAREA'].includes(node.tagName)) {
    node.childNodes.forEach(walk);
  }
};

if (i >= 0) {
  document.documentElement.lang = lang;
  walk(document.body);
  document.querySelectorAll('[placeholder]').forEach(el => el.placeholder = tr(el.placeholder));
  new MutationObserver(list => list.forEach(m =>
    m.type === 'characterData' ? walk(m.target) : m.addedNodes.forEach(walk)
  )).observe(document.body, { subtree: true, childList: true, characterData: true });
}

const pick = document.createElement('select');
pick.setAttribute('aria-label', 'Language');
pick.innerHTML = '<option value="en">English</option><option value="es">Español</option><option value="pl">Polski</option><option value="de">Deutsch</option>';
pick.value = lang;
const splash = document.getElementById('splashScreen');
pick.style.cssText = `position:${splash ? 'absolute' : 'fixed'};top:calc(8px + env(safe-area-inset-top,0px));right:8px;z-index:60;background:#131b2e;color:#fff;border:1px solid #475569;border-radius:10px;padding:6px 8px;font-size:13px`;
pick.onchange = () => {
  try { localStorage.setItem('barHopprLang', pick.value); } catch (e) {}
  location.reload();
};
(splash || document.body).appendChild(pick);
})();
