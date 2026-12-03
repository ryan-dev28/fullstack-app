import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

@InputType()
export class ChangePasswordInput {
    @Field()
    @IsString()
    @IsNotEmpty()
    currentPassword!: string;

    @Field()
    @IsString()
    @MinLength(8)
    @MaxLength(72)
    newPassword!: string;
}
