import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";

@Injectable()
export class AuthGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const authheader = request.headers['authorization'];

        if (authheader == 'secret-token') {
            return true;
        } else {
            throw new UnauthorizedException(' access error!!!');
            
        }
    }
}