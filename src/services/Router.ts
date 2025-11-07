import { Card as CardType } from '../database/DatabaseService';

export interface RouteParams {
  cardId?: string;
  card?: CardType;
}

export interface Route {
  path: string;
  params?: RouteParams;
}

export class Router {
  private static instance: Router;
  private currentRoute: Route = { path: '/' };
  private routeHistory: Route[] = [{ path: '/' }];
  private listeners: ((route: Route) => void)[] = [];

  static getInstance(): Router {
    if (!Router.instance) {
      Router.instance = new Router();
    }
    return Router.instance;
  }

  getCurrentRoute(): Route {
    return this.currentRoute;
  }
  
  navigate(path: string, params?: RouteParams): void {
    const newRoute: Route = { path, params };
    this.currentRoute = newRoute;
    this.routeHistory.push(newRoute);
    this.notifyListeners();
  }

  goBack(): boolean {
    if (this.routeHistory.length > 1) {
      this.routeHistory.pop();
      this.currentRoute = this.routeHistory[this.routeHistory.length - 1];
      this.notifyListeners();
      return true;
    }
    return false;
  }

   reset(path: string = '/', params?: RouteParams): void {
    const newRoute: Route = { path, params };
    this.currentRoute = newRoute;
    this.routeHistory = [newRoute];
    this.notifyListeners();
  }

  subscribe(listener: (route: Route) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener(this.currentRoute));
  }
}

export const router = Router.getInstance();