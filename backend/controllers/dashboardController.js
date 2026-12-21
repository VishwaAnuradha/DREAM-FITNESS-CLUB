import { getPool } from '../config/db.js';

function mapSummaryProduct(row) {
  return {
    _id: row.id,
    id: row.id,
    name: row.name,
    image: row.image,
    price: Number(row.price),
    quantity: Number(row.quantity),
    status: row.status,
    category: row.categoryId
      ? { _id: row.categoryId, id: row.categoryId, name: row.categoryName || 'Uncategorized' }
      : null,
  };
}

export async function getDashboardStats(_req, res, next) {
  try {
    const pool = getPool();

    const [countsRes, categoriesRes, recentRes, lowStockRes] = await Promise.all([
      pool.request().query(`
        SELECT
          COUNT(*) AS totalProducts,
          SUM(CASE WHEN status = 'Available' THEN 1 ELSE 0 END) AS availableProducts,
          SUM(CASE WHEN status = 'Out of Stock' THEN 1 ELSE 0 END) AS outOfStockProducts
        FROM dbo.Products
      `),
      pool.request().query('SELECT COUNT(*) AS totalCategories FROM dbo.Categories'),
      pool.request().query(`
        SELECT TOP 5 p.id, p.name, p.image, p.price, p.quantity, p.status, p.categoryId, c.name AS categoryName
        FROM dbo.Products p
        LEFT JOIN dbo.Categories c ON p.categoryId = c.id
        ORDER BY p.createdAt DESC
      `),
      pool.request().query(`
        SELECT TOP 5 p.id, p.name, p.image, p.price, p.quantity, p.status, p.categoryId, c.name AS categoryName
        FROM dbo.Products p
        LEFT JOIN dbo.Categories c ON p.categoryId = c.id
        WHERE p.quantity <= 5
        ORDER BY p.quantity ASC
      `),
    ]);

    const c = countsRes.recordset[0] || {};
    res.json({
      totalProducts: Number(c.totalProducts || 0),
      availableProducts: Number(c.availableProducts || 0),
      outOfStockProducts: Number(c.outOfStockProducts || 0),
      totalCategories: Number(categoriesRes.recordset[0]?.totalCategories || 0),
      recentProducts: recentRes.recordset.map(mapSummaryProduct),
      lowStockProducts: lowStockRes.recordset.map(mapSummaryProduct),
    });
  } catch (error) {
    next(error);
  }
}
