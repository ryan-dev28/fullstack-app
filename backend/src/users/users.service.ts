import { Injectable, BadRequestException } from '@nestjs/common';
import { User } from './users.entity';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private readonly userModel: Model<User>) { }


    public async findUserByEmail(email: string): Promise<User | null> {
        try {
            return await this.userModel.findOne({ email });
        } catch (error) {
            throw new Error(`Failed to find user by email: ${error}`);
        }
    }

    public async registerUser(createUserDto: CreateUserDto): Promise<User> {
        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
        try {
            // check user existence
            const isExisting = await this.findUserByEmail(createUserDto.email);

            if (isExisting) {
                throw new BadRequestException('User with this email already exists');
            }

            const newUser = new this.userModel({
                firstName: createUserDto.firstName,
                lastName: createUserDto.lastName,
                email: createUserDto.email,
                password: hashedPassword
            });
            return await newUser.save();
        } catch (error) {
            if (error instanceof BadRequestException) throw error;
            throw new Error(`Failed to register user: ${error}`);
        }
    }
}
