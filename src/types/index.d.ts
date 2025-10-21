import { User } from '../models/User';

declare global {
  namespace Express {
    export interface AuthPayload {
      id: string;
      os?: string;
    }

    export interface Request {
      currentUser?: User;
      auth?: AuthPayload;
    }
  }
}
