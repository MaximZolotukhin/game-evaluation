import { Controller, Post, HttpCode, Body } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthDto } from './dto/auth.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  @Post('register')
  @ApiOperation({
    summary: 'Регистрация пользователя',
    description: 'Регистрирует нового пользователя в системе',
  })
  register(@Body() dto: AuthDto) {
    return { message: 'Register stub', dto };
  }
  // TODO: добавить async когда будет реализован регистрация
  // async register(@Body() dto: AuthDto) {
  //   return { message: 'Register stub', dto };
  // }

  @HttpCode(200)
  @Post('login')
  @ApiOperation({
    summary: 'Вход пользователя',
    description: 'Входит в систему пользователя',
  })
  login(@Body() dto: AuthDto) {
    return { message: 'Login stub', dto };
  }
  // TODO: добавить async когда будет реализован логин
  // async login(@Body() dto: AuthDto) {
  //   return { message: 'Login stub', dto };
  // }
}
