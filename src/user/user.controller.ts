import { Controller, Post, Body, Get } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('usuarios')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('registro')
  async registrar(@Body() body) {
    return this.userService.create(body);
  }

  @Get()
  async listar() {
    return this.userService.findAll?.();
  }
}