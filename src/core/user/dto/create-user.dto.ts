import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateUserDto {
    @ApiProperty({example: 'Ivan'})
    @IsString()
    @IsNotEmpty()
    name: string

    @ApiProperty({example: '123456'})
    @IsString()
    @IsNotEmpty()
    @MinLength(6, {
        message: 'Минимальная длина пароля 6 символов'
    })
    password: string


    @ApiProperty({example: 'ivan@mail.ru'})
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    email: string
    
}
