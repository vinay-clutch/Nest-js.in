import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'This my new Nest JS project for learning purpose. I am learning Nest JS and TypeScript.';
  }
}
