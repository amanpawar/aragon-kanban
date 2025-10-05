exports.up = function(knex) {
  return knex.schema.createTable('tasks', function(table) {
    table.increments('id').primary();
    table.string('title').notNullable();
    table.text('description');
    table.integer('column_id').unsigned().notNullable();
    table.integer('position').notNullable().defaultTo(0);
    table.string('priority').defaultTo('medium'); // low, medium, high
    table.date('due_date');
    table.json('labels'); // Array of label objects
    table.timestamps(true, true);
    
    table.foreign('column_id').references('id').inTable('columns').onDelete('CASCADE');
    table.index(['column_id', 'position']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('tasks');
};
