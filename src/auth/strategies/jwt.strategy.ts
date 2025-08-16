/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, JwtFromRequestFunction } from 'passport-jwt';
import Strategy from 'passport-jwt/lib/strategy';

interface JwtPayload {
  sub: string;
  email: string;
  role: string;
}

function jwtFromAuthHeader(): JwtFromRequestFunction {
  return ExtractJwt.fromAuthHeaderAsBearerToken();
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new Error('JWT_SECRET environment variable is not set');
    }

    super({
      jwtFromRequest: jwtFromAuthHeader(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    } as ConstructorParameters<typeof Strategy>[0]);
  }

  validate(payload: JwtPayload) {
    return {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  }
}
