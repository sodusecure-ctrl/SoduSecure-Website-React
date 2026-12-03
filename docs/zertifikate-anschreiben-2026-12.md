# Anschreiben zu den Zertifikaten SS-2026-0005 und SS-2026-0006

Stand: 03.12.2026. Beide Entwürfe sind noch nicht versendet.

Hinweis zur Anrede: Ich habe die neutrale Form ohne „Herr/Frau" gewählt, weil ich
die Anrede der beiden nicht belegt habe. Wenn du sie kennst, setze sie ein.

---

## 1. Tano Care GmbH

**An:** niklas.susan@tano.care
**Betreff:** Ihr Pentest-Zertifikat ist online: Note 1,5 (SS-2026-0005)

Guten Tag Niklas Susan,

der Bericht liegt Ihnen seit September vor, jetzt gibt es das passende Gegenstück
dazu: ein öffentlich prüfbares Zertifikat über den Test der TANO-Plattform.

https://sodusecure.com/verify/SS-2026-0005

Bewertung: **1,5 – sehr gut.** Das ist keine Gefälligkeitsnote. Entscheidend war
nicht nur, dass wir keine kritischen und keine hohen Befunde gefunden haben,
sondern was wir dafür versucht haben: Wir haben uns mit mehreren Konten
gleichzeitig angemeldet und über 181 API-Endpunkte hinweg aktiv probiert, fremde
Patientendaten über manipulierte Objekt-IDs zu erreichen – die Angriffsklasse,
an der die meisten Gesundheitsanwendungen scheitern. Es hat kein einziges Mal
funktioniert. Mandantentrennung, Rate-Limiting und Token-Rotation haben
gehalten, und die Ende-zu-Ende-Verschlüsselung begrenzt den möglichen Schaden
zusätzlich.

Was Sie mit dem Zertifikat machen können:

Die Seite zeigt Bewertung, Prüfumfang, Befundzahlen nach Schweregrad und
Gültigkeit – und zwar auf unserer Domain, nicht auf Ihrer. Das ist der
Unterschied zu einem PDF, das Sie selbst verschicken: Ein Dritter kann die
Angabe bei uns nachprüfen, ohne Ihnen glauben zu müssen. Für Ausschreibungen,
Klinik-Einkauf, Kassen und Datenschutz-Rückfragen ist das in der Regel genau
das, was verlangt wird.

Dazu gehört ein Siegel für Ihre Website, Ihr Impressum oder die
Vertriebsunterlagen. Einbinden mit:

```html
<a href="https://sodusecure.com/verify/SS-2026-0005" target="_blank" rel="noopener noreferrer">
  <img src="https://sodusecure.com/badge/SS-2026-0005" width="200" height="256" loading="lazy"
       alt="Penetrationstest durch Sodu Secure bestanden: Tano Care GmbH, Bewertung Sehr gut (1,5)" />
</a>
```

Zwei Dinge der Ordnung halber:

Auf dem Zertifikat steht sichtbar, was geprüft wurde und was nicht – getestet
wurde die mit dem Produktivsystem identische Testumgebung, DoS- und Lasttests
waren vereinbarungsgemäß ausgeschlossen. Das schreiben wir bewusst hin. Ein
Siegel, das eine Teilprüfung wie eine Vollprüfung aussehen lässt, fällt
spätestens bei der ersten technischen Rückfrage auf und beschädigt dann genau
das Vertrauen, das es erzeugen sollte.

Und: Das Zertifikat läuft am 03.09.2027 ab. Nicht, weil der Test dann schlechter
wird, sondern weil Ihre Anwendung sich bis dahin verändert hat. Melden Sie sich
einfach, wenn größere Umbauten anstehen – dann sprechen wir vorher über einen
Nachtest statt hinterher.

Wenn an der Darstellung etwas nicht passt, sagen Sie es mir, ich ändere es.

Mit freundlichen Grüßen
Kerim Koc
Sodu Secure GmbH

---

## 2. ReportAssistant AIQ GmbH

**An:** Gregor@reportassistant.de
**Betreff:** Ihr Pentest-Zertifikat ist online: Note 1,8 (SS-2026-0006)

Hallo Gregor,

der Blackbox-Test aus dem November ist abgeschlossen, und es gibt jetzt ein
öffentlich prüfbares Zertifikat dazu:

https://sodusecure.com/verify/SS-2026-0006

Bewertung: **1,8 – gut.** Das Ergebnis ist solide. Keine kritischen und keine
hohen Befunde; alle rund 90 datenführenden Endpunkte erzwingen eine
Anmeldung; im ausgelieferten Client-Bundle lagen keine Geheimnisse; gefälschte
JWT wurden auf beiden Prüfpfaden abgewiesen, und die Edge hat Request Smuggling
und die Umgehung über Proxy-Normalisierung standgehalten. Von außen ist da
wenig zu holen – und genau das war die Frage.

Warum dann nicht besser als 1,8? Nicht wegen der Befunde, sondern wegen des
Umfangs. Es war ein unauthentifizierter Test: Wir hatten keine Testkonten.
Damit blieben ausgerechnet die Schwachstellenklassen mit dem höchsten
Schadenspotenzial ungeprüft – Zugriffskontrolle, IDOR, Rechteausweitung und
Mandantentrennung. Die Aussage lautet also: „Von außen nicht einzubrechen",
nicht: „Ein angemeldeter Nutzer kommt nicht an fremde Daten." Das ist ein
Unterschied, den wir nicht unter den Teppich kehren – er steht als
Geltungsbereich sichtbar auf dem Zertifikat.

