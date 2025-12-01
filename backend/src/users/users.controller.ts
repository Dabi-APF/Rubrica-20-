import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post('register')
  async register(@Body() dto: any) {
    const user = await this.usersService.create(dto);
    return { id: user.id, email: user.email, name: user.name };
  }
}
