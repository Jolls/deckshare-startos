import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.45:1',
  releaseNotes: {
    en_US: `Update to DeckShare v0.3.45.

- Undo the last grade, a daily study streak, an upcoming reviews chart, and note search across decks.
- Export all decks in one file, now with images and audio.
- Switch between accounts in one browser, and lock it when you step away.
- Requires StartOS 0.4.3 or later.

**Suspending and burying cards is gone.** Suspended and buried cards become active again, and this can only be undone by restoring a backup. Back up before updating.

**PostgreSQL 19 does not start on version 18 data.** If you are updating from a version before 0.3.28, dump your database before updating and restore it afterwards.

[Full changelog](https://github.com/Jolls/deckshare/blob/v0.3.45/CHANGELOG.md)`,
    es_ES: `Actualización a DeckShare v0.3.45.

- Deshacer la última calificación, racha diaria de estudio, gráfico de próximos repasos y búsqueda de notas en todos los mazos.
- Exportación de todos los mazos en un solo archivo, ahora con imágenes y audio.
- Cambio entre cuentas en un mismo navegador, con bloqueo al ausentarse.
- Requiere StartOS 0.4.3 o posterior.

**Ya no se pueden suspender ni enterrar tarjetas.** Las tarjetas suspendidas o enterradas vuelven a estar activas, y esto solo se puede deshacer restaurando una copia de seguridad. Haga una copia de seguridad antes de actualizar.

**PostgreSQL 19 no arranca con datos de la versión 18.** Si actualiza desde una versión anterior a la 0.3.28, exporte la base de datos antes de actualizar y restáurela después.

[Registro de cambios completo](https://github.com/Jolls/deckshare/blob/v0.3.45/CHANGELOG.md)`,
    de_DE: `Aktualisierung auf DeckShare v0.3.45.

- Letzte Bewertung rückgängig machen, tägliche Lernserie, Diagramm anstehender Wiederholungen und Notizsuche über alle Stapel.
- Export aller Stapel in einer Datei, jetzt mit Bildern und Audio.
- Wechsel zwischen Konten in einem Browser, mit Sperre bei Abwesenheit.
- Erfordert StartOS 0.4.3 oder neuer.

**Karten können nicht mehr ausgesetzt oder zurückgestellt werden.** Ausgesetzte und zurückgestellte Karten werden wieder aktiv; das lässt sich nur durch Wiederherstellen einer Sicherung rückgängig machen. Erstellen Sie vor dem Update eine Sicherung.

**PostgreSQL 19 startet nicht mit Daten der Version 18.** Beim Update von einer Version vor 0.3.28 müssen Sie die Datenbank vorher exportieren und danach wiederherstellen.

[Vollständiges Änderungsprotokoll](https://github.com/Jolls/deckshare/blob/v0.3.45/CHANGELOG.md)`,
    pl_PL: `Aktualizacja do DeckShare v0.3.45.

- Cofanie ostatniej oceny, dzienna seria nauki, wykres nadchodzących powtórek i wyszukiwanie notatek we wszystkich taliach.
- Eksport wszystkich talii w jednym pliku, teraz z obrazami i dźwiękiem.
- Przełączanie kont w jednej przeglądarce oraz jej blokowanie.
- Wymaga StartOS 0.4.3 lub nowszego.

**Nie można już zawieszać ani odkładać kart.** Zawieszone i odłożone karty znów stają się aktywne, a cofnąć to można tylko przez przywrócenie kopii zapasowej. Przed aktualizacją wykonaj kopię zapasową.

**PostgreSQL 19 nie uruchamia się na danych z wersji 18.** Przy aktualizacji z wersji starszej niż 0.3.28 wyeksportuj bazę danych przed aktualizacją i przywróć ją po niej.

[Pełna lista zmian](https://github.com/Jolls/deckshare/blob/v0.3.45/CHANGELOG.md)`,
    fr_FR: `Mise à jour vers DeckShare v0.3.45.

- Annulation de la dernière note, série d’étude quotidienne, graphique des révisions à venir et recherche de notes dans tous les paquets.
- Export de tous les paquets en un seul fichier, désormais avec les images et le son.
- Changement de compte dans un même navigateur, avec verrouillage en cas d’absence.
- Nécessite StartOS 0.4.3 ou une version ultérieure.

**Il n’est plus possible de suspendre ni d’enfouir des cartes.** Les cartes suspendues ou enfouies redeviennent actives, et seule la restauration d’une sauvegarde permet de revenir en arrière. Faites une sauvegarde avant la mise à jour.

**PostgreSQL 19 ne démarre pas sur des données de la version 18.** Si vous venez d’une version antérieure à la 0.3.28, exportez la base de données avant la mise à jour et restaurez-la ensuite.

[Journal des modifications complet](https://github.com/Jolls/deckshare/blob/v0.3.45/CHANGELOG.md)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
