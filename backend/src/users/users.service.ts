import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { User } from './schemas/user.schema';
import { CreateUserInput } from './dto/create-user.input';
import { LoginInput } from './dto/login.input';
import * as bcrypt from 'bcrypt';

const DUPLICATE_KEY_ERROR = 11000;

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private readonly userModel: Model<User>) { }

    public async findUserById(id: string): Promise<User | null> {
        if (!isValidObjectId(id)) return null;
        return this.userModel.findById(id).exec();
    }

    public async findUserByEmail(email: string): Promise<User | null> {
        return this.userModel.findOne({ email: email.toLowerCase().trim() }).exec();
    }

    public async registerUser(input: CreateUserInput): Promise<User> {
        if (await this.findUserByEmail(input.email)) {
            throw new ConflictException('User with this email already exists');
        }

        try {
            return await this.userModel.create(input);
        } catch (error) {
            if ((error as { code?: number }).code === DUPLICATE_KEY_ERROR) {
                throw new ConflictException('User with this email already exists');
            }
            throw error;
        }
    }

    public async login(input: LoginInput): Promise<User> {
        const user = await this.findUserByEmail(input.email);
        const isValid = user && (await bcrypt.compare(input.password, user.password));

        if (!user || !isValid) {
            throw new UnauthorizedException('Invalid email or password');
        }

        return user;
    }
}
