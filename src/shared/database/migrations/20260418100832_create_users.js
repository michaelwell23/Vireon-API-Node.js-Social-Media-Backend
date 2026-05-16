/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('users', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));

    table.string('username').notNullable().unique();
    table.string('fullname', 120).notNullable();

    table.string('email', 255).notNullable().unique();

    table.string('avatar').nullable();
    table.string('bio', 255).nullable();

    table.string('password_hash', 255).notNullable();

    table.boolean('is_active').defaultTo(true);

    table.timestamp('deleted_at').nullable();
    table.timestamp('last_login_at').nullable();

    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('users');
};
