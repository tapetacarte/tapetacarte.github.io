# Tape ta carte – installation Netlify
Site existant, sans Cloudflare ni Python. Les commandes et rendez-vous sont dans Netlify Database, les fichiers dans Netlify Blobs privés (stockages test et réel séparés).

## Déployer sans l’IA Netlify
1. Créer un dépôt GitHub pour cette version, charger les fichiers et sous-dossiers de cette archive à la racine (pas le ZIP lui-même).
2. Sur le projet existant Tape ta carte de Netlify, connecter le dépôt GitHub dans Project configuration > Build & deploy > Continuous deployment. Branch main; dossier de publication public; fonctions netlify/functions. Netlify installe les dépendances et applique la migration. Ne pas modifier le domaine tapetacarte.fr avant validation.
3. Vérifier la détection des formulaires dans Forms et ajouter une notification e-mail sur le formulaire commande-payee vers atti.contactpro@gmail.com. Envoyer un test de formulaire pour vérifier la réception; l’e-mail contiendra un lien privé vers les fichiers, pas une pièce jointe. Ne traiter que les dossiers qui confirment un paiement.
4. Dans les variables d’environnement Netlify, ajouter les valeurs suivantes, scope Functions, sans jamais les écrire dans GitHub:
   TTC_MODE=test
   STRIPE_KEY=clé secrète Stripe de test
   STRIPE_WEBHOOK_SECRET=secret de signature de test Stripe
   EMAIL_NOTIFICATIONS_READY=true (uniquement après vérification de la notification)
   ORDER_EMAIL=atti.contactpro@gmail.com
   PUBLIC_ORIGIN=https://tape-ta-carte.netlify.app (à adapter au domaine réel lors de la mise en ligne)
   SHIPPING_CENTS=0 (livraison incluse, à confirmer)
   Alternative email: RESEND_KEY et MAIL_FROM (si domaine expéditeur validé).
5. Dans Stripe mode test, configurer webhook https://tape-ta-carte.netlify.app/api/stripe/webhook pour checkout.session.completed, checkout.session.expired, checkout.session.async_payment_succeeded. Copier son secret dans Netlify.
6. Redéployer. Tester les quatre formules, carte Google 35 €, abonnements et réservations en mode test; vérifier réception de la notification et télécharger les fichiers. Tester abandon du paiement, créneau concurrent et refus de la validation sans consentement. Ne pas publier les paiements réels avant réussite.
7. Une fois prêt, remplacer les secrets Stripe et le webhook par ceux de production, TTC_MODE=live, puis connecter le domaine. Ne jamais utiliser un lien de retour comme preuve de paiement.
   
Les exports sont générés en 300 DPI dans le navigateur; les dimensions et le consentement qualité sont vérifiés sur le serveur. Le repère QR fourni doit être remplacé par le véritable QR avant impression. Les essais annulés sont nettoyés après 24h. Les fichiers payés doivent être archivés selon les besoins et la politique de conservation des données. Netlify gratuit est plafonné par ses crédits; laisser auto-recharge désactivée. Les tests locaux utilisent des doubles simulés de Stripe, stockage et SQL; le déploiement et les services réels restent à valider.
