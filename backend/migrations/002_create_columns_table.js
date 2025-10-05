exports.up = function(knex) {
  return knex.schema.createTable('columns', function(table) {
    table.increments('id').primary();
    table.string('title').notNullable();
    table.integer('board_id').unsigned().notNullable();
    table.integer('position').notNullable().defaultTo(0);
    table.string('color', 7).defaultTo('#6B7280'); // Hex color code
    table.timestamps(true, true);
    
    table.foreign('board_id').references('id').inTable('boards').onDelete('CASCADE');
    table.index(['board_id', 'position']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('columns');
};
