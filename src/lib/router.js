class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;

    window.addEventListener('popstate', () => this.handleRoute());
    document.addEventListener('DOMContentLoaded', () => this.handleRoute());
  }

  addRoute(path, handler) {
    this.routes[path] = handler;
  }

  navigate(path, data = {}) {
    window.history.pushState(data, '', path);
    this.handleRoute();
  }

  handleRoute() {
    const path = window.location.pathname;
    const params = new URLSearchParams(window.location.search);

    for (const [route, handler] of Object.entries(this.routes)) {
      if (route === path) {
        this.currentRoute = route;
        handler(params);
        return;
      }

      const regex = new RegExp('^' + route.replace(/:[^\s/]+/g, '([\\w-]+)') + '$');
      const match = path.match(regex);

      if (match) {
        this.currentRoute = route;
        const paramNames = route.match(/:[^\s/]+/g) || [];
        const routeParams = {};

        paramNames.forEach((name, index) => {
          routeParams[name.substring(1)] = match[index + 1];
        });

        handler(params, routeParams);
        return;
      }
    }

    if (this.routes['/404']) {
      this.routes['/404']();
    }
  }
}

export const router = new Router();

export function navigateTo(path) {
  router.navigate(path);
}
