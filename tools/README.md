# Outils de sécurité — Bonnat Tan

Petits outils écrits dans le cadre de ma formation à Guardia Cybersecurity School.
À utiliser uniquement sur des systèmes dont vous êtes propriétaire ou autorisé à tester.

| Outil | Langage | Rôle |
| --- | --- | --- |
| `log_analyzer.py` | Python | Détecte les tentatives de force brute SSH dans les logs Linux |
| `PasswordChecker.java` | Java | Évalue la robustesse d'un mot de passe |
| `headers_check.sh` | Bash | Vérifie les en-têtes de sécurité HTTP d'un site |

```bash
python3 log_analyzer.py /var/log/auth.log --seuil 5
javac PasswordChecker.java && java PasswordChecker
./headers_check.sh https://exemple.com
```
