"""Le journal d'exécution : donnees/journal.log, repris en bref à l'écran."""

from __future__ import annotations

import logging
import logging.handlers
import sys
from pathlib import Path

NIVEAUX = {logging.DEBUG: "détail", logging.INFO: "info", logging.WARNING: "ATTENTION",
           logging.ERROR: "ERREUR", logging.CRITICAL: "ERREUR"}


class _Format(logging.Formatter):
    def __init__(self, modele: str, horloge=None):
        super().__init__(modele, "%d/%m/%Y %H:%M:%S")
        self.horloge = horloge

    def format(self, trace: logging.LogRecord) -> str:
        trace.niveau = NIVEAUX.get(trace.levelno, trace.levelname)
        if self.horloge:                              # horloge simulée de la démonstration
            trace.created = self.horloge()
        return super().format(trace)


class _SansDetail(logging.Filter):
    """À l'écran, une erreur tient en une ligne ; le détail technique reste dans le fichier."""

    def filter(self, trace: logging.LogRecord) -> logging.LogRecord:
        if trace.exc_info:
            trace = logging.makeLogRecord({**trace.__dict__, "exc_info": None, "exc_text": None})
        return trace


class _Ecran(logging.StreamHandler):
    def __init__(self, horloge=None):
        super().__init__(sys.stdout)
        self.setFormatter(_Format("%(asctime)s  %(message)s", horloge))
        self.formatter.datefmt = "%H:%M"

    def emit(self, trace: logging.LogRecord) -> None:
        super().emit(_SansDetail().filter(trace))

    def handleError(self, trace: logging.LogRecord) -> None:
        """Écran refermé (« … | head », terminal fermé) : le travail continue, et le fichier garde tout."""


def ouvrir(dossier: Path, ecran: bool = True, horloge=None) -> logging.Logger:
    """Un seul fichier, découpé quand il grossit : jamais plus de 6 Mo en tout."""
    dossier.mkdir(parents=True, exist_ok=True)
    journal = logging.getLogger("briques")
    journal.setLevel(logging.INFO)
    journal.propagate = False
    fermer(journal)
    fichier = logging.handlers.RotatingFileHandler(
        dossier / "journal.log", maxBytes=1_000_000, backupCount=5, encoding="utf-8")
    fichier.setFormatter(_Format("%(asctime)s  %(niveau)-9s  %(message)s", horloge))
    journal.addHandler(fichier)
    if ecran:
        journal.addHandler(_Ecran(horloge))
    return journal


def fermer(journal: logging.Logger) -> None:
    for sortie in list(journal.handlers):
        journal.removeHandler(sortie)
        sortie.close()
