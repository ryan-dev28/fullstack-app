import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { UsersService } from './users.service';
import { User } from './users.entity';

// @nestjs/graphql is ESM-only and uses import.meta, which Jest's CJS runtime
// can't load. The service doesn't need GraphQL, so stub its decorators.
jest.mock('@nestjs/graphql', () => {
  const noop = () => () => undefined;
  return { ObjectType: noop, InputType: noop, Field: noop, ID: String };
});

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getModelToken(User.name), useValue: { findOne: jest.fn() } },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
