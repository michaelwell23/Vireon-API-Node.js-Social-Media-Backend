const knex = require('../../src/shared/database/database');

beforeAll(async () => {
  await knex.migrate.rollback(undefined, true);
  await knex.migrate.latest();
});

afterAll(async () => {
  await knex.destroy();
});
