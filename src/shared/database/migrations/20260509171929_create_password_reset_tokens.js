exports.up = async function (knex) {
  await knex.schema.createTable('password_reset_tokens', (table) => {
    table.uuid('id').primary();

    table
      .uuid('user_id')
      .notNullable()
      .references('id')
      .inTable('users')
      .onDelete('CASCADE');

    table.string('token_hash').notNullable();

    table.timestamp('expires_at').notNullable();

    table.timestamp('used_at').nullable();

    table.timestamps(true, true);

    table.index(['user_id']);
    table.index(['token_hash']);
  });
};

exports.down = async function (knex) {
  await knex.schema.dropTable('password_reset_tokens');
};
