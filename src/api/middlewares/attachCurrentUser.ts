import { Container } from 'typedi';
import UserService from '../../services/users';
import { Request, Response, NextFunction } from 'express';

/**
 * Attach user to req.user
 * @param {*} req Express req Object
 * @param {*} res  Express res Object
 * @param {*} next  Express next Function
 */
const attachCurrentUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userServiceInstance = Container.get(UserService);
  const auth = (req as any).auth;
  const userRecord = await userServiceInstance.findOne({ where: { id: auth.id } as any });
    if (!userRecord) {
      return res.sendStatus(401);
    }
    const currentUser = userRecord;
    Reflect.deleteProperty(currentUser, 'password');
    Reflect.deleteProperty(currentUser, 'salt');
  (req as any).currentUser = currentUser;
  // If you need to keep metadata from the token, attach it under a separate property
  // (req as any).currentUserMeta = { os: auth.os };
    return next();
  } catch (e: any) {
    console.log(' Error attaching user to req');
    console.log(e);
    return next(e);
  }
};

export default attachCurrentUser;
