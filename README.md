# blog-test-hub

Dépôt **de test, jetable**. Il sert de cible au moteur de publication du
[Pinterest Content Hub](https://github.com/aurelien3333) : le Hub y écrit des
fichiers `.mdx` dans `src/content/blog/` et pousse directement sur `main`, sans
Pull Request.

Ce n'est pas un vrai blog :

- aucun `npm install` n'a jamais été lancé, il n'y a pas de `package-lock.json` ;
- le domaine déclaré (`blog-test-hub.invalid`) n'est volontairement pas
  résolvable, pour observer le comportement du Hub quand la vérification de mise
  en ligne ne peut pas aboutir ;
- rien ici n'est déployé.

Le contenu peut être supprimé ou réécrit à tout moment.

## Structure

```
astro.config.mjs
package.json
src/
  content.config.ts     collection « blog », schéma calqué sur le frontmatter du Hub
  content/blog/         fichiers .mdx poussés par le Hub
  pages/index.astro     liste des articles
```
