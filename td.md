---
marp: true
paginate: true
size: 16:9
header: 'Web Services — TD 2 | U-AUBEN · Master MSI'
footer: 'Dr Lebian Wilfried NIKIEMA · lebianwill@gmail.com · +226 71 82 56 66'
style: |
  @import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700;900&family=JetBrains+Mono:wght@400;500&display=swap');
  :root {
    --navy:       #0B2D6B;
    --navy-lt:    #1A4A9F;
    --navy-dark:  #071A44;
    --red:        #C8102E;
    --red-lt:     #E63350;
    --red-pale:   rgba(200,16,46,0.07);
    --silver:     #E8EDF8;
    --white:      #FFFFFF;
    --bg:         #F6F8FF;
    --text:       #0D1B3E;
    --text-muted: #4A5980;
    --border:     #C5D0EC;
    --code-bg:    #ffffffff;
    --code-text:  #5e5e5eff;
    --success:    #0D7A55;
    --amber:      #D4860A;
  }
  section {
    font-family: 'Lato', 'Segoe UI', sans-serif;
    font-size: 26px;
    font-weight: 400;
    color: var(--text);
    background: var(--bg);
    padding: 48px 64px 60px 68px;
    border-left: 6px solid var(--navy);
    line-height: 1.6;
    position: relative;
  }
  section h1 {
    font-size: 1.9em;
    font-weight: 900;
    color: var(--navy);
    margin-bottom: 6px;
    line-height: 1.2;
    border-bottom: 4px solid var(--red);
    padding-bottom: 10px;
  }
  section h2 {
    font-size: 1.4em;
    font-weight: 700;
    color: var(--navy);
    margin-top: 18px;
    margin-bottom: 8px;
  }
  section h3 {
    font-size: 1.1em;
    font-weight: 700;
    color: var(--red);
    margin-top: 14px;
    margin-bottom: 6px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  section ul { padding-left: 1.6em; margin: 6px 0; }
  section ul li { margin-bottom: 12px; line-height: 1.55; }
  section ul li::marker { color: var(--red); font-weight: 700; }
  section ol li { margin-bottom: 12px; }
  section strong { color: var(--navy); font-weight: 700; }
  section em { color: var(--red); font-style: normal; font-weight: 600; }
  section blockquote {
    border-left: 5px solid var(--red);
    background: var(--red-pale);
    padding: 12px 20px;
    border-radius: 0 6px 6px 0;
    font-style: italic;
    color: var(--text);
    margin: 12px 0;
  }
  section table { font-size: 0.82em; width: 100%; border-collapse: collapse; }
  section th { background: var(--navy); color: var(--white); padding: 9px 14px; font-weight: 700; text-transform: uppercase; font-size: 0.88em; letter-spacing: 0.04em; }
  section td { padding: 8px 14px; border-bottom: 1px solid var(--border); }
  section tr:nth-child(even) td { background: rgba(11,45,107,0.04); }
  section code {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.8em;
    background: var(--silver);
    color: var(--red);
    padding: 2px 7px;
    border-radius: 4px;
    font-weight: 500;
  }
  section pre {
    background: var(--code-bg);
    color: var(--code-text);
    border-radius: 8px;
    border-left: 5px solid var(--red);
    padding: 18px 22px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.78em;
    line-height: 1.6;
  }
  section pre code { background: transparent; color: var(--code-text); padding: 0; font-size: 1em; }
  section header {
    font-family: 'Lato', sans-serif;
    font-size: 0.6em;
    color: var(--text-muted);
    border-bottom: 1px solid var(--border);
    padding-bottom: 4px;
    font-weight: 300;
    letter-spacing: 0.02em;
  }
  section footer {
    font-family: 'Lato', sans-serif;
    font-size: 0.6em;
    color: var(--text-muted);
    border-top: 2px solid var(--navy);
    padding-top: 4px;
    font-weight: 300;
  }
  /* ── COVER ─────────────────────────────── */
  section.cover {
    background: linear-gradient(140deg, var(--navy-dark) 0%, var(--navy) 45%, #0E3380 100%);
    color: var(--white);
    border-left: none;
    display: flex; flex-direction: column;
    justify-content: center; align-items: center;
    text-align: center; padding: 56px 72px;
  }
  section.cover h1 {
    color: var(--white); font-size: 2.3em; font-weight: 900;
    border-bottom: 4px solid var(--red); padding-bottom: 16px;
    margin-bottom: 12px; line-height: 1.15;
  }
  section.cover h2 {
    color: rgba(255,255,255,0.88); font-size: 1.3em; font-weight: 400;
    margin-top: 10px; margin-bottom: 28px; font-style: italic;
  }
  section.cover p { color: rgba(255,255,255,0.75); font-size: 0.88em; margin: 6px 0; }
  section.cover strong { color: #FFCCD4; font-weight: 700; }
  section.cover header { display: none; }
  section.cover footer { border-top-color: rgba(255,255,255,0.15); color: rgba(255,255,255,0.4); }
  section.cover img {
    background: #FFFFFF;
    padding: 12px 24px;
    border-radius: 12px;
    box-shadow: 0 4px 24px rgba(0,0,0,0.25);
    margin-bottom: 8px;
  }
  section.cover .badge {
    position: absolute; top: 0; right: 0;
    background: var(--red); color: var(--white);
    font-weight: 700; font-size: 0.78em; padding: 9px 28px;
    border-radius: 0 0 0 16px; letter-spacing: 0.1em; text-transform: uppercase;
  }
  /* ── SECTION SLIDE (rouge vif) ──────────── */
  section.section-slide {
    background: linear-gradient(135deg, var(--red) 0%, #770a1aff 60%, #7A0A1C 100%);
    color: var(--white); border-left: none;
    display: flex; flex-direction: column;
    justify-content: center; align-items: flex-start;
    padding: 60px 72px;
  }
  section.section-slide h1 {
    color: rgba(255,255,255,0.65); font-size: 1.1em; font-weight: 400;
    border-bottom: none; letter-spacing: 0.12em; text-transform: uppercase;
    margin-bottom: 4px;
  }
  section.section-slide h2 {
    color: var(--white); font-size: 2.1em; font-weight: 900;
    margin-top: 8px; line-height: 1.2;
  }
  section.section-slide p { color: rgba(255,255,255,0.65); margin-top: 18px; font-size: 0.92em; }
  section.section-slide::before {
    content: '';
    position: absolute; top: 0; left: 0;
    width: 8px; height: 100%;
    background: var(--navy);
  }
  section.section-slide header { display: none; }
  section.section-slide footer { border-top-color: rgba(255,255,255,0.2); color: rgba(255,255,255,0.4); }
  /* ── RECAP ──────────────────────────────── */
  section.recap {
    background: #EDF2FF;
    border-left: 7px solid var(--navy);
    border-top: 4px solid var(--red);
  }
  section.recap h2 { color: var(--navy); }
  /* ── HELPERS ────────────────────────────── */
  .highlight-box {
    background: rgba(11,45,107,0.06);
    border-left: 5px solid var(--navy);
    padding: 14px 20px; border-radius: 0 8px 8px 0;
    margin: 12px 0; font-size: 0.91em;
  }
  .warning-box {
    background: var(--red-pale);
    border-left: 5px solid var(--red);
    padding: 14px 20px; border-radius: 0 8px 8px 0;
    margin: 12px 0; font-size: 0.91em;
  }
  .note-box {
    background: rgba(11,45,107,0.04); border-left: 4px solid var(--navy-lt);
    padding: 10px 16px; border-radius: 0 8px 8px 0; font-size: 0.88em; margin: 10px 0;
  }
  .highlight { background: rgba(200,16,46,0.12); padding: 2px 6px; border-radius: 4px; font-weight: 700; color: var(--navy); }
  .columns { display: flex; gap: 20px; }
  .col { flex: 1; min-width: 0; }
  .col pre { font-size: 0.72em; }
  .lang-tag { font-size: 0.7em; font-weight: 700; color: var(--red); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 4px; }
---



<!-- _class: cover -->
<!-- _paginate: false -->

<div class="badge">TD 2</div>

![width:300px](logo.png)

# Atelier pratique

## Conception d'une API REST — Plateforme académique Aube Nouvelle

**Dr Lebian Wilfried NIKIEMA**
*PhD en Informatique Médicale et SI en Santé*

Université Aube Nouvelle — Campus de Bobo-Dioulasso · Web Services — Séance 1/3

---

## Contexte de l'atelier

La direction du SI de l'**Université Aube Nouvelle** vous mandate pour concevoir l'API REST de la plateforme académique numérique.

**Modules à exposer via API :**
- Gestion des étudiants (CRUD)
- Inscriptions aux cours et UE
- Consultation et saisie des notes
- Paiement des frais de scolarité
- Notifications et alertes

---
**Consommateurs de l'API :**
- Application mobile étudiants (iOS/Android)
- Portail web enseignants
- Système de paiement Mobile Money (Orange, Moov)
- Système d'état civil externe (vérification identité)

---

<!-- _class: section-slide -->

# Exercice 1

## Conception des ressources et URIs

*15 minutes — groupes de 3-4*

---

## Consigne — Exercice 1

**Par groupe de 3-4, concevez :**

1. La liste des **ressources** et leur **URI** *(au moins 8 ressources distinctes)*
2. Pour chaque ressource, les **verbes HTTP** et les **codes de retour** attendus
3. Une **hiérarchie URI** logique pour les sous-ressources *(ex : notes d'un étudiant)*

**Format attendu :**

```
GET    /etudiants            → 200 (liste) ou 204 (vide)
POST   /etudiants            → 201 (créé), 400 (invalide)
GET    /etudiants/{id}       → 200 (trouvé), 404 (introuvable)
PUT    /etudiants/{id}       → 200 (mis à jour), 404
DELETE /etudiants/{id}       → 204 (supprimé), 404
GET    /etudiants/{id}/notes → 200 (notes de l'étudiant)
```

---

<!-- _class: section-slide -->

# Correction proposée

---

## Les 8 ressources identifiées

| # | Ressource | URI de base |
|---|---|---|
| 1 | Étudiants | `/etudiants` |
| 2 | Cours | `/cours` |
| 3 | Unités d'enseignement (UE) | `/ue` |
| 4 | Inscriptions | `/inscriptions` |
| 5 | Notes | `/notes` |
| 6 | Paiements / Frais | `/paiements` |
| 7 | Notifications | `/notifications` |
| 8 | Enseignants | `/enseignants` |

---

## Ressource — Étudiants

```
GET    /etudiants        → 200 (liste) ou 204 (vide)
POST   /etudiants        → 201 (créé), 400, 409 (matricule existant)
GET    /etudiants/{id}   → 200 (trouvé), 404
PUT    /etudiants/{id}   → 200 (mis à jour), 404, 400
PATCH  /etudiants/{id}   → 200 (mise à jour partielle), 404
DELETE /etudiants/{id}   → 204 (supprimé), 404
```

<div class="note-box">
Le <strong>409 Conflict</strong> est retourné si un étudiant avec le même matricule existe déjà — évite les doublons sans lever une erreur générique 400.
</div>

---

## Ressource — Cours

```
GET    /cours        → 200 (liste) ou 204 (vide)
POST   /cours        → 201 (créé), 400 (invalide)
GET    /cours/{id}   → 200 (trouvé), 404
PUT    /cours/{id}   → 200 (mis à jour), 404
DELETE /cours/{id}   → 204, 404, 409 (inscriptions actives)
```

<div class="warning-box">
⚠️ Le <strong>409 Conflict</strong> sur le DELETE protège l'intégrité des données : on ne supprime pas un cours qui a des étudiants inscrits actifs. Il faudra d'abord désinscrire ou archiver.
</div>

---

## Ressource — Unités d'enseignement (UE)

```
GET    /ue              → 200 (liste) ou 204 (vide)
POST   /ue              → 201 (créé), 400 (invalide)
GET    /ue/{id}         → 200 (trouvé), 404
PUT    /ue/{id}         → 200 (mis à jour), 404
DELETE /ue/{id}         → 204 (supprimé), 404
GET    /ue/{id}/cours   → 200 (cours composant l'UE)
```

<div class="highlight-box">
La sous-ressource <code>/ue/{id}/cours</code> expose les cours qui composent une UE — relation de composition logique, pas un CRUD séparé.
</div>

---

## Ressource — Inscriptions

*(sous-ressource de l'étudiant)*

```
GET    /etudiants/{id}/inscriptions
                        → 200 (liste), 404 (étudiant introuvable)
POST   /etudiants/{id}/inscriptions
                        → 201 (créée), 400, 404, 409 (déjà inscrit)
GET    /etudiants/{id}/inscriptions/{insId}  → 200, 404
DELETE /etudiants/{id}/inscriptions/{insId}  → 204, 404
```

Vue alternative côté cours :
```
GET /cours/{id}/inscriptions  → 200 (liste des étudiants inscrits au cours)
```

---

## Ressource — Notes

*(sous-ressource hiérarchique de l'étudiant)*

```
GET    /etudiants/{id}/notes            → 200 (notes), 404
GET    /etudiants/{id}/notes/{ueId}     → 200 (note pour une UE), 404
POST   /etudiants/{id}/notes            → 201, 400, 403 (rôle enseignant requis)
PUT    /etudiants/{id}/notes/{noteId}   → 200 (note corrigée), 404, 403
DELETE /etudiants/{id}/notes/{noteId}   → 204, 404, 403
```

<div class="note-box">
Le <strong>403 Forbidden</strong> (et non 401) est utilisé ici : l'utilisateur est authentifié, mais son rôle (étudiant) ne lui confère pas le droit d'écriture sur les notes.
</div>

---

## Ressource — Paiements / Frais de scolarité

```
GET    /etudiants/{id}/paiements   → 200 (historique), 404
POST   /etudiants/{id}/paiements   → 201, 400,
                                     402 (paiement refusé),
                                     502 (échec passerelle Mobile Money)
GET    /paiements/{id}             → 200 (détail transaction), 404
GET    /paiements/{id}/statut      → 200 (en attente / validé / échoué)
```

<div class="highlight-box">
<strong>402 Payment Required</strong> : le paiement a été tenté mais refusé (solde insuffisant). <strong>502 Bad Gateway</strong> : la passerelle Mobile Money (Orange, Moov) n'a pas répondu — erreur d'infrastructure externe, pas une erreur client.
</div>

---

## Ressource — Notifications

```
GET    /etudiants/{id}/notifications  → 200 (liste) ou 204, 404
GET    /notifications/{id}            → 200, 404
PUT    /notifications/{id}            → 200 (marquée comme lue), 404
DELETE /notifications/{id}            → 204, 404
```

<div class="note-box">
On utilise <strong>PUT</strong> (et non PATCH) pour marquer une notification comme lue : l'opération est idempotente — appeler PUT plusieurs fois produit le même résultat (notification toujours lue).
</div>

---

## Ressource — Enseignants

```
GET    /enseignants               → 200 (liste) ou 204
POST   /enseignants               → 201, 400
GET    /enseignants/{id}          → 200, 404
GET    /enseignants/{id}/cours    → 200 (cours assurés par l'enseignant)
```

---

## Hiérarchie logique des sous-ressources

```
/etudiants
   └── /etudiants/{id}
          ├── /inscriptions  └── /inscriptions/{insId}
          ├── /notes         └── /notes/{noteId}
          ├── /paiements     └── /paiements/{id}/statut
          └── /notifications └── /notifications/{id}

/cours       └── /cours/{id}       └── /cours/{id}/inscriptions
/ue          └── /ue/{id}          └── /ue/{id}/cours
/enseignants └── /enseignants/{id} └── /enseignants/{id}/cours
```

<div class="highlight-box">
Les sous-ressources (<code>/etudiants/{id}/notes</code>) expriment la <strong>dépendance de contexte</strong> : une note n'existe que par rapport à un étudiant. Les ressources racines (<code>/paiements/{id}</code>) permettent l'accès direct quand l'ID est connu.
</div>

---

<!-- _class: recap -->

## Justification des choix de conception

- **Noms au pluriel, jamais de verbes** dans les URIs (`/etudiants`, pas `/getEtudiants`)
- **Notes et inscriptions rattachées à l'étudiant** : elles n'ont de sens que dans son contexte
- **403 sur la saisie des notes** : distinction des rôles étudiant (lecture) / enseignant (écriture)
- **402 et 502 sur les paiements** : sémantique précise — refus métier vs défaillance infrastructure
- **409 sur la création d'inscription** : empêche une double inscription au même cours
- **PUT idempotent pour les notifications** : marquer comme lu est une opération sans effet secondaire répété

### Règle d'or REST

> Le code HTTP doit **toujours** refléter la réalité de ce qui s'est passé. Retourner `200 OK` avec un corps `{"success": false}` est une violation de la sémantique REST.

---

<!-- _class: cover -->
<!-- _paginate: false -->

# Questions & Discussion

**Dr Lebian Wilfried NIKIEMA**
*PhD en Informatique Médicale et SI en Santé*

Université Aube Nouvelle — Bobo-Dioulasso
Master Management des Systèmes d'Information