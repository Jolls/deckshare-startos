import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.23:1',
  releaseNotes: {
    en_US:
      'Update PostgreSQL from 18 to 19. Existing installs must dump their database before updating and restore it afterwards: PostgreSQL 19 does not start on version 18 data.',
    es_ES:
      'Actualización de PostgreSQL de 18 a 19. Las instalaciones existentes deben exportar la base de datos antes de actualizar y restaurarla después: PostgreSQL 19 no arranca con datos de la versión 18.',
    de_DE:
      'PostgreSQL von 18 auf 19 aktualisiert. Bestehende Installationen müssen die Datenbank vor dem Update exportieren und danach wiederherstellen: PostgreSQL 19 startet nicht mit Daten der Version 18.',
    pl_PL:
      'Aktualizacja PostgreSQL z 18 do 19. W istniejących instalacjach trzeba wyeksportować bazę danych przed aktualizacją i przywrócić ją po niej: PostgreSQL 19 nie uruchamia się na danych z wersji 18.',
    fr_FR:
      'Mise à jour de PostgreSQL de 18 à 19. Les installations existantes doivent exporter leur base de données avant la mise à jour et la restaurer ensuite : PostgreSQL 19 ne démarre pas sur des données de la version 18.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
