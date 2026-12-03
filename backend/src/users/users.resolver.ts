import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { GqlThrottlerGuard } from '../common/guards/gql-throttler.guard';
import { UsersService } from './users.service';
import { User } from './schemas/user.schema';
import { CreateUserInput } from './dto/create-user.input';
import { LoginInput } from './dto/login.input';
import { UpdateUserInput } from './dto/update-user.input';
import { ChangePasswordInput } from './dto/change-password.input';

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
    @UseGuards(GqlThrottlerGuard)
    login(@Args('input') input: LoginInput): Promise<User> {
        return this.usersService.login(input);
    }

    @Mutation(() => User)
    updateUser(
        @Args('id', { type: () => ID }) id: string,
        @Args('input') input: UpdateUserInput,
    ): Promise<User> {
        return this.usersService.updateUser(id, input);
    }

    @Mutation(() => User)
    changePassword(
        @Args('id', { type: () => ID }) id: string,
        @Args('input') input: ChangePasswordInput,
    ): Promise<User> {
        return this.usersService.changePassword(id, input);
    }
}
