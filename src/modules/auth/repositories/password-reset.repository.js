const crypto = require('node:crypto');

const knex = require('../../../shared/database/database');

function generateTokenHash(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

async function create(data) {
  return knex('password_reset_tokens').insert(data);
}

async function findValidToken(token) {
  const tokenHash = generateTokenHash(token);

  return knex('password_reset_tokens')
    .where({
      token_hash: tokenHash,
    })
    .whereNull('used_at')
    .where('expires_at', '>', knex.fn.now())
    .first();
}

async function deleteByUserId(userId) {
  return knex('password_reset_tokens')
    .where({
      user_id: userId,
    })
    .del();
}

async function markAsUsed(id) {
  return knex('password_reset_tokens').where({ id }).update({
    used_at: knex.fn.now(),
  });
}

async function deleteExpiredTokens() {
  return knex('password_reset_tokens')
    .where('expires_at', '<', knex.fn.now())
    .del();
}

module.exports = {
  create,
  findValidToken,
  deleteByUserId,
  markAsUsed,
  deleteExpiredTokens,
};
