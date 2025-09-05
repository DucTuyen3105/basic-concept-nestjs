import {
  Body,
  Controller,
  Get,
  InternalServerErrorException,
  Logger,
  Post,
  UseGuards,
  UseInterceptors
} from '@nestjs/common';
import { AppService } from './app.service';
import {RequestService} from "./request.service";
import {AuthenticationMiddleware} from "./middleware/authentication.middleware";
import {AuthGuard} from "./Guard/auth.guard";
import {LoggingInterceptor} from "./interceptor/logging.interceptor";
import {FreezePipe} from "./pipes/freeze.pipe";

@Controller()
export class AppController {
  constructor(private readonly appService: AppService,
              private readonly requestService: RequestService) {}
  private readonly logger = new Logger(AppService.name)
  @Get()
  getHello(): string {
    const userId = this.requestService.getUserId()
    this.logger.log('getHello userId:',userId)
    return this.appService.getHello();
  }
  @Post()
  @UseGuards(FreezePipe)
  examplePost(@Body(new FreezePipe()) body : any )
  {
    body.test = 32
  }
  @Get('error')
  throwError(){
    throw new InternalServerErrorException()
  }
}
