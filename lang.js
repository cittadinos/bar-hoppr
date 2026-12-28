// Bar Hoppr — Shared Language Helper (synced with bar_hopper.html)
(function () {
  window.BAR_HOPPR_LANGS = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'pl', name: 'Polski', flag: '🇵🇱' },
    { code: 'pt', name: 'Português', flag: '🇧🇷' }
  ];

  window.BAR_HOPPR_LANG_DICT = {
    es: {
      'Hit The Crawl': 'Empezar la Ruta', 'Last Call? Never. 🥃': '¿Última Ronda? Nunca. 🥃',
      'Official Bar Crawls': 'Rutas Oficiales de Bares', '9 Official Routes Included': '9 Rutas Oficiales Incluidas',
      'Get Packs': 'Ver Packs', 'All Crawls': 'Todas', 'Water Access Only': 'Solo con Agua',
      'Water Access': 'Con Agua', 'Cards OK': 'Tarjetas OK', 'Crawls': 'Rutas', 'Map': 'Mapa',
      'Munchies': 'Comida', 'Suggest': 'Sugerir', 'Squad': 'Grupo', 'Account': 'Cuenta',
      'Your Crawl Badges & Stats': 'Tus Insignias y Estadísticas', 'Your Earned Badges': 'Tus Insignias Ganadas',
      'Customize': 'Editar', 'Reset': 'Reiniciar', 'Spin Next': 'Girar', 'Split Tab': 'Dividir',
      'Recap': 'Resumen', 'All Vibes': 'Todos', 'Fit Route': 'Centrar', 'Route Store': 'Tienda de Rutas',
      'Restore Purchases': 'Restaurar Compras', 'Submit Rating': 'Enviar Calificación',
      'Suggest a Bar': 'Sugerir un Bar', 'Submit Suggestion': 'Enviar Sugerencia',
      'App Feedback': 'Comentarios', 'Send Feedback': 'Enviar Comentarios',
      'Live Crawl Squad': 'Grupo en Vivo', 'Create New Squad Code': 'Crear Código de Grupo',
      'Join': 'Unirse', 'Copy Code': 'Copiar', 'Share Invite': 'Compartir',
      'Ping Location': 'Enviar GPS', 'Leave Squad': 'Salir del Grupo',
      'Get Home Safe': 'Volver a Casa Seguro', 'Uber Home': 'Uber a Casa',
      'Text Check-In': 'Enviar SMS', 'Nearby Munchies': 'Comida Cercana',
      'Choose Navigation App': 'Elegir App de Mapas', 'Open Directions Now': 'Abrir Indicaciones',
      'Split the Tab': 'Dividir la Cuenta', 'Crawl Recap Card': 'Tarjeta de Resumen',
      'Copy Recap Text': 'Copiar Resumen', 'Hydration Check!': '¡Hora de Hidratarse!',
      'Choose Language': 'Elegir Idioma', 'Check In': 'Registrar', 'Visited ✓': 'Visitado ✓',
      'Rate': 'Calificar', 'Open Route →': 'Abrir Ruta →', 'Badge Unlocked!': '¡Insignia Desbloqueada!',
      'Next Hop Destination': 'Siguiente Parada', 'Ride Next': 'Ir Siguiente'
    },
    fr: {
      'Hit The Crawl': 'Lancer la Tournée', 'Last Call? Never. 🥃': 'Dernier Verre ? Jamais. 🥃',
      'Official Bar Crawls': 'Tournées Officielles', '9 Official Routes Included': '9 Parcours Officiels Inclus',
      'Get Packs': 'Packs', 'All Crawls': 'Toutes', 'Water Access Only': 'Accès Eau Uniquement',
      'Water Access': 'Accès Eau', 'Cards OK': 'Cartes OK', 'Crawls': 'Tournées', 'Map': 'Carte',
      'Munchies': 'Restos', 'Suggest': 'Suggérer', 'Squad': 'Équipe', 'Account': 'Compte',
      'Your Crawl Badges & Stats': 'Vos Badges et Stats', 'Your Earned Badges': 'Vos Badges Gagnés',
      'Customize': 'Modifier', 'Reset': 'Réinit.', 'Spin Next': 'Roue', 'Split Tab': 'Partager',
      'Recap': 'Bilan', 'All Vibes': 'Toutes', 'Fit Route': 'Centrer', 'Route Store': 'Boutique',
      'Restore Purchases': 'Restaurer Achats', 'Submit Rating': 'Envoyer Avis',
      'Suggest a Bar': 'Suggérer un Bar', 'Submit Suggestion': 'Envoyer Suggestion',
      'App Feedback': 'Avis App', 'Send Feedback': 'Envoyer Avis',
      'Live Crawl Squad': 'Équipe en Direct', 'Create New Squad Code': 'Créer un Code Équipe',
      'Join': 'Rejoindre', 'Copy Code': 'Copier', 'Share Invite': 'Partager',
      'Ping Location': 'Envoyer GPS', 'Leave Squad': 'Quitter',
      'Get Home Safe': 'Rentrer en Sécurité', 'Uber Home': 'Uber Maison',
      'Text Check-In': 'Envoyer SMS', 'Nearby Munchies': 'Manger à Proximité',
      'Choose Navigation App': 'Choisir App GPS', 'Open Directions Now': 'Ouvrir Itinéraire',
      'Split the Tab': 'Partager l’Addition', 'Crawl Recap Card': 'Carte Bilan',
      'Copy Recap Text': 'Copier Bilan', 'Hydration Check!': 'Pause Eau !',
      'Choose Language': 'Choisir la Langue', 'Check In': 'Valider', 'Visited ✓': 'Visité ✓',
      'Rate': 'Noter', 'Open Route →': 'Ouvrir →', 'Badge Unlocked!': 'Badge Débloqué !',
      'Next Hop Destination': 'Prochain Bar', 'Ride Next': 'Y Aller'
    },
    de: {
      'Hit The Crawl': 'Tour Starten', 'Last Call? Never. 🥃': 'Letzte Runde? Nie. 🥃',
      'Official Bar Crawls': 'Offizielle Bar-Touren', '9 Official Routes Included': '9 Offizielle Routen Enthalten',
      'Get Packs': 'Pakete', 'All Crawls': 'Alle', 'Water Access Only': 'Nur mit Wasserzugang',
      'Water Access': 'Wasserzugang', 'Cards OK': 'Karte OK', 'Crawls': 'Touren', 'Map': 'Karte',
      'Munchies': 'Essen', 'Suggest': 'Vorschlag', 'Squad': 'Gruppe', 'Account': 'Konto',
      'Your Crawl Badges & Stats': 'Deine Abzeichen & Stats', 'Your Earned Badges': 'Verdiente Abzeichen',
      'Customize': 'Anpassen', 'Reset': 'Reset', 'Spin Next': 'Drehen', 'Split Tab': 'Teilen',
      'Recap': 'Fazit', 'All Vibes': 'Alle', 'Fit Route': 'Zentrieren', 'Route Store': 'Routen-Shop',
      'Restore Purchases': 'Käufe Wiederherstellen', 'Submit Rating': 'Bewertung Senden',
      'Suggest a Bar': 'Bar Vorschlagen', 'Submit Suggestion': 'Vorschlag Senden',
      'App Feedback': 'App-Feedback', 'Send Feedback': 'Feedback Senden',
      'Live Crawl Squad': 'Live-Gruppe', 'Create New Squad Code': 'Gruppencode Erstellen',
      'Join': 'Beitreten', 'Copy Code': 'Kopieren', 'Share Invite': 'Teilen',
      'Ping Location': 'GPS Senden', 'Leave Squad': 'Verlassen',
      'Get Home Safe': 'Sicher Heimkommen', 'Uber Home': 'Uber Heim',
      'Text Check-In': 'SMS Senden', 'Nearby Munchies': 'Essen in der Nähe',
      'Choose Navigation App': 'Navi-App Wählen', 'Open Directions Now': 'Route Öffnen',
      'Split the Tab': 'Rechnung Teilen', 'Crawl Recap Card': 'Tour-Zusammenfassung',
      'Copy Recap Text': 'Text Kopieren', 'Hydration Check!': 'Wasser Trinken!',
      'Choose Language': 'Sprache Wählen', 'Check In': 'Einchecken', 'Visited ✓': 'Besucht ✓',
      'Rate': 'Bewerten', 'Open Route →': 'Öffnen →', 'Badge Unlocked!': 'Abzeichen Freigeschaltet!',
      'Next Hop Destination': 'Nächster Stopp', 'Ride Next': 'Weiterfahren'
    },
    it: {
      'Hit The Crawl': 'Inizia il Giro', 'Official Bar Crawls': 'Giri Ufficiali dei Bar',
      'Get Packs': 'Pacchetti', 'All Crawls': 'Tutti', 'Water Access Only': 'Solo Vista Acqua',
      'Crawls': 'Giri', 'Map': 'Mappa', 'Munchies': 'Cibo', 'Suggest': 'Suggerisci',
      'Squad': 'Gruppo', 'Account': 'Account', 'Customize': 'Modifica', 'Reset': 'Azzera',
      'Route Store': 'Negozio Percorsi', 'Choose Language': 'Scegli Lingua',
      'Check In': 'Registrati', 'Visited ✓': 'Visitato ✓', 'Rate': 'Vota',
      'Open Route →': 'Apri Giro →', 'Live Crawl Squad': 'Gruppo Live',
      'Nearby Munchies': 'Cibo Vicino', 'Split the Tab': 'Dividi il Conto',
      'Crawl Recap Card': 'Riepilogo Giro', 'App Feedback': 'Feedback App'
    },
    pl: {
      'Hit The Crawl': 'Ruszaj w Trasę', 'Official Bar Crawls': 'Oficjalne Trasy Barów',
      'Get Packs': 'Pakiety', 'All Crawls': 'Wszystkie', 'Water Access Only': 'Tylko nad Wodą',
      'Crawls': 'Trasy', 'Map': 'Mapa', 'Munchies': 'Jedzenie', 'Suggest': 'Zaproponuj',
      'Squad': 'Ekipa', 'Account': 'Konto', 'Customize': 'Edytuj', 'Reset': 'Reset',
      'Route Store': 'Sklep z Trasami', 'Choose Language': 'Wybierz Język',
      'Check In': 'Zamelduj', 'Visited ✓': 'Odwiedzone ✓', 'Rate': 'Oceń',
      'Open Route →': 'Otwórz →', 'Live Crawl Squad': 'Ekipa na Żywo',
      'Nearby Munchies': 'Jedzenie w Pobliżu', 'Split the Tab': 'Podziel Rachunek',
      'Crawl Recap Card': 'Podsumowanie', 'App Feedback': 'Opinia o Aplikacji'
    },
    pt: {
      'Hit The Crawl': 'Começar o Giro', 'Official Bar Crawls': 'Roteiros Oficiais',
      'Get Packs': 'Pacotes', 'All Crawls': 'Todos', 'Water Access Only': 'Só com Água',
      'Crawls': 'Roteiros', 'Map': 'Mapa', 'Munchies': 'Comida', 'Suggest': 'Sugerir',
      'Squad': 'Grupo', 'Account': 'Conta', 'Customize': 'Editar', 'Reset': 'Resetar',
      'Route Store': 'Loja de Roteiros', 'Choose Language': 'Escolher Idioma',
      'Check In': 'Check-in', 'Visited ✓': 'Visitado ✓', 'Rate': 'Avaliar',
      'Open Route →': 'Abrir →', 'Live Crawl Squad': 'Grupo ao Vivo',
      'Nearby Munchies': 'Comida Perto', 'Split the Tab': 'Dividir a Conta',
      'Crawl Recap Card': 'Resumo', 'App Feedback': 'Feedback'
    }
  };

  // Auto-apply saved language on load if needed
  const saved = localStorage.getItem('barHopprLang');
  if (saved) {
    document.documentElement.lang = saved;
  }
})();