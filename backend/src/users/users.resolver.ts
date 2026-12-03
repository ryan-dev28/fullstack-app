import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { User } from './schemas/user.schema';
import { CreateUserInput } from './dto/create-user.input';
import { LoginInput } from './dto/login.input';

@Resolver(() => User)
export class UsersResolver {
    constructor(private readonly usersService: UsersService) { }

    @Query(() => User, { nullable: true })
    user(@Args('id', { type: () => ID }) id: string): Promise<User | null> {
        return this.usersService.findUserById(id);
    }

    @Mutation(() => User)
    createUser(@Args('input') input: CreateUserInput): Promise<User> {
        return this.usersService.registerUser(input);
    }

    @Mutation(() => User)
    login(@Args('input') input: LoginInput): Promise<User> {
        return this.usersService.login(input);
    }
}
