# Setmana 12

## Que he aplicat
He aplicat els test per a cada component

## Descarte



## Que he fet
he tret la linea de tag el tercer component.

## Que esperaba
Esperaba que no donessi error

## Que ha passat
Ha donat error de :
```
error TS2741: Property 'tag' is missing in type '{ id: number; title: string; content: string; }' but required in type 'Note'.

```
## Perque
Ja que falta aquesta etiquueta ja que esta definit al types la interfae Note que ha de tenir 
el tag obligatori.



## Revisions amb la IA
| Mòdul | Què em proposa la IA | Què he fet (aplicat o descartat) | Per què |
|---|---|---|---|
| M06 | estructura | aplicar tot | Perque semba coherent |
| M07 | test | afegir extencio test | ... |
| M09 (Prompt M09-2) | resum gran | descarta | ja que era massa text |


## BACKEND
# Registre de revisió de codi — Setmana 12 (Backend)

Aquest document recull les decisions preses arran de la revisió sènior dels fitxers `backend/database.py`, `backend/models.py` i `backend/main.py`.

## Canvis aplicats

* **Tipatge estricte en funcions i rutes (`database.py` i `main.py`):**
  * S'ha afegit l'anotació de retorn `-> Iterator[Session]` a `get_session()` (`database.py`).
  * S'ha afegit l'anotació de retorn `-> dict[str, str]` a `read_root()` (`main.py`).
  * **Motiu:** Millora l'anàlisi estàtica i l'autocompletat sense alterar el comportament en temps d'execució ni trencar els tests existents.

## Canvis descartats (i motius)

* **Separació d'esquemes Pydantic (`NoteBase`, `NoteCreate`, `NoteRead`) a `models.py`:**
  * **Motiu:** L'especificació de la Setmana 12 defineix únicament la classe `Note(SQLModel, table=True)` sense altres models ni routers. Aquesta separació s'aplicarà quan s'implementin els endpoints CRUD (`POST`, `PUT`, `GET`).
* **Restriccions de longitud (`max_length`) i índex a `Note` (`models.py`):**
  * **Motiu:** Es manté l'esquema mínim demanat (`id`, `title`, `content`, `tag`) per garantir la compatibilitat exacta amb la prova d'estructura de taula i DDL (`show_sql.py`).
* **Variables d'entorn per a CORS i restricció de mètodes HTTP (`main.py`):**
  * **Motiu:** L'especificació exigeix explícitament `allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"]`, `allow_methods=["*"]` i `allow_headers=["*"]` en aquesta fase inicial. Es parametritzarà a `config.py` quan es prepari el desplegament o s'afegeixin operacions d'escriptura.
* **Configuració avançada del pool de connexions (`pool_size`, `max_overflow`) a `database.py`:**
  * **Motiu:** Els valors per defecte de SQLAlchemy juntament amb `pool_pre_ping=True` són suficients per a l'entorn de desenvolupament local i les proves actuals.