# SETMANA 13

## Experiment: veure la mutació amb els teus ulls   

React compara referències, i aquest error només el veuen les proves

canvio temporalment setNotes([...notes, newNote]) per notes.push(newNote); setNotes(notes); i executo npm test. Han fallat 3 proves d'App: la interfície no repinta perquè l'array és el mateix. Executem també npm run typecheck: cap error, perquè per a TypeScript el codi és correcte