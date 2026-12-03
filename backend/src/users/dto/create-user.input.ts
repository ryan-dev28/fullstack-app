import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

@InputType()
export class CreateUserInput {
    @Field()
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    firstName!: string;

    @Field()
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    lastName!: string;

    @Field()
    @IsEmail()
    email!: string;

    @Field()
    @IsString()
    @MinLength(8)
    @MaxLength(72)
    password!: string;
}