Praktisch heißt das: Das Zertifikat belegt genau das, was es belegt, und hält
jeder Rückfrage stand. Sobald Sie uns zwei Testkonten mit unterschiedlichen
Rechten geben, prüfen wir den Rest nach. Das ist deutlich weniger Aufwand als
der Ersttest, weil die Aufklärung schon gemacht ist – und erst danach ist eine
Note im Bereich 1,0 bis 1,3 überhaupt erreichbar. Wenn Sie mögen, mache ich
Ihnen dafür ein Angebot; sinnvoll wäre es, bevor Sie die Anwendung bei größeren
Kunden ausrollen.

Das Siegel für Website oder Vertriebsunterlagen binden Sie so ein:

```html
<a href="https://sodusecure.com/verify/SS-2026-0006" target="_blank" rel="noopener noreferrer">
  <img src="https://sodusecure.com/badge/SS-2026-0006" width="200" height="256" loading="lazy"
       alt="Penetrationstest durch Sodu Secure bestanden: ReportAssistant AIQ GmbH, Bewertung Gut (1,8)" />
</a>
```

Die Seite zeigt Bewertung, Prüfumfang, Befundzahlen und Gültigkeit – auf
unserer Domain. Ihre Kunden müssen Ihnen also nicht glauben, sie können
nachsehen. Gültig ist das Zertifikat bis zum 25.11.2027.

Zwei Mittel- und sechs Niedrig-Befunde sind noch offen. Sobald sie behoben
sind, prüfen wir das nach und aktualisieren das Zertifikat – melden Sie sich
dann einfach.

Mit freundlichen Grüßen
Kerim Koc
Sodu Secure GmbH

---

## 3. SEMDATEX GmbH

**An:** _(Empfänger eintragen – in meinen Unterlagen steht kein persönlicher
Ansprechpartner, der Bericht ist nur an „SEMDATEX GmbH" adressiert.)_
**Betreff:** Ihr Pentest-Zertifikat ist online: Note 1,5 nach dem Retest (SS-2026-0007)

Guten Tag,

der Retest zu MoRe Care ist abgeschlossen und ausgewertet. Dazu gibt es jetzt
ein öffentlich prüfbares Zertifikat:

https://sodusecure.com/verify/SS-2026-0007

Bewertung: **1,5 – sehr gut.** Von zehn Befunden sind acht behoben und im
Nachtest bestätigt. Entscheidend sind die beiden, auf die es ankam: der
Cross-Tenant-Zugriff im Connection-Controller und die fehlende
Objektautorisierung im Dienst für die kardialen Alarm-Schwellen. Beide waren
mit CVSS 8,8 und 8,1 bewertet, beide sind geschlossen – der Controller prüft
jetzt für jeden Standort die Berechtigung des Aufrufers und lehnt fremde
Zugriffe lesend wie schreibend mit HTTP 401 ab. Nach dem Retest ist kein
Befund ab Stufe mittel mehr offen.

Eine Einordnung, die ich für wichtig halte: Bei einer Medizinprodukt-Software,
die kardiale Alarm-Schwellen verwaltet, ist Mandantentrennung nicht eine
Anforderung unter vielen, sondern die zentrale. Dass genau diese beiden Punkte
sauber geschlossen wurden, ist der Grund für die Note. Aus Testsicht steht der
Zertifizierungsreife nichts entgegen.

Was Sie mit dem Zertifikat machen können:

Die Seite zeigt Bewertung, Prüfumfang, die Befundverteilung nach Schweregrad,
die Zahl der im Nachtest geschlossenen Befunde und die Gültigkeit – auf
unserer Domain, nicht auf Ihrer. Das ist der Unterschied zu einem PDF, das Sie
selbst verschicken: Ein Dritter kann die Angabe bei uns nachprüfen, ohne Ihnen
glauben zu müssen. Für MDR-Unterlagen, ISO-27001-Audits, Klinik-Einkauf und
Datenschutz-Rückfragen ist das in der Regel genau das, was verlangt wird.

Dazu gehört ein Siegel für Website oder Vertriebsunterlagen. Einbinden mit:

```html
<a href="https://sodusecure.com/verify/SS-2026-0007" target="_blank" rel="noopener noreferrer">
  <img src="https://sodusecure.com/badge/SS-2026-0007" width="200" height="256" loading="lazy"
       alt="Penetrationstest durch Sodu Secure bestanden: SEMDATEX GmbH, Bewertung Sehr gut (1,5)" />
</a>
```

Zwei Dinge der Ordnung halber:

Auf dem Zertifikat steht sichtbar, was geprüft wurde und was nicht – getestet
wurde die bereitgestellte Testumgebung, Produktivsysteme waren nicht
Gegenstand, Social Engineering und destruktive Schreibzugriffe waren
vereinbarungsgemäß ausgeschlossen. Ebenfalls sichtbar: Die beiden niedrigen
Befunde A3 und A5 sind weiterhin offen und als spezifiziertes Verhalten für
MVP V1.0 akzeptiert. Das schreiben wir bewusst hin. Ein Siegel, das eine
Teilprüfung wie eine Vollprüfung aussehen lässt, fällt spätestens bei der
ersten technischen Rückfrage auf.

Und: Das Zertifikat läuft am 27.10.2027 ab. Nicht, weil der Test dann
schlechter wird, sondern weil sich MoRe Care bis dahin verändert hat.
Besonders relevant bei Ihnen, weil A3 und A5 als Verhalten für MVP V1.0
eingeordnet sind – wenn das Rollenmodell mit einer späteren Version wächst,
gehören beide Punkte neu bewertet. Melden Sie sich einfach, wenn größere
Umbauten anstehen.

Wenn an der Darstellung etwas nicht passt, sagen Sie es mir, ich ändere es.

Mit freundlichen Grüßen
Kerim Koc
Sodu Secure GmbH
