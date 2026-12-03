import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { User } from './users.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Resolver(() => User)
export class UsersResolver {
    constructor(private readonly usersService: UsersService) { }

    // GraphQL requires at least one Query in the schema.
    @Query(() => User, { nullable: true })
    user(@Args('email') email: string): Promise<User | null> {
        return this.usersService.findUserByEmail(email);
    }

    @Mutation(() => User)
    createUser(@Args('input') input: CreateUserDto): Promise<User> {
        return this.usersService.registerUser(input);
    }
}
