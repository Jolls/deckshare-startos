import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.28:0',
  releaseNotes: {
    en_US: `Update to DeckShare v0.3.28 and PostgreSQL 19.

- Progress bar on the study pages, and "Report a problem" in Study All.
- Fixes images with spaces or accented characters in their names, and a blank page after "Keep studying".

**PostgreSQL 19 does not start on version 18 data.** Existing installs must dump their database before updating and restore it afterwards.

[Full changelog](https://github.com/Jolls/deckshare/blob/v0.3.28/CHANGELOG.md)`,
    es_ES: `Actualización a DeckShare v0.3.28 y PostgreSQL 19.

- Barra de progreso en las páginas de estudio y opción de informar de un problema al estudiar todos los mazos.
- Corrige las imágenes con espacios o acentos en el nombre y una página en blanco al seguir estudiando.

**PostgreSQL 19 no arranca con datos de la versión 18.** Las instalaciones existentes deben exportar la base de datos antes de actualizar y restaurarla después.

[Registro de cambios completo](https://github.com/Jolls/deckshare/blob/v0.3.28/CHANGELOG.md)`,
    de_DE: `Aktualisierung auf DeckShare v0.3.28 und PostgreSQL 19.

- Fortschrittsbalken auf den Lernseiten und Problemmeldung beim Lernen aller Stapel.
- Behebt Bilder mit Leerzeichen oder Umlauten im Namen und eine leere Seite beim Weiterlernen.

**PostgreSQL 19 startet nicht mit Daten der Version 18.** Bestehende Installationen müssen die Datenbank vor dem Update exportieren und danach wiederherstellen.

[Vollständiges Änderungsprotokoll](https://github.com/Jolls/deckshare/blob/v0.3.28/CHANGELOG.md)`,
    pl_PL: `Aktualizacja do DeckShare v0.3.28 i PostgreSQL 19.

- Pasek postępu na stronach nauki oraz zgłaszanie problemów podczas nauki wszystkich talii.
- Naprawiono obrazy ze spacjami lub znakami diakrytycznymi w nazwie oraz pustą stronę przy kontynuowaniu nauki.

**PostgreSQL 19 nie uruchamia się na danych z wersji 18.** W istniejących instalacjach trzeba wyeksportować bazę danych przed aktualizacją i przywrócić ją po niej.

[Pełna lista zmian](https://github.com/Jolls/deckshare/blob/v0.3.28/CHANGELOG.md)`,
    fr_FR: `Mise à jour vers DeckShare v0.3.28 et PostgreSQL 19.

- Barre de progression sur les pages d’étude et signalement d’un problème lors de l’étude de tous les paquets.
- Corrige les images dont le nom contient des espaces ou des accents, et une page blanche en poursuivant l’étude.

**PostgreSQL 19 ne démarre pas sur des données de la version 18.** Les installations existantes doivent exporter leur base de données avant la mise à jour et la restaurer ensuite.

[Journal des modifications complet](https://github.com/Jolls/deckshare/blob/v0.3.28/CHANGELOG.md)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
