import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello(): string {
    return 'Hello from NestJS on Render!';
  }

  @Get('health')
  health(): string {
    return 'OK';
  }
}
