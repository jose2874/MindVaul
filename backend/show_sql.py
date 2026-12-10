from sqlalchemy.schema import CreateTable

from database import engine
from models import Note

print(CreateTable(Note.__table__).compile(engine))