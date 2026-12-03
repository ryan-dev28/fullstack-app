import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Controller } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './users.entity';
import { CreateUserDto } from './dto/create-user.dto'

@Controller('users')
export class UsersResolver {
    constructor(private readonly usersService: UsersService) { }

    @Mutation(() => User)
    createUser(@Args('input') input: CreateUserDto): Promise<User> {
        return this.usersService.registerUser(input);
    }
}
