/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('user_follows', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));

    table.uuid('follower_id').notNullable();
    table.uuid('following_id').notNullable();

    table.timestamp('created_at').defaultTo(knex.fn.now());

    table
      .foreign('follower_id')
      .references('id')
      .inTable('users')
      .onDelete('CASCADE');

    table
      .foreign('following_id')
      .references('id')
      .inTable('users')
      .onDelete('CASCADE');

    table.unique(['follower_id', 'following_id']);
  });
};

/**
 * @param { import("knex").Knex } knex
 */
exports.down = function (knex) {
  return knex.schema.dropTable('user_follows');
};
