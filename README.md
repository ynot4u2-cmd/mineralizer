# Mineralizer — öffentliche Website

Zweisprachige, responsive Werbewebsite für die Mineralizer Android-App. Die enthaltenen Werbemotive nutzen echte App-Screenshots in Smartphone-Mockups; das Kristall-Titelbild ist eine KI-generierte Illustration. Kein unfertiges Mineralienlexikon und keine Tracking-Skripte.

## lokal ansehen

Die Datei `index.html` im Browser öffnen. Die Sprachumschaltung ist zusätzlich über `?lang=en` erreichbar. Die Bildergalerie öffnet bei Klick eine vergrößerte Ansicht.

## auf GitHub Pages veröffentlichen

1. Auf GitHub als `ynot4u2-cmd` anmelden und ein neues öffentliches Repository namens `mineralizer` erstellen. Das vorhandene Repository `mineralizer-privacy` nicht überschreiben, da dessen URL bereits als Datenschutzseite vorgesehen ist.
2. Den Inhalt des ZIP-Archivs entpacken und alle darin enthaltenen Dateien und den Ordner `assets` direkt im Stammverzeichnis des neuen Repositorys hochladen; `index.html` muss auf oberster Ebene liegen.
3. Änderungen committen. Unter Settings → Pages → Build and deployment „Deploy from a branch“ wählen, Branch `main`, Ordner `/ (root)`, dann speichern.
4. Nach erfolgreicher Bereitstellung lautet die voraussichtliche Adresse: `https://ynot4u2-cmd.github.io/mineralizer/`.

Die Website enthält Links zur vorhandenen Datenschutzerklärung und zur vorgesehenen AGB-Seite im Repository `mineralizer-privacy`. Vor der öffentlichen Freigabe prüfen, dass beide URLs erreichbar sind, und die Datenschutzerklärung für etwaige Änderungen an der Website bzw. neue Funktionen aktualisieren. Der Google-Play-Link verwendet die im Android-Projekt bestätigte Paket-ID `com.milandroid.mineralizer`; er wird erst nach Veröffentlichung bzw. im jeweiligen Testzugang erreichbar sein. Den Verfügbarkeitshinweis in `index.html` und der englischen Übersetzung in `script.js` dann anpassen.

## später erweitern

Ein echtes Mineralienlexikon kann später als separater Unterbereich ergänzt werden. Es ist bewusst kein Platzhalter oder unfertiger Lexikoneintrag öffentlich verlinkt.


## Heatmap-Update
Ein tatsächlicher App-Test (Tigerauge und Mondstein) wird mit Original und unveränderter Heatmap in einem eigenen Abschnitt gezeigt. Die Beschriftung ist deutsch und englisch; drei unterschiedliche Werbemotive bleiben in der Galerie. Beim Update die Dateien im bestehenden mineralizer-Repository ersetzen und die beiden neuen JPGs in assets hinzufügen.
