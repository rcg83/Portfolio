(function () {
  "use strict";

  var DEFAULT_ROUTE = "proyectos";

  var routes = {
    proyectos: {
      title: "Proyectos",
      render: renderProjects
    },
    "sobre-mi": {
      title: "Sobre mí",
      render: renderAbout
    }
  };

  var projects = [
    {
      number: "01",
      title: "PulpSurvival",
      description: "[Breve descripción del proyecto]",
      slug: "pulpsurvival",
      image: "assets/images/PulpSurvival.png"
    },
    {
      number: "02",
      title: "GrowRead",
      description: "[Breve descripción del proyecto]",
      slug: "growread",
      image: "assets/images/GrowRead.png"
    },
    {
      number: "03",
      title: "MyBoard",
      description: "[Breve descripción del proyecto]",
      slug: "myboard",
      image: "assets/images/MyBoard.png"
    },
    {
      number: "04",
      title: "BlackKing",
      description: "[Breve descripción del proyecto]",
      slug: "blackking",
      image: "assets/images/BlackKing.png"
    }
  ];

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderProjects() {
    var projectItems = projects
      .map(function (project) {
        return (
          '<article class="project-item">' +
            '<a class="project-link" href="#proyectos/' +
              escapeHtml(project.slug) +
            '" data-route="proyectos" data-slug="' +
              escapeHtml(project.slug) +
            '" aria-label="Ver proyecto: ' +
              escapeHtml(project.title) +
            '">' +
              '<div class="project-media">' +
                '<div class="project-placeholder" aria-hidden="true">' +
                  '<span class="project-index">' + escapeHtml(project.number) + "</span>" +
                "</div>" +
                (project.image
                  ? '<img class="project-image" src="' + escapeHtml(project.image) + '" alt="Portada de ' + escapeHtml(project.title) + '" loading="lazy">'
                  : "") +
                '<div class="project-overlay">' +
                  '<p class="project-overlay-title">' + escapeHtml(project.title) + "</p>" +
                  '<p class="project-overlay-text">' + escapeHtml(project.description) + "</p>" +
                "</div>" +
              "</div>" +
            "</a>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<div class="page page-work">' +
        '<section class="projects" aria-label="Proyectos">' +
          '<div class="project-list">' +
            projectItems +
          "</div>" +
        "</section>" +
      "</div>"
    );
  }

    function renderAbout() {
    return (
      '<div class="page page-about">' +
        '<section class="about-intro" aria-labelledby="about-title">' +
          '<h1 id="about-title" class="page-title">Hola, soy Ramón Céspedes.</h1>' +
        "</section>" +
        '<div class="about-layout">' +
          '<figure class="portrait">' +
            '<div class="portrait-media">' +
              '<div class="portrait-placeholder" role="img" aria-label="Retrato pendiente">' +
                "<span>Fotografía</span>" +
              "</div>" +
            "</div>" +
            '<figcaption class="portrait-caption">Ramón Céspedes - [Ciudad / Ubicación]</figcaption>' +
          "</figure>" +
          '<div class="about-body">' +
            '<p class="lead">Me dedico al diseño de interfaces y a mejorar la experiencia de usuario.</p>' +
            '<div class="about-text">' +
              "<p>Me gusta huir de lo genérico y buscar soluciones visuales que encuentren el equilibrio entre estética y funcionalidad. Busco que cada decisión de diseño tenga sentido dentro del producto y que exista coherencia entre lo que ofrece y cómo se presenta.</p>" +
              "<p>Me gusta ir un poco más allá, aportando ese punto de personalidad que hace que cada diseño sea reconocible y diferente.</p>" +
              "<p>Me motiva enfrentarme a nuevos retos de diseño, probar diferentes enfoques y seguir aprendiendo.</p>" +
            "</div>" +
            '<dl class="details">' +
              '<dt class="detail-label">Ubicación</dt>' +
              '<dd class="detail-value">[Ciudad, País]</dd>' +
              '<dt class="detail-label">Enfoque</dt>' +
              '<dd class="detail-value">Diseño UI / UX</dd>' +
              '<dt class="detail-label">Contacto</dt>' +
              '<dd class="detail-value"><a href="mailto:tu@email.com">tu@email.com</a></dd>' +
            "</dl>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function parseHash(hash) {
    var clean = (hash || "").replace(/^#\/?/, "").trim();
    var parts = clean.split("/").filter(Boolean);
    var name = parts[0] || DEFAULT_ROUTE;
    var slug = parts[1] || null;
    return { name: name, slug: slug };
  }

  function getRoute() {
    var parsed = parseHash(window.location.hash);
    if (!routes[parsed.name]) {
      return { name: DEFAULT_ROUTE, slug: null, known: false };
    }
    return { name: parsed.name, slug: parsed.slug, known: true };
  }

  function setActiveNav(routeName) {
    var links = document.querySelectorAll(".site-nav .nav-link[data-route]");
    links.forEach(function (link) {
      var isActive = link.getAttribute("data-route") === routeName;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateTitle(route) {
    var base = "Ramón Céspedes";
    var routeConfig = routes[route.name];
    document.title = routeConfig ? base + " — " + routeConfig.title : base;
  }

  function renderRoute() {
    var app = document.getElementById("app");
    if (!app) return;

    var route = getRoute();

    if (!route.known) {
      window.location.hash = "#" + DEFAULT_ROUTE;
      return;
    }

    var routeConfig = routes[route.name];
    var html = routeConfig.render(route.slug);

    app.classList.add("is-leaving");

    window.setTimeout(function () {
      app.innerHTML = html;
      app.classList.remove("is-leaving");
      setActiveNav(route.name);
      updateTitle(route);
      app.focus({ preventScroll: false });
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, 120);
  }

  function handleHashChange() {
    renderRoute();
  }

  function handleDocumentClick(event) {
    var projectLink = event.target.closest(".project-link[data-slug]");

    if (projectLink) {
      var isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
      if (isTouch) {
        if (!projectLink.classList.contains("is-touch-open")) {
          event.preventDefault();
          var openLinks = document.querySelectorAll(".project-link.is-touch-open");
          openLinks.forEach(function (openLink) {
            openLink.classList.remove("is-touch-open");
          });
          projectLink.classList.add("is-touch-open");
          return;
        }
        return;
      }
    } else {
      var openLinks = document.querySelectorAll(".project-link.is-touch-open");
      openLinks.forEach(function (openLink) {
        openLink.classList.remove("is-touch-open");
      });
    }

    var link = event.target.closest("a[data-route]");
    if (!link) return;

    var routeName = link.getAttribute("data-route");
    var slug = link.getAttribute("data-slug");
    if (!routes[routeName]) return;

    if (slug) {
      event.preventDefault();
      if (window.location.hash !== "#proyectos") {
        window.location.hash = "#proyectos";
      }
      return;
    }
  }

  function setupMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.querySelector(".site-nav");
    if (!toggle || !nav) return;

    function openMenu() {
      toggle.classList.add("is-open");
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Cerrar menú");
      document.body.classList.add("nav-open");
    }

    function closeMenu() {
      toggle.classList.remove("is-open");
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      document.body.classList.remove("nav-open");
    }

    toggle.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    nav.addEventListener("click", function (event) {
      var link = event.target.closest("a[data-route]");
      if (link) {
        closeMenu();
      }
    });

    var brand = document.querySelector(".brand");
    if (brand) {
      brand.addEventListener("click", function () {
        closeMenu();
      });
    }

    window.addEventListener("resize", function () {
      if (window.innerWidth > 680) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  function init() {
    setupMenu();
    document.addEventListener("click", handleDocumentClick);
    window.addEventListener("hashchange", handleHashChange);

    if (!window.location.hash) {
      window.location.hash = "#" + DEFAULT_ROUTE;
      return;
    }

    renderRoute();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
