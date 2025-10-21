import { expressjwt as jwt } from 'express-jwt';
import config from '../../config';
import { Request } from 'express';

/**
 * We are assuming that the JWT will come in a header with the form
 *
 * Authorization: Bearer ${JWT}
 *
 */
const getTokenFromHeader = (req: Request) => {
  const { authorization } = req.headers as Record<string, string | undefined>;
  if (
    (authorization && authorization.split(' ')[0] === 'Token') ||
    (authorization && authorization.split(' ')[0] === 'Bearer')
  ) {
    return authorization.split(' ')[1];
  }
  // tslint:disable-next-line: no-null-keyword
  return undefined;
};

const isAuth = jwt({
  algorithms: ['HS256'], // This is the default algorithm used by jsonwebtoken
  secret: config.jwtSecret, // The _secret_ to sign the JWTs
  getToken: getTokenFromHeader, // How to extract the JWT from the request
});

export default isAuth;
