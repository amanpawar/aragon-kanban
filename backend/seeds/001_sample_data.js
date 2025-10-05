exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('tasks').del();
  await knex('columns').del();
  await knex('boards').del();

  // Inserts sample entries
  const [board1] = await knex('boards').insert([
    {
      title: 'Project Alpha',
      description: 'Main project board for tracking development tasks',
      color: '#3B82F6'
    }
  ]).returning('*');

  const [board2] = await knex('boards').insert([
    {
      title: 'Marketing Campaign',
      description: 'Q1 marketing initiatives and content creation',
      color: '#10B981'
    }
  ]).returning('*');

  // Create columns for board 1
  const [column1, column2, column3] = await knex('columns').insert([
    {
      title: 'To Do',
      board_id: board1.id,
      position: 0,
      color: '#6B7280'
    },
    {
      title: 'In Progress',
      board_id: board1.id,
      position: 1,
      color: '#F59E0B'
    },
    {
      title: 'Done',
      board_id: board1.id,
      position: 2,
      color: '#10B981'
    }
  ]).returning('*');

  // Create columns for board 2
  const [column4, column5, column6] = await knex('columns').insert([
    {
      title: 'Ideas',
      board_id: board2.id,
      position: 0,
      color: '#8B5CF6'
    },
    {
      title: 'In Review',
      board_id: board2.id,
      position: 1,
      color: '#F59E0B'
    },
    {
      title: 'Published',
      board_id: board2.id,
      position: 2,
      color: '#10B981'
    }
  ]).returning('*');

  // Create sample tasks
  await knex('tasks').insert([
    {
      title: 'Design user interface',
      description: 'Create wireframes and mockups for the main dashboard',
      column_id: column1.id,
      position: 0,
      priority: 'high',
      due_date: '2024-02-15',
      labels: JSON.stringify([
        { name: 'Design', color: '#8B5CF6' },
        { name: 'UI/UX', color: '#EC4899' }
      ])
    },
    {
      title: 'Set up database',
      description: 'Configure PostgreSQL database and run migrations',
      column_id: column1.id,
      position: 1,
      priority: 'high',
      due_date: '2024-02-10',
      labels: JSON.stringify([
        { name: 'Backend', color: '#3B82F6' },
        { name: 'Database', color: '#10B981' }
      ])
    },
    {
      title: 'Implement authentication',
      description: 'Add JWT-based user authentication system',
      column_id: column2.id,
      position: 0,
      priority: 'medium',
      due_date: '2024-02-20',
      labels: JSON.stringify([
        { name: 'Security', color: '#EF4444' },
        { name: 'Backend', color: '#3B82F6' }
      ])
    },
    {
      title: 'Write API documentation',
      description: 'Document all API endpoints with examples',
      column_id: column3.id,
      position: 0,
      priority: 'low',
      labels: JSON.stringify([
        { name: 'Documentation', color: '#6B7280' }
      ])
    },
    {
      title: 'Social media strategy',
      description: 'Develop comprehensive social media marketing plan',
      column_id: column4.id,
      position: 0,
      priority: 'high',
      due_date: '2024-02-25',
      labels: JSON.stringify([
        { name: 'Strategy', color: '#F59E0B' },
        { name: 'Social Media', color: '#8B5CF6' }
      ])
    },
    {
      title: 'Blog post: Getting Started',
      description: 'Write introductory blog post for the new product',
      column_id: column5.id,
      position: 0,
      priority: 'medium',
      due_date: '2024-02-18',
      labels: JSON.stringify([
        { name: 'Content', color: '#10B981' },
        { name: 'Blog', color: '#3B82F6' }
      ])
    }
  ]);
};
