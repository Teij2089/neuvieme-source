#!/usr/bin/env python3
"""Chasse-briques : repérage de bonnes affaires LEGO sur Vinted, en lecture seule."""

import os
import sys
from pathlib import Path

if sys.version_info < (3, 9):
    sys.exit("Chasse-briques a besoin de Python 3.9 ou plus récent. Votre version : " + sys.version.split()[0])

from briques.commandes import principal  # noqa: E402  (après le contrôle de version)


def lancer() -> int:
    try:
        try:
            return principal(racine=Path(__file__).resolve().parent)
        finally:
            sys.stdout.flush()
    except BrokenPipeError:                 # « … | head » : l'affichage est coupé, rien de grave
        os.dup2(os.open(os.devnull, os.O_WRONLY), sys.stdout.fileno())
        return 0


if __name__ == "__main__":
    sys.exit(lancer())
