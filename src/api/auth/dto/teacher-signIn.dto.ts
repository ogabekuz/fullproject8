import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class TeacherSignInDto {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({ example: 'boymirzayev523@gmail.com', description: 'Teacher email' })
  email: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'ogabek0214!', description: 'Teacher password' })
  password: string;
}
