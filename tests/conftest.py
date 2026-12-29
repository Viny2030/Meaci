"""Las pruebas usan siempre una base nueva: la base local puede tener datos viejos."""
import os
import tempfile

# Antes de importar la app: load_dotenv() no pisa una variable ya definida
_base = os.path.join(tempfile.mkdtemp(prefix="meaci_tests_"), "meaci.db")
os.environ["DATABASE_URL"] = "sqlite:///" + _base.replace("\\", "/")
