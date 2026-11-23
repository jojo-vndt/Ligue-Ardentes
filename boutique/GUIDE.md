# Pattoune : mettre ta boutique en ligne

## 0. Où retrouver tout ton travail
| Quoi | Où |
|---|---|
| La conversation avec Claude | claude.ai/code (connecte-toi avec le même compte), puis ouvre la session dans l'historique |
| L'aperçu de la boutique | https://claude.ai/artifact/JFU4i5MBFbjG2i3SnxdnfZ (privé, même compte) |
| Le code du site | GitHub : dépôt `jojo-vndt/Ligue-ardentes`, branche `claude/dazzling-pasteur-qv3hzp`, dossier `boutique/` |
| Tes photos originales | Google Drive, dossier partagé avec Claude (sous-dossiers Brosse, Gants, Tapis, Rouleau Anti-poils) |
| Ce dossier en .zip | `pattoune-boutique.zip` : dézippe-le, puis ouvre `index.html` pour voir le site sur ton ordi |

**Pour reprendre avec Claude sur ton autre ordi :** ouvre la même conversation sur claude.ai/code. Claude se souviendra de tout.

## Ce qu'il reste à faire, dans l'ordre
- [ ] Choisir le nom définitif (Pattoune ou autre) et l'email de contact
- [ ] Ajuster les prix dans `config.js` selon ton prix d'achat (vise au moins 3 fois ton coût)
- [ ] S'inscrire à la BCE (étape 4)
- [ ] Créer le compte Stripe et les liens de paiement (étape 2)
- [ ] Mettre le site en ligne sur Netlify (étape 3)
- [ ] Compléter `legal.html`
- [ ] Faire une commande test à 1 €, puis te rembourser
- [ ] Lancer les vidéos TikTok et Reels avec ton chien

## 1. Modifier prix, textes et email
Tout se règle dans **`config.js`** : prix, prix barrés, textes, email et liens de paiement.

## 2. Encaisser les paiements avec Stripe (gratuit, environ 1,5 % + 0,25 € par vente en Europe)
1. Crée un compte sur stripe.com. Il te faudra ta pièce d'identité, ton IBAN et ton numéro d'entreprise ou d'indépendant.
2. Va dans **Catalogue de produits**, puis **+ Ajouter un produit**. Crée les 4 produits et le Pack, avec leur photo et leur prix.
3. Pour chaque produit, va dans **Liens de paiement**, puis **+ Nouveau**, et choisis le produit. Coche ensuite :
   - « Autoriser les clients à ajuster la quantité »
   - « Collecter l'adresse de livraison » (pays : Belgique et France)
   - Ajoute un **tarif de livraison**, par exemple 4,90 €. Pour le Pack, mets un tarif à 0 €.
   - Active Bancontact, Apple Pay et Google Pay dans les paramètres de paiement.
4. Copie chaque lien (`https://buy.stripe.com/...`) et colle-le dans `stripeLink` du bon produit, dans `config.js`.

À chaque vente, tu reçois un email de Stripe avec l'adresse du client. Il ne reste plus qu'à expédier.

## 3. Mettre le site en ligne gratuitement (Netlify)
1. Va sur app.netlify.com et crée un compte avec GitHub.
2. Clique sur **Add new site**, puis **Import from GitHub**, et choisis le dépôt `Ligue-ardentes`.
3. Choisis la branche `claude/dazzling-pasteur-qv3hzp` et mets `boutique` comme **Base directory**.
4. Clique sur Deploy : ton site est en ligne en `xxx.netlify.app`.
5. (Optionnel) Achète un nom de domaine (`pattoune.be`, environ 10 €/an) et branche-le dans Netlify.

Variante plus simple : glisse le dossier `boutique` sur app.netlify.com/drop.

## 4. Avant la première vente (obligatoire en Belgique)
- Inscription à la BCE comme indépendant, complémentaire ou principal (via un guichet d'entreprise).
- Complète les zones surlignées dans `legal.html` (nom, adresse, numéro d'entreprise, TVA).
- Le régime de franchise de TVA s'applique si ton chiffre d'affaires est inférieur à 25 000 €/an. Vérifie-le avec ton guichet ou un comptable.
