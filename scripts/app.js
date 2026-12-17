(function () {
  "use strict";

  var DEFAULT_ROUTE = "proyectos";
  var projects = [];

  var routes = {
    proyectos: {
      title: "Proyectos",
      render: renderProjects
    },
    "sobre-mi": {
      title: "Sobre m\u00ed",
      render: renderAbout
    }
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getProjectBySlug(slug) {
    for (var i = 0; i < projects.length; i++) {
      if (projects[i].slug === slug) return projects[i];
    }
    return null;
  }

  function renderProjects() {
    var projectItems = projects
      .map(function (project, index) {
        var number = String(index + 1);
        if (number.length < 2) number = "0" + number;
        return (
          '<article class="project-item">' +
            '<a class="project-link" href="#proyectos/' +
              escapeHtml(project.slug) +
            '" data-route="proyectos" data-slug="' +
              escapeHtml(project.slug) +
            '" aria-label="Ver proyecto: ' +
              escapeHtml(project.name) +
            '">' +
              '<div class="project-media">' +
                '<div class="project-placeholder" aria-hidden="true">' +
                  '<span class="project-index">' + escapeHtml(number) + "</span>" +
                "</div>" +
                (project.cover
                  ? '<img class="project-image" src="' + escapeHtml(encodeURI(project.cover)) + '" alt="Portada de ' + escapeHtml(project.name) + '" loading="lazy">'
                  : "") +
                '<div class="project-overlay">' +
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

  function renderProjectDetail(slug) {
    var project = getProjectBySlug(slug);
    if (!project) {
      return (
        '<div class="page page-project page-project-detail">' +
          '<section class="project-detail" aria-label="Proyecto no encontrado">' +
            '<a class="back-link" href="#proyectos" data-route="proyectos">\u2190 Proyectos</a>' +
          "</section>" +
        "</div>"
      );
    }

    var slides = Array.isArray(project.slides) ? project.slides : [];
    var slidesHtml = slides.length
      ? '<div class="project-slides">' +
          slides
            .map(function (src, index) {
              var slideSrc = src.indexOf("/") !== -1 ? src : "projects/" + project.slug + "/slides/" + src;
              return (
                '<img class="project-slide" src="' + escapeHtml(encodeURI(slideSrc)) + '" alt="' +
                  escapeHtml(project.name) + " - diapositiva " + (index + 1) +
                '" loading="lazy">'
              );
            })
            .join("") +
        "</div>"
      : '<p class="project-slides-empty">Diapositivas pr\u00f3ximamente.</p>';

    return (
      '<div class="page page-project page-project-detail">' +
        '<section class="project-detail" aria-label="' + escapeHtml(project.name) + '">' +
          slidesHtml +
        "</section>" +
      "</div>"
    );
  }

  function renderAbout() {
    return (
      '<div class="page page-about">' +
        '<div class="about-layout">' +
          '<figure class="portrait">' +
            '<div class="portrait-media">' +
              '<img class="portrait-image" src="assets/images/AboutMePortrait.png" alt="Retrato de Ram\u00f3n C\u00e9spedes" loading="lazy">' +
            "</div>" +
          "</figure>" +
          '<div class="about-body">' +
            '<p class="lead">Soy dise\u00f1ador UI/UX, trabajo en desarrollo frontend y tambi\u00e9n creo aplicaciones con Unity, combinando dise\u00f1o y programaci\u00f3n para dar forma a productos digitales.</p>' +
            '<div class="about-text">' +
              "<p>Disfruto cuidando los detalles, buscando soluciones que se alejen de lo gen\u00e9rico y encontrando el equilibrio entre est\u00e9tica y funcionalidad. Creo que cada decisi\u00f3n debe tener un prop\u00f3sito y contribuir a la coherencia y personalidad del producto.</p>" +
              "<p>Los nuevos retos, la experimentaci\u00f3n y la posibilidad de explorar diferentes enfoques son lo que me impulsa a seguir creciendo. Siempre busco aprender, ampliar mis habilidades y descubrir nuevas formas de llevar cada proyecto un paso m\u00e1s all\u00e1.</p>" +
            "</div>" +
            '<dl class="details">' +
              '<dt class="detail-label">Ubicaci\u00f3n</dt>' +
              '<dd class="detail-value">Petrer, Espa\u00f1a</dd>' +
              '<dt class="detail-label">Enfoque</dt>' +
              '<dd class="detail-value">Dise\u00f1o UI/UX &amp; Programaci\u00f3n</dd>' +
              '<dt class="detail-label">Curr\u00edculum</dt>' +
              '<dd class="detail-value"><a href="assets/documents/cv.pdf" target="_blank" rel="noopener">Ver CV (PDF)</a></dd>' +
              '<dt class="detail-label">Contacto</dt>' +
              '<dd class="detail-value"><a href="https://www.linkedin.com/in/rcg83" target="_blank" rel="noopener noreferrer">linkedin.com/in/rcg83</a></dd>' +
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

  function setActiveNav(routeName, projectName) {
    var links = document.querySelectorAll(".site-nav .nav-link[data-route]");
    links.forEach(function (link) {
      var isProjectLink = link.id === "nav-projects-link";
      var isActive = isProjectLink
        ? (routeName === "proyectos" && !projectName)
        : (link.getAttribute("data-route") === routeName);
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    var projectsLink = document.getElementById("nav-projects-link");
    var projectNameEl = document.getElementById("nav-project-name");
    if (projectsLink && projectNameEl) {
      if (projectName) {
        projectsLink.textContent = "Proyectos";
        projectNameEl.textContent = projectName;
        projectNameEl.hidden = false;
        var colonEl = document.getElementById("nav-project-colon");
        if (colonEl) {
          colonEl.hidden = false;
          colonEl.classList.add("is-active");
        }
        projectNameEl.removeAttribute("aria-hidden");
        projectNameEl.classList.add("is-active");
        projectNameEl.setAttribute("aria-current", "location");
      } else {
        projectsLink.textContent = "Proyectos";
        projectNameEl.textContent = "";
        projectNameEl.hidden = true;
        var colonElInactive = document.getElementById("nav-project-colon");
        if (colonElInactive) {
          colonElInactive.hidden = true;
          colonElInactive.classList.remove("is-active");
        }
        projectNameEl.setAttribute("aria-hidden", "true");
        projectNameEl.classList.remove("is-active");
        projectNameEl.removeAttribute("aria-current");
      }
    }
  }

  function updateTitle(route) {
    var base = "Ram\u00f3n C\u00e9spedes";
    var routeConfig = routes[route.name];
    if (route.name === "proyectos" && route.slug) {
      var project = getProjectBySlug(route.slug);
      document.title = base + " - " + (project ? project.name : "Proyecto");
      return;
    }
    document.title = routeConfig ? base + " - " + routeConfig.title : base;
  }

  function renderRoute() {
    var app = document.getElementById("app");
    if (!app) return;

    var route = getRoute();

    if (!route.known) {
      window.location.hash = "#" + DEFAULT_ROUTE;
      return;
    }

    var isProjectDetail = route.name === "proyectos" && !!route.slug;
    var html;
    if (isProjectDetail) {
      html = renderProjectDetail(route.slug);
    } else {
      html = routes[route.name].render(route.slug);
    }

    app.classList.add("is-leaving");

    window.setTimeout(function () {
      var activeProjectName = null;
      if (isProjectDetail) {
        var activeProject = getProjectBySlug(route.slug);
        activeProjectName = activeProject ? activeProject.name : null;
      }

      app.innerHTML = html;
      app.classList.remove("is-leaving");
      app.classList.toggle("is-project-detail", isProjectDetail);
      setActiveNav(route.name, activeProjectName);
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
      if (isTouch && !projectLink.classList.contains("is-touch-open")) {
        event.preventDefault();
        var openLinks = document.querySelectorAll(".project-link.is-touch-open");
        openLinks.forEach(function (openLink) {
          openLink.classList.remove("is-touch-open");
        });
        projectLink.classList.add("is-touch-open");
        return;
      }
      if (isTouch && projectLink.classList.contains("is-touch-open")) {
        return;
      }
    } else {
      var openLinksTouch = document.querySelectorAll(".project-link.is-touch-open");
      openLinksTouch.forEach(function (openLink) {
        openLink.classList.remove("is-touch-open");
      });
    }

    var link = event.target.closest("a[data-route]");
    if (!link) return;

    var routeName = link.getAttribute("data-route");
    if (!routes[routeName]) return;

    // Let hash navigation happen naturally for all route links.
  }

  function setupMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.querySelector(".site-nav");
    if (!toggle || !nav) return;

    function openMenu() {
      toggle.classList.add("is-open");
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Cerrar men\u00fa");
      document.body.classList.add("nav-open");
    }

    function closeMenu() {
      toggle.classList.remove("is-open");
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir men\u00fa");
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

  function normalizeProject(data, fallbackSlug) {
    var slug = data.slug || fallbackSlug || "";
    return {
      slug: slug,
      name: data.name || slug,
      description: data.description || "",
      cover: data.cover || "",
      slides: Array.isArray(data.slides) ? data.slides : []
    };
  }

  function loadProjects() {
    if (Array.isArray(window.PROJECTS_DATA) && window.PROJECTS_DATA.length) {
      projects = window.PROJECTS_DATA.map(function (item) {
        return normalizeProject(item, item && item.slug);
      });
      return Promise.resolve();
    }

    return fetch("projects/index.json", { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) throw new Error("Could not load projects/index.json");
        return response.json();
      })
      .then(function (slugs) {
        var list = Array.isArray(slugs) ? slugs : [];
        return Promise.all(
          list.map(function (slug) {
            return fetch("projects/" + slug + "/project.json", { cache: "no-store" })
              .then(function (response) {
                if (!response.ok) throw new Error("Could not load project: " + slug);
                return response.json();
              })
              .then(function (data) {
                return normalizeProject(data, slug);
              });
          })
        );
      })
      .then(function (loaded) {
        projects = loaded;
      })
      .catch(function (error) {
        console.error("Project data load failed:", error);
        projects = [];
      });
  }

  function init() {
    setupMenu();
    document.addEventListener("click", handleDocumentClick);
    window.addEventListener("hashchange", handleHashChange);

    loadProjects().then(function () {
      if (!window.location.hash) {
        window.location.hash = "#" + DEFAULT_ROUTE;
        return;
      }
      renderRoute();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
