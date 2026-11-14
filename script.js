/* ==========================================================================
   1. SÉLECTEUR DE THÈME (SOMBRE / CLAIR) AVEC SAUVEGARDE AUTOMATIQUE
   ========================================================================== */
const themeToggleBtn = document.getElementById('theme-toggle');
const themeLabel = document.getElementById('theme-label');
const htmlEl = document.documentElement;

function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    if (themeLabel) {
        // Indique vers quel mode le bouton permet de basculer
        themeLabel.textContent = theme === 'dark' ? 'Mode clair' : 'Mode sombre';
    }
}

// Au chargement : récupère le choix enregistré ou utilise le mode sombre par défaut
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
applyTheme(savedTheme);

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const current = htmlEl.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
    });
}


/* ==========================================================================
   2. MENU MOBILE (POUR TÉLÉPHONE & TABLETTE)
   ========================================================================== */
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Ferme le menu automatiquement quand on clique sur un lien
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}


/* ==========================================================================
   3. EFFET SPOTLIGHT SUBTIL SUR LES CARTES (PC FIXE & PORTABLE)
   ========================================================================== */
document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
});


/* ==========================================================================
   4. FILTRAGE DES RÉALISATIONS (ENTREPRISE / E4 / E5 / SLAM)
   ========================================================================== */
