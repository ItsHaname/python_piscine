# Ajouter un nouveau module en 5 étapes

Exemple avec le Module 01. Pour un module « bis », l'identifiant s'écrit `05-bis` ou `06-bis`.

## 1. Copier le modèle

```bash
cp modele/module-XX.html docs/modules/module-01.html
sed -i 's/XX/01/g' docs/modules/module-01.html
```

Ensuite, remplis chaque section deux fois : une fois dans le bloc `ENGLISH` et une fois dans le bloc `FRANÇAIS`. Il y a aussi le titre (`TITLE EN` / `TITRE FR`) et la phrase sous le titre. Supprime la ligne de commentaire `MODÈLE` tout en haut.

**Règle 42 : aucune solution d'exercice.** Seulement des explications et de petits exemples génériques.

## 2. Mettre les captures

```bash
mkdir -p docs/assets/module-01
cp ~/Images/capture.png docs/assets/module-01/01.png
```

Dans la page, chaque capture est un `<figure class="shot">` qui pointe vers `../assets/module-01/01.png`. Copie le bloc pour chaque capture, dans les deux langues. Vérifie avant qu'aucun mot de passe ni aucune solution n'apparaît sur l'image.

## 3. Activer le module dans la liste

Dans `docs/modules.js`, sur la ligne du module :
- `status` : `"wip"` (En cours) puis `"done"` (Terminé ✓) ;
- `page: true` quand la page de notes existe ;
- `code` : le nom du dossier dans le dépôt (ex. `python01`) ;
- remplis `title` et `desc` en FR et en EN (copie le modèle de la ligne du Module 00) ;
- mets la même couleur que `--c` dans la page.

La carte se met à jour sur l'accueil (badge, lien « Mes notes », lien « Code sur GitHub ») et les liens précédent / suivant aussi.

## 4. Vérifier en FR et en EN

```bash
cd docs && python3 -m http.server 8000
```

Ouvre http://localhost:8000 et clique sur le bouton FR / EN. Vérifie qu'il n'y a pas d'anglais sur la version FR (ni de français sur la version EN), que les captures s'affichent, que les liens du sommaire marchent et que les liens précédent / suivant sont bons.

## 5. Commit et push

```bash
git add docs
git commit -m "Module 01"
git push
```

Le site est mis à jour sur https://itshaname.github.io/python_piscine/ en une ou deux minutes.
