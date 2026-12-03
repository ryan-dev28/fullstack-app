import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, ConflictException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { getModelToken } from '@nestjs/mongoose';
import { UsersService } from './users.service';
import { User } from './schemas/user.schema';
import { CreateUserInput } from './dto/create-user.input';

jest.mock('@nestjs/graphql', () => {
  const noop = () => () => undefined;
  return { ObjectType: noop, InputType: noop, Field: noop, ID: String };
});

const execResult = (value: unknown) => ({ exec: jest.fn().mockResolvedValue(value) });

describe('UsersService', () => {
  let service: UsersService;
  const userModel = {
    findOne: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
  };

  const input: CreateUserInput = {
    firstName: 'Juan',
    lastName: 'Dela Cruz',
    email: 'ryan@Example.com',
    password: 'password123',
  };

  beforeEach(async () => {
    jest.resetAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getModelToken(User.name), useValue: userModel },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  describe('registerUser', () => {
    it('creates the user when the email is not taken', async () => {
      const created = { _id: '1', ...input };
      userModel.findOne.mockReturnValue(execResult(null));
      userModel.create.mockResolvedValue(created);

      await expect(service.registerUser(input)).resolves.toBe(created);
      expect(userModel.findOne).toHaveBeenCalledWith({ email: 'ryan@example.com' });
      expect(userModel.create).toHaveBeenCalledWith(input);
    });

    it('throws ConflictException when the email already exists', async () => {
      userModel.findOne.mockReturnValue(execResult({ _id: '1' }));

      await expect(service.registerUser(input)).rejects.toBeInstanceOf(ConflictException);
      expect(userModel.create).not.toHaveBeenCalled();
    });

    it('throws ConflictException on a duplicate key race', async () => {
      userModel.findOne.mockReturnValue(execResult(null));
      userModel.create.mockRejectedValue(Object.assign(new Error('E11000'), { code: 11000 }));

      await expect(service.registerUser(input)).rejects.toBeInstanceOf(ConflictException);
    });

    it('rethrows unexpected errors', async () => {
      const failure = new Error('connection lost');
      userModel.findOne.mockReturnValue(execResult(null));
      userModel.create.mockRejectedValue(failure);

      await expect(service.registerUser(input)).rejects.toBe(failure);
    });
  });

  describe('findUserById', () => {
    it('returns null for an invalid id without querying', async () => {
      await expect(service.findUserById('not-an-id')).resolves.toBeNull();
      expect(userModel.findById).not.toHaveBeenCalled();
    });

    it('returns the user for a valid id', async () => {
      const user = { _id: '507f1f77bcf86cd799439011' };
      userModel.findById.mockReturnValue(execResult(user));

      await expect(service.findUserById(user._id)).resolves.toBe(user);
    });
  });

  describe('login', () => {
    const storedUser = async () => ({
      _id: '507f1f77bcf86cd799439011',
      email: 'ryan@example.com',
      password: await bcrypt.hash('password123', 4),
    });

    it('returns the user for valid credentials', async () => {
      const user = await storedUser();
      userModel.findOne.mockReturnValue(execResult(user));

      await expect(
        service.login({ email: 'ryan@example.com', password: 'password123' }),
      ).resolves.toBe(user);
    });

    it('throws UnauthorizedException for a wrong password', async () => {
      userModel.findOne.mockReturnValue(execResult(await storedUser()));

      await expect(
        service.login({ email: 'ryan@example.com', password: 'wrong-password' }),
      ).rejects.toBeInstanceOf(UnauthorizedException);
    });

    it('throws UnauthorizedException for an unknown email', async () => {
      userModel.findOne.mockReturnValue(execResult(null));

      await expect(
        service.login({ email: 'nobody@example.com', password: 'password123' }),
      ).rejects.toBeInstanceOf(UnauthorizedException);
    });
  });

  describe('updateUser', () => {
    it('updates the first and last name', async () => {
      const user = { _id: '507f1f77bcf86cd799439011', firstName: 'Juan', lastName: 'Dela Cruz', save: jest.fn() };
      user.save.mockResolvedValue(user);
      userModel.findById.mockReturnValue(execResult(user));

      await service.updateUser(user._id, { firstName: 'Pedro', lastName: 'Penduko' });

      expect(user.firstName).toBe('Pedro');
      expect(user.lastName).toBe('Penduko');
      expect(user.save).toHaveBeenCalled();
    });

    it('throws NotFoundException when the user does not exist', async () => {
      userModel.findById.mockReturnValue(execResult(null));

      await expect(
        service.updateUser('507f1f77bcf86cd799439011', { firstName: 'A', lastName: 'B' }),
      ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('throws NotFoundException for an invalid id', async () => {
      await expect(
        service.updateUser('not-an-id', { firstName: 'A', lastName: 'B' }),
      ).rejects.toBeInstanceOf(NotFoundException);
      expect(userModel.findById).not.toHaveBeenCalled();
    });
  });

  describe('changePassword', () => {
    const storedUser = async () => ({
      _id: '507f1f77bcf86cd799439011',
      password: await bcrypt.hash('password123', 4),
      save: jest.fn().mockResolvedValue({}),
    });

    it('sets the new password when the current password is correct', async () => {
      const user = await storedUser();
      userModel.findById.mockReturnValue(execResult(user));

      await service.changePassword(user._id, { currentPassword: 'password123', newPassword: 'newpassword123' });

      expect(user.password).toBe('newpassword123');
      expect(user.save).toHaveBeenCalled();
    });

    it('throws UnauthorizedException when the current password is wrong', async () => {
      const user = await storedUser();
      userModel.findById.mockReturnValue(execResult(user));

      await expect(
        service.changePassword(user._id, { currentPassword: 'wrong-password', newPassword: 'newpassword123' }),
      ).rejects.toBeInstanceOf(UnauthorizedException);
      expect(user.save).not.toHaveBeenCalled();
    });

    it('throws BadRequestException when the new password is the same', async () => {
      const user = await storedUser();
      userModel.findById.mockReturnValue(execResult(user));

      await expect(
        service.changePassword(user._id, { currentPassword: 'password123', newPassword: 'password123' }),
      ).rejects.toBeInstanceOf(BadRequestException);
      expect(user.save).not.toHaveBeenCalled();
    });
  });
});
