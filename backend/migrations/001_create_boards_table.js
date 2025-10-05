exports.up = function(knex) {
  return knex.schema.createTable('boards', function(table) {
    table.increments('id').primary();
    table.string('title').notNullable();
    table.text('description');
    table.string('color', 7).defaultTo('#3B82F6'); // Hex color code
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('boards');
};
