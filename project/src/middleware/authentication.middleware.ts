import {Injectable, Logger, NestMiddleware} from "@nestjs/common";
import {NextFunction} from "express";
import {RequestService} from "../request.service";

@Injectable()
export class AuthenticationMiddleware implements NestMiddleware{
    constructor(private readonly requestService: RequestService) {
    }
    private readonly logger = new Logger(AuthenticationMiddleware.name)
    use(req: Request, res: Response, next: NextFunction ){
        this.logger.log(AuthenticationMiddleware.name);
        const userId = '123';
        this.requestService.setUserId(userId);
        next();
    }
}