function filterProjects(category, btnElement) {
    document.querySelectorAll('.filter-pill').forEach(btn => btn.classList.remove('active'));
    if (btnElement) {
        btnElement.classList.add('active');
    }

    document.querySelectorAll('.project-card').forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        if (category === 'all' || categories.includes(category)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}


/* ==========================================================================
   5. DONNÉES DES 7 DOSSIERS TECHNIQUES (VOLET LATÉRAL)
   ========================================================================== */
// 🔴 [À MODIFIER / COMPLÉTER] : Textes détaillés pour le jury et les recruteurs
// 🔗 [LIENS À REMPLACER] : Change 'docLink' par le nom de tes PDF ou dépôts GitHub
const projectsData = {
    prj1: {
        title: "Gouvernance du parc informatique & Cycle de vie des identités",
        badges: ["Entreprise • Renault", "Épreuve E4"],
        context: "Assurer la fiabilité de l'inventaire matériel et garantir que chaque collaborateur dispose strictement des accès et équipements correspondant à sa fonction au sein des établissements.",
        tasks: [
            "Tenue et mise à jour continue de la base de Gestion de Parc sous PSSoft et validation des réceptions administratives.",
            "Exécution des procédures d'Onboarding (préparation matériel, ouverture des droits) et d'Offboarding (révocation des accès, récupération des équipements) en lien avec la DSI.",
            "Réalisation de revues de cohérence régulières sur les habilitations aux différents SI métiers et les dotations matérielles."
        ],
        skills: [
            "Gérer le patrimoine informatique",
            "Répondre aux incidents et aux demandes d'assistance",
            "Respecter les règles de sécurité et d'habilitation"
        ],
        docLink: "doc_pssoft.pdf"
    },
    prj2: {
        title: "Campagne de masterisation de postes & Renouvellement mobile",
        badges: ["Entreprise • Renault", "Épreuve E4"],
        context: "Maintenir l'homogénéité, la sécurité et la performance des équipements mis à disposition des collaborateurs par le renouvellement structuré des postes fixes et de la flotte mobile.",
        tasks: [
            "Préparation et déploiement de masters standardisés sur les postes de travail.",
            "Coordination et exécution de la campagne de renouvellement des smartphones professionnels.",
            "Accompagnement des utilisateurs, transfert des données et mise à jour du référentiel de parc PSSoft."
        ],
        skills: [
            "Mettre à disposition des utilisateurs un service informatique",
            "Gérer le patrimoine informatique",
            "Accompagner les utilisateurs"
        ],
        docLink: "doc_masterisation.pdf"
    },
    prj3: {
        title: "Déploiement Active Directory, GPO & Service DHCP",
        badges: ["Environnement Lab / École", "Épreuves E4 & E5"],
        context: "Conception d'une infrastructure système centralisée permettant d'administrer les identités, d'appliquer des politiques de sécurité uniformes et d'automatiser la configuration réseau des clients.",
        tasks: [
            "Installation de Windows Server et promotion du serveur en Contrôleur de Domaine (AD DS).",
            "Modélisation de l'arborescence (Unités d'Organisation, groupes de sécurité et comptes utilisateurs).",
            "Déploiement de stratégies de groupe (GPO) et configuration du rôle DHCP (étendues, options et réservations)."
        ],
        skills: [
            "Administrer les systèmes et le réseau",
            "Concevoir une solution d'infrastructure réseau",
            "Sécuriser les accès et l'environnement utilisateur"
        ],
        docLink: "doc_ad_dhcp.pdf"
    },
    prj4: {
        title: "Segmentation VLAN & Routage dynamique OSPF",
        badges: ["Environnement Lab / École", "Épreuve E5"],
        context: "Cloisonnement logique des flux réseaux par départements métiers et mise en œuvre d'un routage dynamique capable d'adapter automatiquement les tables de routage.",
        tasks: [
            "Configuration des VLANs sur les commutateurs et paramétrage des liens d'agrégation Trunk (802.1Q).",
            "Implémentation du protocole de routage dynamique OSPF pour assurer l'interconnexion inter-VLAN.",
            "Validation de la convergence réseau, analyse des tables de routage et tests de connectivité."
        ],
        skills: [
            "Installer, tester et déployer une solution d'infrastructure réseau",
            "Exploiter, dépanner et superviser une infrastructure"
        ],
        docLink: "doc_ospf.pdf"
    },
    prj5: {
        title: "Filtrage périmétrique & Sécurisation réseau sous IPFire",
        badges: ["Environnement Lab / École", "Épreuve E5 Cyber"],
        context: "Protection d'un réseau local face aux flux externes non sollicités par le déploiement d'une passerelle pare-feu dédiée et la segmentation des zones d'exposition.",
        tasks: [
            "Installation et configuration de la distribution pare-feu IPFire (séparation des interfaces WAN et LAN).",
            "Élaboration des règles de filtrage réseau et configuration de la translation d'adresses (NAT).",
            "Exploitation des journaux d'événements (Logs) et vérification de l'étanchéité du périmètre."
        ],
        skills: [
            "Sécuriser les équipements et les usages",
            "Administrer les fonctionnalités de sécurité d'un réseau"
        ],
        docLink: "doc_ipfire.pdf"
    },
    prj6: {
        title: "Mise en place d'une plateforme ITSM & Ticketing sous GLPI",
        badges: ["Environnement Lab / École", "Épreuve E4"],
        context: "Déploiement d'une solution Open Source de gestion de parc et de centre de services, permettant un parallèle méthodologique avec l'outil PSSoft exploité en entreprise.",
        tasks: [
            "Installation de la pile serveur web / base de données et déploiement de l'application GLPI.",
            "Structuration du catalogue de services, des catégories d'incidents et des niveaux d'escalade (N1 / N2).",
            "Gestion du cycle de vie des tickets d'assistance et suivi de l'inventaire matériel."
        ],
        skills: [
            "Gérer le patrimoine informatique",
            "Répondre aux incidents et aux demandes d'assistance et d'évolution"
        ],
        docLink: "doc_glpi.pdf"
    },
    prj7: {
        title: "Conception & Hébergement d'une plateforme d'annonces web",
        badges: ["Projet Applicatif", "E4 • Polyvalence SLAM"],
        context: "Réalisation et mise en service d'une plateforme web dynamique d'annonces (inspirée du modèle Leboncoin), illustrant la maîtrise conjointe du développement applicatif et de l'hébergement serveur.",
        tasks: [
            "Intégration de l'interface responsive et des interactions côté client (HTML5, CSS3, JavaScript).",
            "Développement Back-End en PHP : gestion des sessions d'authentification, publication d'annonces et requêtes SQL.",
            "Mise en place du serveur web local (Apache / MySQL) et contrôle des données issues des formulaires."
        ],
        skills: [
            "Développer la présence en ligne de l'organisation",
            "Travailler en mode projet",
            "Mettre à disposition des utilisateurs un service informatique"
        ],
        docLink: "doc_leboncoin.pdf"
    }
};

const drawerOverlay = document.getElementById('drawer-overlay');

function openDrawer(projectId) {
    const data = projectsData[projectId];
    if (!data || !drawerOverlay) return;

    document.getElementById('drawer-title').textContent = data.title;
    document.getElementById('drawer-context').textContent = data.context;
    document.getElementById('drawer-doc-link').href = data.docLink;

    document.getElementById('drawer-badges').innerHTML = data.badges
        .map(b => `<span class="meta-pill meta-pill-subtle">${b}</span>`)
        .join('');

    document.getElementById('drawer-tasks').innerHTML = data.tasks
        .map(t => `<li>${t}</li>`)
        .join('');

    document.getElementById('drawer-skills').innerHTML = data.skills
        .map(s => `<span>${s}</span>`)
        .join('');

    drawerOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeDrawerDirect() {
    if (!drawerOverlay) return;
    drawerOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

function closeDrawer(event) {
    if (event.target.id === 'drawer-overlay') {
        closeDrawerDirect();
    }
}

// Fermeture du panneau avec la touche Échap du clavier
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeDrawerDirect();
    }
});