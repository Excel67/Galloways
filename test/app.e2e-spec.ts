import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', async () => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
  const res = await request(app.getHttpServer()).get('/');
  // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
  expect(res.status).toBe(200);
  // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
  expect(res.text).toBe('Hello World!');
    expect(res.status).toBe(200);
    expect(res.text).toBe('Hello World!');
  });
});
