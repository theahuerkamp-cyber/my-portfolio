(function () {
  "use strict";

  var EMAIL = "thea.huerkamp@icloud.com";
  var APP = "https://apps.apple.com/de/app/flowflat/id6821687396";
  var HAT_ICONS = ["🎨", "🧭", "🤝", "🌍", "💬", "🤖"];
  var HOBBY_ICONS = ["⛷️", "🏐", "🥊", "✈️", "🏎️", "🪵"];

  /* ------------------------------------------------------------------
     TRANSLATIONS (edit the texts here)
  ------------------------------------------------------------------ */
  var T = {
    en: {
      s: {
        title: "Thea Hürkamp · Business & Economics Student",
        desc: "Portfolio of Thea Hürkamp: Business & Economics student, founder of the iOS app FlowFlat, currently on Erasmus+ in Riga.",
        nav_about: "About", nav_ff: "FlowFlat", nav_world: "World", nav_studies: "Studies", nav_work: "Experience", nav_play: "Play", nav_contact: "Contact",
        copy: "Copy email", copied: "Copied!",
        hero_title: "I study business, build apps and feel at home in new places.",
        hero_sub: "Business & Economics student at FAU Erlangen-Nürnberg, currently on Erasmus+ in Riga. Founder of the iOS app FlowFlat.",
        cta_app: "See FlowFlat", cta_hello: "Say hello",
        sticker: "Hi, I’m Thea", place: "Currently in Riga",
        photo_alt: "Portrait of Thea Hürkamp in front of a city skyline at sunset",
        about_h: "That’s me. Here’s how I work.",
        about_p: "I’m Thea Hürkamp. I like ideas that turn into real things: an app in the App Store, a daily sports programme for guests from all over the world, an AI agent built in a team under time pressure. I’m looking for roles in brand management, marketing and startups, where business thinking and creativity meet.",
        hats_h: "What I bring to a team",
        ff_tag: "Featured project", ff_h: "FlowFlat, my iOS app for shared flats.",
        ff_p: "I founded FlowFlat and was responsible for the idea, research, design, launch and marketing. I built it with AI-assisted coding. It’s live in the App Store.",
        ff_btn: "View in the App Store", ff_hint: "Tap the phone for the next step",
        world_h: "Three countries so far.", world_p: "Click through the places that shaped my path.", langs_h: "Languages",
        studies_h: "Studying business, learning by doing.",
        work_h: "Experience and projects.", exp_h: "Experience", proj_h: "Projects",
        play_h: "Everything in its place. Mostly.", play_p: "What I do outside of work. Drag things around, or tidy up.",
        tidy: "Tidy up", mess: "Make a mess",
        contact_h: "Let’s talk.", contact_p: "I’m looking for opportunities in brand management, marketing and startups. Email is the easiest way to reach me.",
        contact_mail: "Write an email", contact_app: "FlowFlat in the App Store",
        footer: "© 2026 Thea Hürkamp", top: "Back to top"
      },
      hats: [
        ["Creativity", "I shaped the idea and the design of FlowFlat myself."],
        ["Project management", "I took FlowFlat from idea and research through design to launch and marketing."],
        ["Team collaboration", "At the GDG Riga hackathon I built an AI agent in a team under time pressure. In Agadir I worked in a multicultural, fast-paced team."],
        ["Intercultural communication", "I’ve lived, worked or studied in Germany, Morocco and Latvia, with guests, colleagues and fellow students from many countries."],
        ["Customer service", "Daily guest contact at Robinson Agadir and customer conversations at Wurzelsepp in Nürnberg."],
        ["App development with AI tools", "I build with AI-assisted coding and worked with Google ADK and Gemini at the hackathon."]
      ],
      stages: [
        ["Idea", "The starting point: an idea for an app that makes shared flats easier."],
        ["Research", "Finding out what people living in shared flats actually need."],
        ["Design", "Shaping how the app looks and feels."],
        ["Launch", "Publishing FlowFlat in the App Store."],
        ["Marketing", "Getting the word out and reaching the first users."]
      ],
      stops: [
        ["Rheinberg", "2016 – 2022", "School years at the Amplonius-Gymnasium, with an advanced course in English and the German university entrance qualification."],
        ["Agadir", "09/2022 – 07/2023", "Sports & Entertainment Team Member at Robinson in Morocco. I planned and hosted daily sports activities for international guests in a multicultural, fast-paced team."],
        ["Deggendorf", "10/2023 – 06/2024", "Started a Bachelor in Physician Assistant at the Deggendorf Institute of Technology and changed direction after two semesters."],
        ["Nürnberg", "10/2024 – present", "Bachelor in Business and Economics at FAU Erlangen-Nürnberg. From 11/2025 to 07/2026 I also worked at Wurzelsepp."],
        ["Riga", "09/2026 – present", "Erasmus+ semester at Riga Technical University, with courses in Business Planning, Startup Development and Enterprise Management. This is also where the GDG Riga hackathon took place."]
      ],
      langs: [["German", "Native"], ["English", "Fluent (C1)"], ["French", "Elementary (B1)"]],
      studies: [
        { t: "Bachelor in Business and Economics", org: "Friedrich-Alexander-University Erlangen-Nürnberg", w: "10/2024 – present", i: ["Currently in the 5th semester", "Focus: business administration", "Completed practical courses in MS Excel and PowerPoint"], big: true },
        { t: "Erasmus+ exchange semester", org: "Riga Technical University", w: "09/2026 – present", i: ["Business Planning, Startup Development, Enterprise Management", "Studying in an international environment"] },
        { t: "Bachelor in Physician Assistant", org: "Deggendorf Institute of Technology", w: "10/2023 – 06/2024", i: ["Changed direction after two semesters to study Business and Economics"] },
        { t: "High school diploma", org: "Amplonius-Gymnasium Rheinberg", w: "2016 – 2022", i: ["German university entrance qualification", "Advanced course in English"] }
      ],
      exp: [
        { t: "Sales Assistant & Online Shipping", org: "Wurzelsepp, Nürnberg", w: "11/2025 – 07/2026", i: ["Processed online orders: picking, packing and shipping parcels", "Talked with customers", "Managed stock levels of the warehouse"] },
        { t: "Sports & Entertainment Team Member", org: "Robinson, Agadir (Morocco)", w: "09/2022 – 07/2023", i: ["Planned and hosted daily sports activities for international guests", "Worked in a multicultural, fast-paced team with constant guest contact"] }
      ],
      proj: [
        { pill: "iOS app", t: "FlowFlat", org: "iOS app for shared flats", i: ["Founder. Idea, research, design, launch and marketing, built with AI-assisted coding. Live in the App Store."], link: APP, cta: "Open in the App Store" },
        { pill: "AI agent", t: "Google Developer Groups Riga Hackathon 2026", org: "AI agent", i: ["Developed an AI agent in a team under time pressure, working with Google ADK and Gemini."] }
      ],
      hobbies: ["Skiing", "Beach volleyball", "Boxing & kickboxing", "Travelling", "F1 races & DTM", "Woodworking projects"]
    },

    de: {
      s: {
        title: "Thea Hürkamp · Studentin der Wirtschaftswissenschaften",
        desc: "Portfolio von Thea Hürkamp: Studentin der Wirtschaftswissenschaften, Gründerin der iOS-App FlowFlat, aktuell im Erasmus+-Semester in Riga.",
        nav_about: "Über mich", nav_ff: "FlowFlat", nav_world: "Welt", nav_studies: "Studium", nav_work: "Erfahrung", nav_play: "Freizeit", nav_contact: "Kontakt",
        copy: "E-Mail kopieren", copied: "Kopiert!",
        hero_title: "Ich studiere Wirtschaft, baue Apps und fühle mich in neuen Ländern schnell zuhause.",
        hero_sub: "Studentin der Wirtschaftswissenschaften an der FAU Erlangen-Nürnberg, aktuell im Erasmus+-Semester in Riga. Gründerin der iOS-App FlowFlat.",
        cta_app: "FlowFlat ansehen", cta_hello: "Hallo sagen",
        sticker: "Hi, ich bin Thea", place: "Gerade in Riga",
        photo_alt: "Porträt von Thea Hürkamp vor einer Skyline im Sonnenuntergang",
        about_h: "Das bin ich. So arbeite ich.",
        about_p: "Ich bin Thea Hürkamp. Ich mag Ideen, die zu echten Dingen werden: eine App im App Store, ein tägliches Sportprogramm für Gäste aus aller Welt, ein KI-Agent, den ich im Team unter Zeitdruck gebaut habe. Ich suche Einstiegsmöglichkeiten in Brand Management, Marketing und Startups, dort, wo wirtschaftliches Denken und Kreativität zusammenkommen.",
        hats_h: "Das bringe ich in ein Team mit",
        ff_tag: "Hauptprojekt", ff_h: "FlowFlat, meine iOS-App für WGs.",
        ff_p: "Ich habe FlowFlat gegründet und war für Idee, Recherche, Design, Launch und Marketing verantwortlich. Entwickelt habe ich die App mit KI-gestütztem Coding. Sie ist im App Store verfügbar.",
        ff_btn: "Im App Store ansehen", ff_hint: "Tippe aufs Handy für den nächsten Schritt",
        world_h: "Bisher drei Länder.", world_p: "Klick dich durch die Stationen, die meinen Weg geprägt haben.", langs_h: "Sprachen",
        studies_h: "Wirtschaft studieren, durch Machen lernen.",
        work_h: "Erfahrung und Projekte.", exp_h: "Erfahrung", proj_h: "Projekte",
        play_h: "Alles an seinem Platz. Meistens.", play_p: "Was ich neben der Arbeit mache. Zieh die Sachen herum oder räum auf.",
        tidy: "Aufräumen", mess: "Chaos machen",
        contact_h: "Lass uns reden.", contact_p: "Ich suche Möglichkeiten in Brand Management, Marketing und Startups. Am einfachsten erreichst du mich per E-Mail.",
        contact_mail: "E-Mail schreiben", contact_app: "FlowFlat im App Store",
        footer: "© 2026 Thea Hürkamp", top: "Nach oben"
      },
      hats: [
        ["Kreativität", "Idee und Design von FlowFlat habe ich selbst entwickelt."],
        ["Projektmanagement", "Ich habe FlowFlat von der Idee über Recherche und Design bis zu Launch und Marketing begleitet."],
        ["Teamarbeit", "Beim GDG-Riga-Hackathon habe ich im Team unter Zeitdruck einen KI-Agenten gebaut. In Agadir habe ich in einem multikulturellen, schnellen Team gearbeitet."],
        ["Interkulturelle Kommunikation", "Ich habe in Deutschland, Marokko und Lettland gelebt, gearbeitet oder studiert, mit Gästen, Kolleginnen, Kollegen und Studierenden aus vielen Ländern."],
        ["Kundenservice", "Täglicher Gästekontakt bei Robinson Agadir und Kundengespräche bei Wurzelsepp in Nürnberg."],
        ["App-Entwicklung mit KI-Tools", "Ich entwickle mit KI-gestütztem Coding und habe beim Hackathon mit Google ADK und Gemini gearbeitet."]
      ],
      stages: [
        ["Idee", "Der Ausgangspunkt: eine Idee für eine App, die das Leben in der WG leichter macht."],
        ["Recherche", "Herausfinden, was Menschen in WGs wirklich brauchen."],
        ["Design", "Gestalten, wie die App aussieht und sich anfühlt."],
        ["Launch", "FlowFlat im App Store veröffentlichen."],
        ["Marketing", "Bekannt machen und die ersten Nutzerinnen und Nutzer erreichen."]
      ],
      stops: [
        ["Rheinberg", "2016 – 2022", "Schulzeit am Amplonius-Gymnasium, mit Leistungskurs Englisch und Abitur."],
        ["Agadir", "09/2022 – 07/2023", "Sports & Entertainment Team Member bei Robinson in Marokko. Ich habe täglich Sportaktivitäten für internationale Gäste geplant und geleitet, in einem multikulturellen, schnellen Team."],
        ["Deggendorf", "10/2023 – 06/2024", "Bachelor Physician Assistant an der Technischen Hochschule Deggendorf begonnen und nach zwei Semestern die Richtung gewechselt."],
        ["Nürnberg", "10/2024 – heute", "Bachelor Wirtschaftswissenschaften an der FAU Erlangen-Nürnberg. Von 11/2025 bis 07/2026 habe ich außerdem bei Wurzelsepp gearbeitet."],
        ["Riga", "09/2026 – heute", "Erasmus+-Semester an der Riga Technical University mit Kursen in Business Planning, Startup Development und Enterprise Management. Hier fand auch der GDG-Riga-Hackathon statt."]
      ],
      langs: [["Deutsch", "Muttersprache"], ["Englisch", "Fließend (C1)"], ["Französisch", "Grundkenntnisse (B1)"]],
      studies: [
        { t: "Bachelor Wirtschaftswissenschaften", org: "Friedrich-Alexander-Universität Erlangen-Nürnberg", w: "10/2024 – heute", i: ["Aktuell im 5. Semester", "Schwerpunkt: Betriebswirtschaftslehre", "PC-Praktika in MS Excel und PowerPoint abgeschlossen"], big: true },
        { t: "Erasmus+-Austauschsemester", org: "Riga Technical University", w: "09/2026 – heute", i: ["Business Planning, Startup Development, Enterprise Management", "Studium in einem internationalen Umfeld"] },
        { t: "Bachelor Physician Assistant", org: "Technische Hochschule Deggendorf", w: "10/2023 – 06/2024", i: ["Nach zwei Semestern die Richtung gewechselt, hin zu den Wirtschaftswissenschaften"] },
        { t: "Abitur", org: "Amplonius-Gymnasium Rheinberg", w: "2016 – 2022", i: ["Allgemeine Hochschulreife", "Leistungskurs Englisch"] }
      ],
      exp: [
        { t: "Verkaufsassistenz & Online-Versand", org: "Wurzelsepp, Nürnberg", w: "11/2025 – 07/2026", i: ["Online-Bestellungen bearbeitet: kommissioniert, verpackt und versendet", "Kundengespräche geführt", "Lagerbestände verwaltet"] },
        { t: "Sports & Entertainment Team Member", org: "Robinson, Agadir (Marokko)", w: "09/2022 – 07/2023", i: ["Tägliche Sportaktivitäten für internationale Gäste geplant und geleitet", "In einem multikulturellen, schnellen Team mit ständigem Gästekontakt gearbeitet"] }
      ],
      proj: [
        { pill: "iOS-App", t: "FlowFlat", org: "iOS-App für WGs", i: ["Gründerin. Idee, Recherche, Design, Launch und Marketing, entwickelt mit KI-gestütztem Coding. Im App Store verfügbar."], link: APP, cta: "Im App Store öffnen" },
        { pill: "KI-Agent", t: "Google Developer Groups Riga Hackathon 2026", org: "KI-Agent", i: ["Im Team unter Zeitdruck einen KI-Agenten entwickelt, mit Google ADK und Gemini."] }
      ],
      hobbies: ["Skifahren", "Beachvolleyball", "Boxen & Kickboxen", "Reisen", "F1-Rennen & DTM", "Holzarbeiten"]
    },

    fr: {
      s: {
        title: "Thea Hürkamp · Étudiante en économie et gestion",
        desc: "Portfolio de Thea Hürkamp : étudiante en économie et gestion, fondatrice de l’application iOS FlowFlat, actuellement en semestre Erasmus+ à Riga.",
        nav_about: "À propos", nav_ff: "FlowFlat", nav_world: "Monde", nav_studies: "Études", nav_work: "Expérience", nav_play: "Loisirs", nav_contact: "Contact",
        copy: "Copier l’e-mail", copied: "Copié !",
        hero_title: "J’étudie l’économie, je crée des applications et je me sens vite chez moi partout.",
        hero_sub: "Étudiante en économie et gestion à la FAU Erlangen-Nürnberg, actuellement en semestre Erasmus+ à Riga. Fondatrice de l’application iOS FlowFlat.",
        cta_app: "Découvrir FlowFlat", cta_hello: "Me dire bonjour",
        sticker: "Salut, moi c’est Thea", place: "Actuellement à Riga",
        photo_alt: "Portrait de Thea Hürkamp devant une ligne d’horizon de ville au coucher du soleil",
        about_h: "Voilà qui je suis. Voilà comment je travaille.",
        about_p: "Je m’appelle Thea Hürkamp. J’aime les idées qui deviennent des choses concrètes : une application sur l’App Store, un programme sportif quotidien pour des clients du monde entier, un agent d’IA créé en équipe sous pression. Je cherche des postes en brand management, marketing et startups, là où la réflexion business rencontre la créativité.",
        hats_h: "Ce que j’apporte à une équipe",
        ff_tag: "Projet phare", ff_h: "FlowFlat, mon application iOS pour les colocations.",
        ff_p: "J’ai fondé FlowFlat et j’ai été responsable de l’idée, de la recherche, du design, du lancement et du marketing. Je l’ai développée avec du codage assisté par IA. Elle est disponible sur l’App Store.",
        ff_btn: "Voir sur l’App Store", ff_hint: "Touche le téléphone pour l’étape suivante",
        world_h: "Trois pays jusqu’ici.", world_p: "Clique sur les étapes qui ont marqué mon parcours.", langs_h: "Langues",
        studies_h: "Étudier l’économie, apprendre en faisant.",
        work_h: "Expérience et projets.", exp_h: "Expérience", proj_h: "Projets",
        play_h: "Tout à sa place. Ou presque.", play_p: "Ce que j’aime faire en dehors du travail. Déplace les objets ou range tout.",
        tidy: "Ranger", mess: "Mettre le bazar",
        contact_h: "Parlons-en.", contact_p: "Je cherche des opportunités en brand management, marketing et startups. Le plus simple pour me joindre : l’e-mail.",
        contact_mail: "Écrire un e-mail", contact_app: "FlowFlat sur l’App Store",
        footer: "© 2026 Thea Hürkamp", top: "Haut de page"
      },
      hats: [
        ["Créativité", "J’ai moi-même conçu l’idée et le design de FlowFlat."],
        ["Gestion de projet", "J’ai mené FlowFlat de l’idée et de la recherche jusqu’au design, au lancement et au marketing."],
        ["Travail d’équipe", "Au hackathon GDG Riga, j’ai développé un agent d’IA en équipe sous pression. À Agadir, j’ai travaillé dans une équipe multiculturelle au rythme soutenu."],
        ["Communication interculturelle", "J’ai vécu, travaillé ou étudié en Allemagne, au Maroc et en Lettonie, avec des clients, des collègues et des camarades de nombreux pays."],
        ["Service client", "Contact quotidien avec les clients chez Robinson Agadir et conversations avec la clientèle chez Wurzelsepp à Nürnberg."],
        ["Développement d’applications avec l’IA", "Je développe avec du codage assisté par IA et j’ai travaillé avec Google ADK et Gemini lors du hackathon."]
      ],
      stages: [
        ["Idée", "Le point de départ : une idée d’application pour faciliter la vie en colocation."],
        ["Recherche", "Comprendre ce dont les colocataires ont vraiment besoin."],
        ["Design", "Imaginer l’apparence et la sensation de l’application."],
        ["Lancement", "Publier FlowFlat sur l’App Store."],
        ["Marketing", "Faire connaître l’application et toucher les premiers utilisateurs."]
      ],
      stops: [
        ["Rheinberg", "2016 – 2022", "Années de lycée à l’Amplonius-Gymnasium, avec un cours approfondi d’anglais et le diplôme d’accès à l’enseignement supérieur allemand."],
        ["Agadir", "09/2022 – 07/2023", "Membre de l’équipe Sports & Entertainment chez Robinson au Maroc. J’ai organisé et animé chaque jour des activités sportives pour des clients internationaux, dans une équipe multiculturelle au rythme soutenu."],
        ["Deggendorf", "10/2023 – 06/2024", "Début d’une licence de Physician Assistant à l’Institut de technologie de Deggendorf, puis changement d’orientation après deux semestres."],
        ["Nürnberg", "10/2024 – aujourd’hui", "Licence en économie et gestion à la FAU Erlangen-Nürnberg. De 11/2025 à 07/2026, j’ai aussi travaillé chez Wurzelsepp."],
        ["Riga", "09/2026 – aujourd’hui", "Semestre Erasmus+ à l’Université technique de Riga avec des cours de Business Planning, Startup Development et Enterprise Management. C’est aussi là qu’a eu lieu le hackathon GDG Riga."]
      ],
      langs: [["Allemand", "Langue maternelle"], ["Anglais", "Courant (C1)"], ["Français", "Élémentaire (B1)"]],
      studies: [
        { t: "Licence en économie et gestion", org: "Friedrich-Alexander-Universität Erlangen-Nürnberg", w: "10/2024 – aujourd’hui", i: ["Actuellement en 5e semestre", "Spécialisation : gestion d’entreprise", "Travaux pratiques en MS Excel et PowerPoint validés"], big: true },
        { t: "Semestre d’échange Erasmus+", org: "Université technique de Riga", w: "09/2026 – aujourd’hui", i: ["Business Planning, Startup Development, Enterprise Management", "Études dans un environnement international"] },
        { t: "Licence Physician Assistant", org: "Institut de technologie de Deggendorf", w: "10/2023 – 06/2024", i: ["Changement d’orientation après deux semestres vers l’économie et gestion"] },
        { t: "Abitur (diplôme de fin d’études secondaires)", org: "Amplonius-Gymnasium Rheinberg", w: "2016 – 2022", i: ["Diplôme d’accès à l’enseignement supérieur allemand", "Cours approfondi d’anglais"] }
      ],
      exp: [
        { t: "Vendeuse & expédition en ligne", org: "Wurzelsepp, Nürnberg", w: "11/2025 – 07/2026", i: ["Traitement des commandes en ligne : préparation, emballage et expédition des colis", "Échanges avec les clients", "Gestion des stocks de l’entrepôt"] },
        { t: "Membre de l’équipe Sports & Entertainment", org: "Robinson, Agadir (Maroc)", w: "09/2022 – 07/2023", i: ["Organisation et animation d’activités sportives quotidiennes pour des clients internationaux", "Travail dans une équipe multiculturelle au rythme soutenu, avec un contact client constant"] }
      ],
      proj: [
        { pill: "App iOS", t: "FlowFlat", org: "Application iOS pour colocations", i: ["Fondatrice. Idée, recherche, design, lancement et marketing, développée avec du codage assisté par IA. Disponible sur l’App Store."], link: APP, cta: "Ouvrir sur l’App Store" },
        { pill: "Agent d’IA", t: "Google Developer Groups Riga Hackathon 2026", org: "Agent d’IA", i: ["Développement d’un agent d’IA en équipe sous pression, avec Google ADK et Gemini."] }
      ],
      hobbies: ["Ski", "Beach-volley", "Boxe & kickboxing", "Voyages", "Courses de F1 & DTM", "Travaux du bois"]
    }
  };

  /* ------------------------------------------------------------------
     STATE
  ------------------------------------------------------------------ */
  var lang = "en";
  var hatIdx = 0, stageIdx = 0, stopIdx = 4;

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }

  /* ------------------------------------------------------------------
     RENDER
  ------------------------------------------------------------------ */
  function applyStatic() {
    var s = T[lang].s;
    document.documentElement.lang = lang;
    document.title = s.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", s.desc);
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (n) {
      var k = n.getAttribute("data-i18n");
      if (s[k] != null) n.textContent = s[k];
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-alt]"), function (n) {
      var k = n.getAttribute("data-i18n-alt");
      if (s[k] != null) n.setAttribute("alt", s[k]);
    });
    $("phone").setAttribute("aria-label", s.ff_hint);
    Array.prototype.forEach.call(document.querySelectorAll(".lang button"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  function renderHats() {
    var wrap = $("hats");
    wrap.textContent = "";
    T[lang].hats.forEach(function (h, i) {
      var b = el("button", "hat");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === hatIdx ? "true" : "false");
      b.appendChild(el("span", null, HAT_ICONS[i]));
      b.appendChild(el("span", null, h[0]));
      b.addEventListener("click", function () { hatIdx = i; renderHats(); });
      wrap.appendChild(b);
    });
    $("hatCard").textContent = T[lang].hats[hatIdx][1];
  }

  function renderStages() {
    var wrap = $("stages");
    wrap.textContent = "";
    T[lang].stages.forEach(function (st, i) {
      var b = el("button", "stage" + (i < stageIdx ? " done" : ""), st[0]);
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === stageIdx ? "true" : "false");
      b.addEventListener("click", function () { stageIdx = i; renderStages(); });
      wrap.appendChild(b);
    });
    var cur = T[lang].stages[stageIdx];
    $("stageDesc").textContent = cur[1];
    $("phoneStage").textContent = cur[0];
  }

  function renderStops() {
    var wrap = $("stops");
    wrap.textContent = "";
    var data = T[lang].stops;
    data.forEach(function (st, i) {
      var b = el("button", "stop" + (i < stopIdx ? " passed" : ""));
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === stopIdx ? "true" : "false");
      b.appendChild(el("span", "dot"));
      b.appendChild(el("span", null, st[0]));
      b.addEventListener("click", function () { stopIdx = i; renderStops(); });
      wrap.appendChild(b);
    });
    $("progress").style.width = (stopIdx / (data.length - 1)) * 100 + "%";
    var card = $("stopCard");
    card.textContent = "";
    card.appendChild(el("p", "when", data[stopIdx][1]));
    card.appendChild(el("h3", null, data[stopIdx][0]));
    card.appendChild(el("p", null, data[stopIdx][2]));
  }

  function renderLangs() {
    var ul = $("langs");
    ul.textContent = "";
    T[lang].langs.forEach(function (l) {
      var li = el("li");
      li.appendChild(el("strong", null, l[0]));
      li.appendChild(el("span", null, l[1]));
      ul.appendChild(li);
    });
  }

  function cardNode(c, extra) {
    var d = el("article", "card" + (c.big ? " big-card" : "") + (extra ? " " + extra : ""));
    if (c.pill) d.appendChild(el("span", "pill", c.pill));
    d.appendChild(el("h3", null, c.t));
    d.appendChild(el("p", "org", c.org));
    if (c.w) d.appendChild(el("p", "when", c.w));
    var ul = el("ul");
    c.i.forEach(function (x) { ul.appendChild(el("li", null, x)); });
    d.appendChild(ul);
    if (c.link) {
      var a = el("a", "link", c.cta);
      a.href = c.link; a.target = "_blank"; a.rel = "noopener";
      d.appendChild(a);
    }
    return d;
  }

  function renderCards() {
    var g = $("studiesGrid"); g.textContent = "";
    T[lang].studies.forEach(function (c) { g.appendChild(cardNode(c)); });
    g = $("expGrid"); g.textContent = "";
    T[lang].exp.forEach(function (c) { g.appendChild(cardNode(c)); });
    g = $("projGrid"); g.textContent = "";
    T[lang].proj.forEach(function (c) { g.appendChild(cardNode(c, "project")); });
  }

  /* ------------------------------------------------------------------
     PLAY BOARD (drag, tidy, mess)
  ------------------------------------------------------------------ */
  var chips = [];
  var board = $("board");
  var mode = "tidy";

  function buildChips() {
    board.textContent = "";
    chips = [];
    T[lang].hobbies.forEach(function (label, i) {
      var c = el("div", "chip");
      c.appendChild(el("span", null, HOBBY_ICONS[i]));
      c.appendChild(el("span", null, label));
      c.dataset.x = "0"; c.dataset.y = "0"; c.dataset.r = "0";
      board.appendChild(c);
      chips.push(c);
      enableDrag(c);
    });
    layout(mode);
  }

  function place(c, x, y, r) {
    c.dataset.x = x; c.dataset.y = y; c.dataset.r = r;
    c.style.transform = "translate(" + x + "px," + y + "px) rotate(" + r + "deg)";
  }

  function layout(m) {
    mode = m;
    var W = board.clientWidth, H = board.clientHeight, pad = 22, gap = 12;
    var x = pad, y = pad, rowH = 0;
    chips.forEach(function (c) {
      var w = c.offsetWidth, h = c.offsetHeight;
      if (m === "tidy") {
        if (x + w > W - pad) { x = pad; y += rowH + gap; rowH = 0; }
        place(c, x, y, 0);
        x += w + gap;
        rowH = Math.max(rowH, h);
      } else {
        var rx = Math.round(Math.random() * Math.max(0, W - w));
        var ry = Math.round(Math.random() * Math.max(0, H - h));
        place(c, rx, ry, Math.round(Math.random() * 24 - 12));
      }
    });
  }

  function enableDrag(c) {
    var startX, startY, baseX, baseY;
    c.addEventListener("pointerdown", function (e) {
      c.setPointerCapture(e.pointerId);
      c.classList.add("dragging");
      startX = e.clientX; startY = e.clientY;
      baseX = parseFloat(c.dataset.x); baseY = parseFloat(c.dataset.y);
      c.dataset.r = "0";
      e.preventDefault();
    });
    c.addEventListener("pointermove", function (e) {
      if (!c.classList.contains("dragging")) return;
      var nx = baseX + e.clientX - startX;
      var ny = baseY + e.clientY - startY;
      nx = Math.min(Math.max(0, nx), board.clientWidth - c.offsetWidth);
      ny = Math.min(Math.max(0, ny), board.clientHeight - c.offsetHeight);
      place(c, nx, ny, 0);
    });
    function end() { c.classList.remove("dragging"); }
    c.addEventListener("pointerup", end);
    c.addEventListener("pointercancel", end);
  }

  /* ------------------------------------------------------------------
     COPY EMAIL
  ------------------------------------------------------------------ */
  function copyEmail(btn) {
    function done() {
      var s = T[lang].s;
      var old = s.copy;
      btn.textContent = s.copied;
      setTimeout(function () { btn.textContent = T[lang].s.copy; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = EMAIL; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) { /* ignore */ }
      document.body.removeChild(ta);
      done();
    }
  }

  /* ------------------------------------------------------------------
     LANGUAGE
  ------------------------------------------------------------------ */
  function setLang(l) {
    if (!T[l]) l = "en";
    lang = l;
    safeSet("lang", l);
    applyStatic();
    renderHats(); renderStages(); renderStops(); renderLangs(); renderCards();
    buildChips();
  }

  function detectLang() {
    var saved = safeGet("lang");
    if (saved && T[saved]) return saved;
    var n = (navigator.language || "en").slice(0, 2).toLowerCase();
    return T[n] ? n : "en";
  }

  /* ------------------------------------------------------------------
     INIT
  ------------------------------------------------------------------ */
  Array.prototype.forEach.call(document.querySelectorAll(".lang button"), function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  $("copyBtn").addEventListener("click", function () { copyEmail(this); });
  $("copyBtn2").addEventListener("click", function () { copyEmail(this); });
  $("tidyBtn").addEventListener("click", function () { layout("tidy"); });
  $("messBtn").addEventListener("click", function () { layout("mess"); });

  $("phone").addEventListener("click", function () {
    stageIdx = (stageIdx + 1) % T[lang].stages.length;
    renderStages();
  });
  // optional app screenshot: shown only if assets/flowflat-screenshot.png exists
  var shot = new Image();
  shot.alt = "";
  shot.onload = function () { document.querySelector(".phone .screen").appendChild(shot); };
  shot.src = "assets/flowflat-screenshot.png";

  // portrait tilt (only with a mouse, and not with reduced motion)
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
  var portrait = $("portrait"), tilt = $("tilt");
  if (!reduce && fine) {
    portrait.addEventListener("pointermove", function (e) {
      var r = portrait.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.setProperty("--ry", (px * 8).toFixed(2) + "deg");
      tilt.style.setProperty("--rx", (-py * 8).toFixed(2) + "deg");
    });
    portrait.addEventListener("pointerleave", function () {
      tilt.style.setProperty("--ry", "0deg");
      tilt.style.setProperty("--rx", "0deg");
    });
  }

  // nav highlight while scrolling
  var links = {};
  Array.prototype.forEach.call(document.querySelectorAll(".nav-links a"), function (a) {
    links[a.getAttribute("href").slice(1)] = a;
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); links[k].removeAttribute("aria-current"); });
          links[en.target.id].classList.add("active");
          links[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { layout(mode === "mess" ? "mess" : "tidy"); }, 150);
  });

  setLang(detectLang());
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { layout(mode); });
  }
})();
