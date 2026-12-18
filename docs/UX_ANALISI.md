# Anàlisi UX — qbid sbid

## 1. Context
**qbid (sbid)** és una aplicació de gestió i imputació d'hores laborals destinada a treballadors i equips tècnics. La faig servir diàriament (tant des de l'ordinador com des del dispositiu mòbil) per registrar les hores dedicades a cada tasca i projecte al llarg de la jornada.

## 2. Model IPO
| Entrada | Procés | Sortida |
|---|---|---|
| Credencials d'accés (usuari i contrasenya) i selecció del dia al calendari | El sistema autentica l'usuari i consulta els registres pendents de la data seleccionada | Llista dels dies laborables mostrant quines jornades tenen hores pendents d'emplenar |
| Nombre d'hores treballades i selecció de la tasca corresponent | El sistema valida la imputació horària, l'associa al dia escollit i l'emmagatzema a la base de dades | Llistat actualitzat amb la tasca seleccionada i el còmput d'hores registrades per a aquell dia |
| Divisió manual d'una jornada completa en dues entrades de tasques diferents al mòbil | El sistema registra cada bloc d'hores per separat dins la mateixa data per esquivar el límit per tasca | Confirmació del registre total de la jornada repartit en dues línies de tasca a la vista diària |

## 3. Usabilitat segons ISO 9241-11
| Dimensió | Nota (1-5) | Justificació (un fet observable) |
|---|---|---|
| Eficàcia | 2 | En la versió mòbil, el sistema impedeix registrar totes les hores d'una jornada completa en una única tasca (obligant a dividir-la en dues) i permet introduir més hores de les permeses abans de validar-ho. |
| Eficiència | 2 | Completar un registre exigeix 4 passos seqüencials (iniciar sessió, cercar el dia pendent, introduir hores/tasca i desar), però l'absència d'un cercador obliga a fer desplaçament manual per una llista llarga i a repetir el procés dues vegades al mòbil. |
| Satisfacció | 2 | L'experiència genera estrès i percepció de lentitud a causa de la dificultat per localitzar la tasca sense filtre de cerca, l'obligació de duplicar registres al mòbil i els tancaments inesperats de l'aplicació en obrir-la. |

## 4. Tres decisions de factors humans
* **Reducció de la càrrega cognitiva mitjançant cerca i filtratge:**
  * **On es veu:** A la selecció de tasques per imputar hores.
  * **Per què funciona:** Evita que l'usuari hagi de recórrer visualment llistes extenses amb massa text i redueix la dependència de la memòria de reconeixement en permetre escriure una paraula clau per trobar la tasca a l'instant.
* **Adaptació ergonòmica i visual per a pantalles tàctils (disseny *mobile-first*):**
  * **On es veu:** En la mida de la tipografia de les llistes i en les restriccions del formulari d'hores al mòbil.
  * **Per què funciona:** Ajustar la jerarquia tipogràfica evita la fatiga visual en pantalles petites, mentre que unificar el límit d'hores diàries entre escriptori i mòbil elimina passos motors repetitius i errors d'introducció.
* **Prevenció d'errors i retroalimentació immediata (*feedback*):**
  * **On es veu:** Als camps numèrics d'introducció d'hores i en l'estabilitat d'arrencada de l'aplicació.
  * **Per què funciona:** Limitar l'entrada al màxim d'hores disponibles del dia (amb un selector ràpid o validació en temps real) impedeix que l'usuari introdueixi valors invàlids per error, millorant la confiança i reduint la frustració.

## 5. Què en prendré per a MindVault
1. **Cerca instantània i filtratge per etiquetes (`tag`) sempre visibles:** Implementar un camp de cerca en temps real i filtres ràpids per etiqueta a la capçalera perquè l'usuari localitzi qualsevol nota o tasca en segons sense haver de llegir llistes llargues.
2. **Targetes escanejables amb jerarquia visual clara:** Limitar la quantitat de text visible a la vista de llista (`NoteCard` i `TaskCard`) mostrant títol concís, etiqueta destacada i resum breu, evitant blocs de text excessivament grans o densos en pantalles mòbils.
3. **Validació preventiva i flux d'entrada en un sol pas:** Permetre crear o editar notes i tasques des d'un formulari directe sense fragmentar l'acció en múltiples pantalles, validant els camps obligatoris abans de l'enviament i mantenint la paritat funcional completa entre mòbil i escriptori.

## 6. Comparació amb Notion

| Criteri | MindVault | Notion |
| :--- | :--- | :--- |
| **Estructura i simplicitat** | Interfície minimalista enfocada directament a notes i tasques sense distraccions. | Eina molt completa però amb una corba d'aprenentatge inicial més elevada per la quantitat de menús i opcions. |
| **Velocitat de càrrega** | Lleugera i ràpida, orientada a una gestió àgil des del navegador. | Més pesada en obrir espais de treball amb moltes bases de dades i blocs incrustats. |
| **Gestió de tasques i notes** | Vista directa i integrada de les notes amb etiquetes i tasques pendents o fetes. | Requereix configurar pàgines, taules o plantilles per relacionar notes i tasques de forma efectiva. |
| **Personalització** | Disseny directe i coherent, pensat per no perdre temps configurant l'entorn. | Molt personalitzable (blocs, bases de dades, vistes), ideal per a equips però excessiu per a ús ràpid. |

**Conclusió:** Tot i que Notion ofereix una flexibilitat enorme i funcions avançades per a projectes complexos, MindVault destaca per la seva simplicitat, immediatesa i baix esforç cognitiu, la qual cosa la fa més adequada per a usuaris que volen capturar notes i gestionar tasques diàries sense haver de configurar una estructura prèvia.