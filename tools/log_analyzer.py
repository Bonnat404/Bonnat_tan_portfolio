#!/usr/bin/env python3
"""
log_analyzer.py - détecte les tentatives de connexion SSH suspectes.

Lit un fichier de logs Linux (ex : /var/log/auth.log), compte les échecs
de connexion par adresse IP et signale celles qui dépassent un seuil
(signe possible d'une attaque par force brute).

Usage : python3 log_analyzer.py auth.log --seuil 5

Auteur : Bonnat Tan - Guardia Cybersecurity School
"""
import argparse
import re
from collections import Counter

FAILED = re.compile(r"Failed password for (?:invalid user )?(\S+) from (\d{1,3}(?:\.\d{1,3}){3})")


def analyser(chemin):
    echecs = Counter()
    comptes = {}
    with open(chemin, encoding="utf-8", errors="ignore") as f:
        for ligne in f:
            m = FAILED.search(ligne)
            if m:
                user, ip = m.groups()
                echecs[ip] += 1
                comptes.setdefault(ip, set()).add(user)
    return echecs, comptes


def main():
    parser = argparse.ArgumentParser(description="Détection de force brute SSH")
    parser.add_argument("fichier", help="fichier de logs à analyser")
    parser.add_argument("--seuil", type=int, default=5, help="nombre d'échecs avant alerte")
    args = parser.parse_args()

    echecs, comptes = analyser(args.fichier)
    print(f"{sum(echecs.values())} échecs de connexion trouvés, {len(echecs)} IP différentes\n")

    suspectes = [(ip, n) for ip, n in echecs.most_common() if n >= args.seuil]
    if not suspectes:
        print("Aucune IP au-dessus du seuil.")
        return
    print(f"{'IP':<16} {'Échecs':>6}  Comptes visés")
    for ip, n in suspectes:
        print(f"{ip:<16} {n:>6}  {', '.join(sorted(comptes[ip]))}")
    print("\nRecommandation : bloquer ces IP (fail2ban) et désactiver la connexion SSH par mot de passe.")


if __name__ == "__main__":
    main()
