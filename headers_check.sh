#!/usr/bin/env bash
# headers_check.sh - vérifie les en-têtes de sécurité HTTP d'un site web.
# Usage : ./headers_check.sh https://exemple.com
# À utiliser uniquement sur des sites dont vous êtes propriétaire ou autorisé à tester.
# Auteur : Bonnat Tan - Guardia Cybersecurity School

url="${1:?Usage : $0 https://site.com}"

headers=(
  "Strict-Transport-Security"
  "Content-Security-Policy"
  "X-Frame-Options"
  "X-Content-Type-Options"
  "Referrer-Policy"
  "Permissions-Policy"
)

reponse=$(curl -sIL --max-time 10 "$url") || { echo "Impossible de joindre $url"; exit 1; }

echo "Analyse des en-têtes de sécurité : $url"
echo "----------------------------------------------"
manquants=0
for h in "${headers[@]}"; do
  if grep -qi "^$h:" <<< "$reponse"; then
    echo "[OK]      $h"
  else
    echo "[MANQUE]  $h"
    manquants=$((manquants + 1))
  fi
done
echo "----------------------------------------------"
echo "$manquants en-tête(s) manquant(s) sur ${#headers[@]}"
