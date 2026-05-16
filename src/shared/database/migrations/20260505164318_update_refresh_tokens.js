/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.alterTable('refresh_tokens', (table) => {
    table.boolean('revoked').defaultTo(false);
    table.timestamp('revoked_at').nullable();
    table.string('replaced_by_token').nullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.alterTable('refresh_tokens', (table) => {
    table.dropColumn('revoked');
    table.dropColumn('revoked_at');
    table.dropColumn('replaced_by_token');
  });
};
