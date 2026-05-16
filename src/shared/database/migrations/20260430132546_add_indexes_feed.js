/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema
    .alterTable('posts', (table) => {
      table.index(['user_id', 'created_at']);
    })
    .then(() =>
      knex.schema.alterTable('post_likes', (table) => {
        table.index(['post_id']);
      }),
    )
    .then(() =>
      knex.schema.alterTable('user_follows', (table) => {
        table.index(['follower_id']);
      }),
    );
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema
    .alterTable('posts', (table) => {
      table.dropIndex(['user_id', 'created_at']);
    })
    .then(() =>
      knex.schema.alterTable('post_likes', (table) => {
        table.dropIndex(['post_id']);
      }),
    )
    .then(() =>
      knex.schema.alterTable('user_follows', (table) => {
        table.dropIndex(['follower_id']);
      }),
    );
};
