# Version multilingue d'Arène (dossier à part)

Le jeu d'origine en français reste `darts-arena.html` / `index.html` à la racine du dépôt.
Cette version multilingue est **séparée** : elle n'est mise à jour que si on la reconstruit.

## Contenu
- `../fr.html`, `../en.html`, `../de.html`, `../nl.html`, `../es.html`, `../it.html`, `../ja.html` : les versions publiées
- `../index.html` : ouvre la langue du téléphone
- `mod.js` : ce qui diffère du jeu d'origine (Ma musique sans radio, langue, confidentialité RGPD, polices Google avec accord)
- `fr_v1.tsv` : les textes français numérotés ; `xx_N.tsv` : leurs traductions par numéro ; `xx_x.tsv` : traductions indexées par le texte français
- `rxwords.json` + `rx.py` : traductions des expressions utilisées par le pack de voix

## Reconstruire après des changements du jeu d'origine
Dans un dossier contenant `darts-arena.html` à côté de ce dossier d'outils (Node + acorn requis) :
1. `python3 mk.py` (copie le jeu d'origine et applique `mod.js` → `src.html`)
2. `node extract.js src.html` puis comparer `fr.tsv` avec `fr_v1.tsv` pour repérer les nouveaux textes à traduire
3. `READY=fr,en,de,nl,es,it,ja bash mkall.sh` → fichiers dans `out/`
