export const links = {
  github: 'https://github.com/TheArchitect998',
  linkedin: 'https://www.linkedin.com/in/pius-jj-savary',
  email: 'mailto:kontakt@savary.one',
  storePdf: 'https://apps.microsoft.com/detail/9p628vwsxmjt?ocid=webpdpshare',
  websiteNodeSentinel: 'https://nodesentinel.de',
  repoNodeSentinel: 'https://github.com/TheArchitect998/NodeSentinel',
  dockerHub: 'https://hub.docker.com/u/thearchitect998',
};

export const projekte = [
  {
    name: 'NodeSentinel',
    status: 'Aktiv',
    statusClass: 'done',
    logo: '/images/nodesentinel-mark-light.svg',
    logoAlt: '',
    beschreibung:
      'NodeSentinel ist ein selbst gehostetes Monitoring-Dashboard für Linux-Hosts und Homelabs. Es überwacht Systemmetriken, Docker-Container, ausgewählte Host-Prozesse, Sicherheitsereignisse und die Erreichbarkeit von Diensten. Verläufe, Benachrichtigungen und Backups helfen beim Betrieb; optional ermöglicht OIDC die Anmeldung mit rollenbasierten Serverzuweisungen. Dashboard und Agent basieren auf Go, die Daten bleiben lokal.',
    // Neueste Releases zuerst pflegen; auf der Website werden höchstens drei gezeigt.
    releases: [
      {
        version: 'v2.4.7',
        titel: 'Lokale Konten, OIDC und Fail2Ban',
        punkte: [
          'Lokale Konten mit Benutzername, Passwort, Rollen und Serverzuweisungen ergänzt; Neueinsteiger müssen ihr Erstpasswort ändern.',
          'Der Hauptadministrator kann eine verifizierte OIDC-E-Mail-Adresse hinterlegen und sich über OIDC anmelden.',
          'Fail2Ban-Meldungen enthalten Host, Jail und IP-Adresse; optional lassen sich Logdateien auswerten.',
          'Das Dashboard ist als installierbare Web-App verfügbar. Tests decken Konten, Passwortwechsel, OIDC, Fail2Ban und Release-Informationen ab.',
        ],
        hinweis: '',
      },
      {
        version: 'v2.4.6',
        titel: 'Sicherheitsupdate für OIDC',
        punkte: [
          'Die indirekte OIDC-Abhängigkeit go-jose wurde aktualisiert und behebt vier gemeldete Sicherheitslücken.',
          'RSA-Schlüssel über 4096 Bit werden beim Einlesen von JWKs standardmäßig nicht mehr akzeptiert.',
          'Die Sicherheitskorrektur wird nach dem Update des Dashboards wirksam.',
        ],
        hinweis: '',
      },
      {
        version: 'v2.4.5',
        titel: 'Nutzerverwaltung und Verlauf',
        punkte: [
          'Optionale OIDC-Anmeldung mit Administratorrollen und gezielten Serverzuweisungen; die lokale Passwortanmeldung bleibt als Administratorzugang erhalten.',
          'Verlaufskacheln lassen sich pro Nutzer ein- und ausblenden. Die Messwerttabelle entfällt; Diagrammdruck und CSV-Export bleiben verfügbar.',
          'Die separate Erreichbarkeitsmeldung wurde übersichtlicher gestaltet.',
          'Pull-Request-CI prüft Go, Browser und Multi-Architektur-Builds für Dashboard und Agent.',
        ],
        hinweis: '',
      },
      {
        version: 'v2.4.4',
        titel: 'Monitoring und Wiederherstellung',
        punkte: [
          'Individuelle Temperaturalarme und Erholungsschwellen für einzelne Sensoren ergänzt.',
          'Ausgewählte Host-Prozesse werden einschließlich CPU, Speicher, Status und Verlauf überwacht.',
          'Automatische Backups und validierte Wiederherstellung sowie tägliche Erreichbarkeitsberichte ergänzt.',
          'Prüfungen lassen sich pausieren; Verlaufsansichten, CSV-Export und Browser-Tests wurden erweitert.',
        ],
        hinweis: '',
      },
    ],
    bild: '/images/dashboard.png',
    bildAlt: 'Screenshot von NodeSentinel mit Systemmetriken und Containerstatus',
    bildHinweis: 'Screenshot des Dashboards mit fiktiven Beispieldaten.',
    stack: ['Go', 'SQLite', 'Docker', 'HTML', 'JavaScript', 'Self-Hosting'],
    href: 'https://nodesentinel.de',
    linkLabel: 'NodeSentinel-Dokumentation',
    secondaryHref: 'https://github.com/TheArchitect998/NodeSentinel',
    secondaryLinkLabel: 'GitHub-Repository',
    tertiaryHref: 'https://hub.docker.com/u/thearchitect998',
    tertiaryLinkLabel: 'Docker Hub',
  },
  {
    name: 'PDF-Migrator',
    status: 'Im Microsoft Store',
    statusClass: 'done',
    beschreibung:
      'Der PDF-Migrator führt getrennt gescannte Vorder- und Rückseiten zu einem PDF zusammen. Dazu wählst du eine Datei mit den ungeraden und eine mit den geraden Seiten; für die geraden Seiten lässt sich die Reihenfolge umkehren. Eine Vorschau zeigt die resultierende Seitenfolge. Die Verarbeitung erfolgt lokal auf deinem Windows-Gerät, ohne Dateien hochzuladen.',
    bild: '/images/pdf-migrator.png',
    bildAlt: 'Screenshot des PDF-Migrators',
    bildHinweis: null,
    stack: ['Windows App', 'Python'],
    href: 'https://apps.microsoft.com/detail/9p628vwsxmjt?ocid=webpdpshare',
    linkLabel: 'Microsoft Store',
    badge: 'https://get.microsoft.com/images/de%20light.svg',
  },
  {
    name: 'Pflegedokumentationssystem',
    status: 'In Entwicklung',
    statusClass: 'wip',
    beschreibung:
      'Eine in Entwicklung befindliche webbasierte Pflegedokumentation für den Pflegealltag. Die selbst gehostete Anwendung unterstützt unter anderem die Erfassung von Pflegeeinträgen, Vitalwerten und Medikamentenbeständen und verbindet meine Erfahrung im Gesundheitswesen mit Softwareentwicklung.',
    bild: '/images/pflegedoku.png',
    bildAlt: 'Screenshot der Pflegedokumentation mit Vitalwerten einer Demo-Person',
    bildHinweis: 'Screenshot der Anwendung mit fiktiven Beispieldaten.',
    stack: ['Python', 'Flask', 'SQLite', 'Docker', 'Self-Hosting'],
  },
];
