# Faire apparaître PLACO PRO 237 en tête de Google

## Ce qu'il faut savoir d'abord

Personne ne peut garantir la 1re place sur Google : c'est Google qui décide, en comparant votre site à ceux des concurrents.
Voici ce qui est réaliste :

| Recherche tapée | Objectif | Délai habituel |
|---|---|---|
| « placo pro 237 », « placopro237 » | 1re place | quelques jours à 3 semaines après l'étape 1 |
| « faux plafond Douala », « plâtrier Yaoundé » | 1re page, puis le haut de la page | 2 à 6 mois, selon vos avis Google et votre activité |
| « faux plafond » tout court, ou un mot isolé du site | difficile : ces mots sont recherchés dans le monde entier | Google montre surtout des résultats proches de la personne qui cherche |

Pour les recherches locales (« faux plafond Douala »), **la fiche Google Business Profile compte plus que le site lui-même**. C'est elle qui fait apparaître votre entreprise sur la carte, en haut des résultats.

---

## Ce qui est déjà fait sur le site (version 2.4.0)

- **Titres et descriptions** rédigés pour les recherches réelles : « Faux plafond & plâtrerie à Douala et Yaoundé », « Devis gratuit faux plafond », etc.
- **Deux nouvelles pages locales** : `/faux-plafond-douala` et `/faux-plafond-yaounde`. Chacune contient ses quartiers, ses chantiers et sa propre FAQ.
- **Données structurées pour Google** :
  - la fiche entreprise (téléphones, horaires, villes, services) ;
  - le fil d'Ariane ;
  - les FAQ, qui peuvent s'afficher en questions dépliables dans Google ;
  - la description de chaque service.
- **Adresse officielle de chaque page** (balise « canonique »), pour éviter que Google voie des pages en double.
- **Image d'aperçu** pour WhatsApp, Facebook et Google (`og-placo-pro-237.jpg`).
- **Textes descriptifs sur toutes les photos**, pour apparaître aussi dans Google Images.
- **Fichiers `sitemap.xml` et `robots.txt`** à jour, avec la date de modification.
- **Vitesse** : le serveur envoie maintenant les pages directement, sans démarrer WordPress. Les pages s'affichent beaucoup plus vite, et Google tient compte de la vitesse.

---

## Ce que vous devez faire (par ordre d'importance)

### 1. Google Search Console : dire à Google que le site existe (30 min)

1. Allez sur https://search.google.com/search-console et connectez-vous avec votre compte Google.
2. Choisissez **Préfixe de l'URL**, puis tapez `https://placopro237.com`.
3. Pour la vérification, choisissez **Balise HTML**.
   - Copiez le code entre `content="` et `"`.
   - **Envoyez-le-moi** : je l'ajoute au site (`googleVerification` dans `src/lib/site.ts`) et je régénère le zip.
   - Autre solution : faites la vérification par **DNS** dans votre espace LWS, sans toucher au site.
4. Une fois vérifié, allez dans le menu **Sitemaps** et ajoutez `sitemap.xml`.
5. Dans **Inspection de l'URL**, collez l'adresse de chaque page importante, puis cliquez sur **Demander une indexation** :
   - `https://placopro237.com/`
   - `https://placopro237.com/faux-plafond-douala`
   - `https://placopro237.com/faux-plafond-yaounde`
   - `https://placopro237.com/services/faux-plafonds`
   - `https://placopro237.com/realisations`

Faites ensuite la même chose sur **Bing Webmaster Tools** (https://www.bing.com/webmasters). Vous pouvez importer directement le site depuis la Search Console, en un clic.

### 2. Fiche Google Business Profile : le plus important pour Douala et Yaoundé (1 h)

1. Allez sur https://business.google.com et cliquez sur **Ajouter votre entreprise**.
2. Remplissez la fiche :
   - **Nom** : `PLACO PRO 237`, exactement comme sur le site, sans ajouter de mots-clés au nom (Google le sanctionne).
   - **Catégorie principale** : *Plâtrier*.
   - **Catégories secondaires** : *Entreprise de faux plafonds*, *Décorateur d'intérieur*, *Entrepreneur en rénovation*.
   - **Zone desservie** : Douala et Yaoundé. Vous pouvez masquer l'adresse si vous n'avez pas de local qui reçoit des clients.
   - **Téléphone** : +237 672 840 122 · **Site web** : https://placopro237.com · **Horaires** : du lundi au samedi, de 8 h à 18 h.
   - **Services** : faux plafond, plafond LED, staff et corniches, cloisons en placo, décoration intérieure, enduits et peinture.
3. **Ajoutez au moins 20 photos** de chantiers, puis 2 à 3 nouvelles chaque semaine.
4. Validez la vérification demandée par Google (code par SMS, appel ou vidéo).
5. Publiez un **post** sur la fiche à chaque chantier terminé, avec une photo et une phrase du type « Faux plafond LED à Bonamoussadi ».

### 3. Les avis clients : le facteur n°1 du classement local

- Après chaque chantier, envoyez au client par WhatsApp le lien « Demander des avis » de votre fiche Google.
- Demandez-lui de citer le travail et le quartier, par exemple : « faux plafond LED pour notre salon à Bastos ».
- **Répondez à chaque avis**, même brièvement.
- Objectif : 10 avis le premier mois, puis 3 à 5 par mois.

### 4. Être présent ailleurs et cohérent partout

Créez ou complétez une page **Facebook**, **Instagram** et **TikTok** au nom de PLACO PRO 237. Chaque page doit contenir le lien vers le site.
Le nom, le téléphone et les villes doivent être **identiques partout** : site, fiche Google, réseaux sociaux, annuaires.
Inscrivez aussi l'entreprise dans les annuaires d'entreprises camerounais. Chaque lien vers placopro237.com renforce le site.

**Envoyez-moi les adresses** de ces pages. Je les ajoute aux données du site (`sameAs`) : Google fait alors le lien entre le site et vos réseaux.

### 5. Faire vivre le site

- Ajoutez régulièrement de **nouvelles réalisations** : photo, ville, quartier, type de travaux. C'est le contenu que Google aime le plus, car il est unique et local.
- Partagez les pages du site dans vos statuts WhatsApp et sur vos réseaux.
- Les vidéos TikTok ou Reels de chantiers, avec le lien du site, attirent des visiteurs, et ces visites aident le référencement.

---

## Vérifier vos progrès

- **Search Console › Performances** : les mots tapés par les internautes, votre position moyenne et le nombre de clics.
- Tapez `site:placopro237.com` dans Google pour voir les pages déjà connues de Google.
- **Fiche Google › Performances** : appels, demandes d'itinéraire et visites du site venus de Google.

## En cas de problème après la mise à jour

Si le site ou l'administration affiche une erreur après l'installation de la version 2.4.0 :

1. Dans le **gestionnaire de fichiers LWS**, ouvrez le fichier `.htaccess` à la racine du site.
2. Supprimez les lignes qui vont de `# PLACO PRO 237 : pages servies directement` jusqu'au `</IfModule>` qui précède `RewriteEngine On` de WordPress.
3. Ajoutez la ligne `define( 'PLACO_NO_HTACCESS', true );` dans `wp-config.php`, juste avant la ligne `/* That's all, stop editing! */` (ou « C'est tout, ne touchez pas à ce qui suit »), pour que ces règles ne reviennent pas.

Le site repasse alors entièrement par WordPress. Il est un peu plus lent, mais il fonctionne.
