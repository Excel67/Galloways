import { Test, TestingModule } from '@nestjs/testing';
import { InsurersController } from './insurers.controller';

describe('InsurersController', () => {
  let controller: InsurersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InsurersController],
    }).compile();

    controller = module.get<InsurersController>(InsurersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
