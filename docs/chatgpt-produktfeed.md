# ChatGPT-Produktfeed

Stand: 09.12.2026

## Was im OpenAI-Dialog einzutragen ist

Im Dialog „Produkte zu ChatGPT hinzufügen" die mittlere Option wählen:
**„Gehostete URL verwenden"**. Dort eintragen:

```
https://sodusecure.com/produktfeed.jsonl
```

Die anderen beiden Optionen passen nicht: Ein hochgeladener Parquet-Upload
müsste alle 14 Tage von Hand erneuert werden, und SFTP gibt es bei Vercel
nicht. Der Feed wird bei jedem Abruf neu erzeugt — die 14-Tage-Frist kann
dadurch gar nicht erst ablaufen.

## Was drinsteht

Sechs Zeilen, alle für Sodu /AuditAI:

| Kennung | Tarif | Takt | Preis |
|---|---|---|---|
| `sodu-auditai-starter-monatlich` | Starter | monatlich | 99,00 € |
| `sodu-auditai-starter-jaehrlich` | Starter | jährlich | 1.068,00 € |
| `sodu-auditai-studio-monatlich` | Studio | monatlich | 199,00 € |
| `sodu-auditai-studio-jaehrlich` | Studio | jährlich | 2.148,00 € |
| `sodu-auditai-pro-monatlich` | Pro+ | monatlich | 449,00 € |
| `sodu-auditai-pro-jaehrlich` | Pro+ | jährlich | 4.848,00 € |

Alle elf Pflichtfelder sind gesetzt und gegen die Spezifikation geprüft:
`item_id`, `title`, `description`, `url`, `brand`, `seller_name`, `image_url`,
`availability`, `price`, `target_countries`, `store_country`. Dazu `condition`
und `product_category`.

Die Preise werden aus `src/lib/stripe.ts` gelesen, also aus derselben Quelle
wie die Stripe-Kasse. Feed- und Kassenpreis können deshalb nicht auseinander
laufen. Wenn ein Tarif sich ändert, ändert sich der Feed automatisch mit.

## Warum keine Pentests im Feed stehen

Ein Shopping-Feed verlangt je Zeile einen Preis, den der Käufer auch bezahlt.
Penetrationstests sind individuell kalkuliert; die Zahlen auf der Website sind
Ab-Preise und reichen je nach Leistung von 800 € bis 10.000 €. Wer in ChatGPT
„1.499 €" liest, klickt und dann ein Angebot über 8.000 € bekommt, erlebt genau
die Preisabweichung, wegen der Händler aus solchen Programmen wieder
herausfliegen.

Sobald es ein Pentest-Paket mit einem echten Festpreis gibt, ist es eine Zeile
Arbeit, das aufzunehmen.

## Zwei offene Entscheidungen

**1. Der Schwachstellenscan hat zwei verschiedene Preise.**
Auf `/schwachstellenscan` steht „Einzelscan ab 490 €", an 121 anderen Stellen
im Repository steht „ab 1.499 €". Solange das nicht aufgelöst ist, wäre jede
der beiden Zahlen im Feed eine Behauptung. Der Scan wäre sonst das zweite
Produkt, das sich gut für den Feed eignet — er ist standardisiert und ließe
sich mit einem Festpreis verkaufen.

**2. Netto oder brutto.**
Im Feed stehen die Nettopreise, genau wie auf der Produktseite, und der Hinweis
„zuzüglich 19 % Umsatzsteuer" steht in jeder Beschreibung. Das ist konsistent
mit der Landingpage, was die wichtigere Anforderung ist — eine Abweichung
zwischen Feed und Seite fällt sofort auf.

Falls OpenAI im Review Bruttopreise verlangt, sind es 117,81 € statt 99 € und
so weiter. Das ist eine Zeile im Code. Erst nachfragen, nicht vorsorglich
ändern: Bei einem B2B-Produkt ist die Nettoangabe die übliche.

Die einmalige Einrichtungsgebühr von 499 € steht in jeder Beschreibung. Ein
Abopreis ohne den Hinweis auf eine zusätzliche Einmalzahlung wäre
unvollständig.

## Prüfen, ob der Feed läuft

```
curl -s https://sodusecure.com/produktfeed.jsonl | head -1
```

Sechs Zeilen, jede ein JSON-Objekt, UTF-8, keine Kopfzeile.
