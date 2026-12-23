# Style 3D du portfolio

**Pourquoi :** rendre le portfolio marquant pour les visiteurs et les recruteurs, sans gêner la lecture.

**Approches :** A, effets légers seuls (rapide mais courant) ; **B, une scène forte à l'accueil et du relief ailleurs (choisie)** ; C, site entièrement en 3D (lent sur mobile, infos difficiles à trouver).

## Ce qu'on construit
- **Accueil :** texte et boutons à gauche ; à droite, une mini-infrastructure 3D (conteneurs empilés, serveur, base de données, flux lumineux) qui suit doucement la souris.
- **Projets :** cartes inclinables, captures dans un écran d'ordinateur ou de téléphone. Sans capture : une illustration clairement différente.
- **Compétences :** un bloc 3D par catégorie, qui se soulève au survol.
- Expérience et Contact restent sobres.

## Contraintes
- Le texte et le bouton CV s'affichent avant la 3D, jamais après.
- Scène simplifiée sur mobile ; image fixe si WebGL est absent ou échoue.
- Aucune animation 3D avec `prefers-reduced-motion`.
- Même palette bleue et claire, mêmes textes, FR et EN.
- Rien n'est mis en ligne avant validation du rendu.
- Three.js et React Three Fiber, sans drei (poids).
