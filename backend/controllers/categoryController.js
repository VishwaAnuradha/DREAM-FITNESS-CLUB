import { getPool, sql } from '../config/db.js';

const DEFAULT_CATEGORIES = [
  { name: 'Supplements', description: 'Protein powders, pre-workouts, and daily recovery fuel.' },
  { name: 'Gym Equipment', description: 'Barbells, dumbbells, kettlebells, and home gym essentials.' },
  { name: 'Fitness Accessories', description: 'Lifting belts, wrist wraps, straps, and shaker bottles.' },
  { name: 'Sportswear', description: 'High-compression athletic tops, shorts, and training gear.' },
  { name: 'Fitness Clothing', description: 'Performance hoodies, joggers, and breathable gym wear.' },
];

function mapCategory(row) {
  return {
    _id: row.id,
    id: row.id,
    name: row.name,
    description: row.description,
    productCount: Number(row.productCount || 0),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export async function seedDefaultCategories() {
  const pool = getPool();
  const countRes = await pool.request().query('SELECT COUNT(*) AS cnt FROM dbo.Categories');
  if (countRes.recordset[0].cnt === 0) {
    for (const cat of DEFAULT_CATEGORIES) {
      await pool
        .request()
        .input('name', sql.NVarChar(60), cat.name)
        .input('description', sql.NVarChar(240), cat.description)
        .query('INSERT INTO dbo.Categories (name, description) VALUES (@name, @description)');
    }
    console.log('Seeded default fitness categories');
  }
}

export async function getCategories(_req, res, next) {
  try {
    const pool = getPool();
    const result = await pool.request().query(`
      SELECT c.id, c.name, c.description, c.createdAt, c.updatedAt,
             COUNT(p.id) AS productCount
      FROM dbo.Categories c
      LEFT JOIN dbo.Products p ON p.categoryId = c.id
      GROUP BY c.id, c.name, c.description, c.createdAt, c.updatedAt
      ORDER BY c.createdAt DESC
    `);

    res.json(result.recordset.map(mapCategory));
  } catch (error) {
    next(error);
  }
}

export async function createCategory(req, res, next) {
  try {
    const { name, description } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Category name is required' });
    }

    const pool = getPool();
    const result = await pool
      .request()
      .input('name', sql.NVarChar(60), name.trim())
      .input('description', sql.NVarChar(240), (description || '').trim())
      .query(`
        INSERT INTO dbo.Categories (name, description)
        OUTPUT INSERTED.*
        VALUES (@name, @description)
      `);

    res.status(201).json(mapCategory(result.recordset[0]));
  } catch (error) {
    next(error);
  }
}

export async function updateCategory(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'Invalid category ID' });
    }

    const { name, description } = req.body;
    const pool = getPool();

    const existing = await pool
      .request()
      .input('id', sql.Int, id)
      .query('SELECT * FROM dbo.Categories WHERE id = @id');

    const current = existing.recordset[0];
    if (!current) {
      return res.status(404).json({ message: 'Category not found' });
    }

    const nextName = name !== undefined ? name.trim() : current.name;
    if (!nextName) {
      return res.status(400).json({ message: 'Category name cannot be empty' });
    }
    const nextDescription =
      description !== undefined ? description.trim() : current.description;

    const updated = await pool
      .request()
      .input('id', sql.Int, id)
      .input('name', sql.NVarChar(60), nextName)
      .input('description', sql.NVarChar(240), nextDescription)
      .query(`
        UPDATE dbo.Categories
        SET name = @name, description = @description, updatedAt = SYSUTCDATETIME()
        OUTPUT INSERTED.*
        WHERE id = @id
      `);

    res.json(mapCategory(updated.recordset[0]));
  } catch (error) {
    next(error);
  }
}

export async function deleteCategory(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'Invalid category ID' });
    }

    const pool = getPool();
    const existing = await pool
      .request()
      .input('id', sql.Int, id)
      .query('SELECT id FROM dbo.Categories WHERE id = @id');

    if (existing.recordset.length === 0) {
      return res.status(404).json({ message: 'Category not found' });
    }

    const linkedRes = await pool
      .request()
      .input('categoryId', sql.Int, id)
      .query('SELECT COUNT(*) AS cnt FROM dbo.Products WHERE categoryId = @categoryId');

    const linkedCount = linkedRes.recordset[0].cnt;
    if (linkedCount > 0) {
      return res.status(400).json({
        message: `Cannot delete category with ${linkedCount} assigned product(s). Reassign or delete those products first.`,
      });
    }

    await pool
      .request()
      .input('id', sql.Int, id)
      .query('DELETE FROM dbo.Categories WHERE id = @id');

    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    next(error);
  }
}
