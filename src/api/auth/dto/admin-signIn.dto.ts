import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AdminSignInDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'ogabek', description: 'username of admin' })
  username: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'ogabek0214!', description: 'password of admin' })
  password: string;
}
