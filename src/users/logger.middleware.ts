import { Injectable } from "@nestjs/common";


@Injectable()
export class LoggerMiddleware {
    use(req: any, res: any, next: ( error?: any) => void) { 
        const fullUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
        console.log(`[${req.method}] ${fullUrl}`);
        next();
    }  
}