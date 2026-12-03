import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

@InputType()
export class UpdateUserInput {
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
}
