// TypeScript declaration for ExtractJwt to ensure type safety in strict projects
// Place in src/types/passport-jwt.d.ts

declare module 'passport-jwt' {
  export type JwtFromRequestFunction = (req: Request) => string | null;
  export const ExtractJwt: {
    fromAuthHeaderAsBearerToken(): JwtFromRequestFunction;
  };
}
