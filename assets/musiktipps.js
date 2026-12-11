/* ============================================================
   WOJcon MUSIKTIPPS – die Rotation (ca. 5 Songs)

   Bei jedem Seitenaufruf zeigt die Website zufällig einen Song
   aus dieser Liste. Mit den Pfeilen kann man weiterblättern.

   PFLEGEN: Nur diese eine Datei ändern und hochladen
   (IONOS-Dateimanager oder direkt auf GitHub bearbeiten).
   Die restliche Website bleibt unberührt.

   Ein Song = ein Block in geschweiften Klammern, durch Komma
   getrennt. Alles in "Anführungszeichen". Vorlage:

   {
     woche: "",          // optional, z. B. "KW 49 · Dezember 2026" – leer lassen = kein Etikett
     artist: "…",
     title: "„…“",
     meta: "LP/Single … · Label · Genre",
     note: "kurzer Kommentar …",
     links: [ { t: "YouTube", u: "https://www.youtube.com/…" },   // YouTube zuerst: geht ohne Konto
              { t: "Spotify", u: "https://open.spotify.com/…" } ],
     playlist: ""        // optional: öffentliche Spotify-Playlist -> Button
   },
   ============================================================ */
var MUSIKTIPPS = [
  {
    woche: "",
    artist: "Brooke Combe",
    title: "„How Can I Tell You? (To Love Me More)“",
    meta: "Single (2025) · Soul aus Dalkeith bei Edinburgh",
    note: "Klingt nach klassischem Soul, ist aber keine gewöhnliche Liebesballade: Es geht um das, was zwischen Vater und Tochter nie ausgesprochen wurde. Warme Stimme, schwerer Inhalt.",
    links: [ { t: "YouTube", u: "https://www.youtube.com/watch?v=3KBgFfgfOII" },
             { t: "Spotify", u: "https://open.spotify.com/track/1wYmASn0HbMV8ANEGVwNxc" } ],
    playlist: ""
  },
  {
    woche: "",
    artist: "USERS",
    title: "„Pigs on Horses“",
    meta: "LP „Welcome To Civilisation“ (2026, Spektakle) · Punk aus Kopenhagen",
    note: "Ein Debüt, das der Arbeiterklasse gewidmet ist – roh, direkt, irgendwo zwischen Punk und Post-Punk. „Pigs on Horses“ ist tanzbar und wütend zugleich.",
    links: [ { t: "YouTube", u: "https://www.youtube.com/results?search_query=USERS+Pigs+on+Horses" },
             { t: "Spotify", u: "https://open.spotify.com/search/USERS%20Pigs%20on%20Horses" } ],
    playlist: ""
  },
  {
    woche: "",
    artist: "My First Time",
    title: "„Every Version Of You“",
    meta: "Single (2026) · Indie-Elektro-Punk aus Bristol",
    note: "Über eine glücklichere Version von dir, die irgendwo anders existiert. Satirisch, pulsierend, Video auf einer stillgelegten Militärbasis. The Streets und Blur lassen grüßen.",
    links: [ { t: "YouTube", u: "https://www.youtube.com/watch?v=20WQMkLa4Ic" },
             { t: "Spotify", u: "https://open.spotify.com/search/My%20First%20Time%20Every%20Version%20Of%20You" } ],
    playlist: ""
  },
  {
    woche: "",
    artist: "Leto.",
    title: "„Zucken“",
    meta: "Single (2026) · Emopunk aus Hamburg · Album „Ich versuche mir selbst ein Zuhause zu sein“ kommt am 22.01.2027 (Rookie Records)",
    note: "Deutschsprachiger Post-Hardcore mit Gefühl. Auf dem sonst düsteren Album ist „Zucken“ ein ungewohnt eingängiger Pop-Smasher.",
    links: [ { t: "YouTube", u: "https://www.youtube.com/results?search_query=Leto.+Zucken" },
             { t: "Spotify", u: "https://open.spotify.com/search/Leto%20Zucken" },
             { t: "Bandcamp – direkt bei der Band kaufen", u: "https://letohamburg.bandcamp.com" } ],
    playlist: ""
  },
  {
    woche: "",
    artist: "Ciara Lea",
    title: "„FEEL IT“",
    meta: "Single (2023) · Lo-Fi-Pop",
    note: "Beiläufig und charmant, halb gesprochen, halb gesummt: über Alltag, Ängste und das Bauchgefühl, auf das man öfter hören sollte.",
    links: [ { t: "YouTube", u: "https://www.youtube.com/watch?v=X-p1yaVX_CI" },
             { t: "Spotify", u: "https://open.spotify.com/track/2pgT2k8GEnq6ITpy3lVJmi" } ],
    playlist: ""
  }
];
