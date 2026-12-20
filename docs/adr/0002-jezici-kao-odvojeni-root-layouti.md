# Jezici kao odvojeni root layouti

Srpski je na `/`, engleski na `/en`. Svaki jezik ima svoju grupu ruta sa sopstvenim root layoutom kako bi `<html lang>` bio tačan već u serverskom HTML-u, bez middleware-a i bez i18n biblioteke. Tekstovi su izdvojeni po jeziku, komponente su zajedničke.

## Consequences

Prelaz SR↔EN ponovo učitava celu stranicu; aktivna sekcija se čuva mapiranjem hash sidra između jezika.
