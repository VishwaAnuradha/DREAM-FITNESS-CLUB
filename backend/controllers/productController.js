import { getPool, sql } from '../config/db.js';
import { uploadProductImage, deleteProductImage } from '../config/cloudinary.js';

function mapProduct(row) {
  return {
    _id: row.id,
    id: row.id,
    name: row.name,
    description: row.description,
    image: row.image,
    imagePublicId: row.imagePublicId,
    price: Number(row.price),
    quantity: Number(row.quantity),
    status: row.status,
    category: row.categoryId
      ? {
          _id: row.categoryId,
          id: row.categoryId,
          name: row.categoryName || 'Uncategorized',
        }
      : null,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export async function getProducts(req, res, next) {
  try {
    const { search, category, status, sort } = req.query;
    const pool = getPool();
    const request = pool.request();
    const conditions = [];

    if (search && search.trim()) {
      request.input('search', sql.NVarChar(120), `%${search.trim()}%`);
      conditions.push('p.name LIKE @search');
    }

    if (category && category !== 'all') {
      const catId = Number(category);
      if (!Number.isNaN(catId)) {
        request.input('categoryId', sql.Int, catId);
        conditions.push('p.categoryId = @categoryId');
      }
    }

    if (status && status !== 'all') {
      request.input('status', sql.NVarChar(20), status);
      conditions.push('p.status = @status');
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    let orderBy = 'p.createdAt DESC';
    if (sort === 'price_asc') orderBy = 'p.price ASC';
    else if (sort === 'price_desc') orderBy = 'p.price DESC';
    else if (sort === 'newest') orderBy = 'p.createdAt DESC';

    const result = await request.query(`
      SELECT p.*, c.name AS categoryName
      FROM dbo.Products p
      LEFT JOIN dbo.Categories c ON p.categoryId = c.id
      ${whereClause}
      ORDER BY ${orderBy}
    `);

    res.json(result.recordset.map(mapProduct));
  } catch (error) {
    next(error);
  }
}

export async function getProductById(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }

    const pool = getPool();
    const result = await pool
      .request()
      .input('id', sql.Int, id)
      .query(`
        SELECT p.*, c.name AS categoryName
        FROM dbo.Products p
        LEFT JOIN dbo.Categories c ON p.categoryId = c.id
        WHERE p.id = @id
      `);

    const row = result.recordset[0];
    if (!row) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(mapProduct(row));
  } catch (error) {
    next(error);
  }
}

export async function createProduct(req, res, next) {
  try {
    const { name, description, category, price, quantity, imageUrl } = req.body;

    if (!name || !description || !category || price === undefined || quantity === undefined) {
      return res.status(400).json({
        message: 'Name, description, category, price, and quantity are required',
      });
    }

    const categoryId = Number(category);
    const parsedPrice = Number(price);
    const parsedQuantity = Number(quantity);

    if (Number.isNaN(categoryId)) {
      return res.status(400).json({ message: 'Invalid category ID' });
    }
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      return res.status(400).json({ message: 'Price must be a valid non-negative number' });
    }
    if (Number.isNaN(parsedQuantity) || parsedQuantity < 0) {
      return res.status(400).json({ message: 'Quantity must be a valid non-negative number' });
    }

    const pool = getPool();
    const catCheck = await pool
      .request()
      .input('categoryId', sql.Int, categoryId)
      .query('SELECT id, name FROM dbo.Categories WHERE id = @categoryId');

    if (catCheck.recordset.length === 0) {
      return res.status(400).json({ message: 'Selected category does not exist' });
    }

    let image = imageUrl || '';
    let imagePublicId = '';

    if (req.file) {
      const uploaded = await uploadProductImage(req.file, req);
      image = uploaded.url;
      imagePublicId = uploaded.publicId;
    }

    const status = parsedQuantity > 0 ? 'Available' : 'Out of Stock';

    const insertRes = await pool
      .request()
      .input('name', sql.NVarChar(120), name.trim())
      .input('description', sql.NVarChar(1000), description.trim())
      .input('image', sql.NVarChar(500), image)
      .input('imagePublicId', sql.NVarChar(255), imagePublicId)
      .input('categoryId', sql.Int, categoryId)
      .input('price', sql.Decimal(10, 2), parsedPrice)
      .input('quantity', sql.Int, parsedQuantity)
      .input('status', sql.NVarChar(20), status)
      .query(`
        INSERT INTO dbo.Products (name, description, image, imagePublicId, categoryId, price, quantity, status)
        OUTPUT INSERTED.*
        VALUES (@name, @description, @image, @imagePublicId, @categoryId, @price, @quantity, @status)
      `);

    const created = insertRes.recordset[0];
    created.categoryName = catCheck.recordset[0].name;
    res.status(201).json(mapProduct(created));
  } catch (error) {
    next(error);
  }
}

export async function updateProduct(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }

    const pool = getPool();
    const existingRes = await pool
      .request()
      .input('id', sql.Int, id)
      .query('SELECT * FROM dbo.Products WHERE id = @id');

    const current = existingRes.recordset[0];
    if (!current) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const { name, description, category, price, quantity, imageUrl } = req.body;

    const nextName = name !== undefined ? name.trim() : current.name;
    const nextDescription = description !== undefined ? description.trim() : current.description;
    const nextCategoryId = category !== undefined ? Number(category) : current.categoryId;
    const nextPrice = price !== undefined ? Number(price) : Number(current.price);
    const nextQuantity = quantity !== undefined ? Number(quantity) : Number(current.quantity);

    if (Number.isNaN(nextCategoryId)) {
      return res.status(400).json({ message: 'Invalid category ID' });
    }
    if (Number.isNaN(nextPrice) || nextPrice < 0) {
      return res.status(400).json({ message: 'Price must be a valid non-negative number' });
    }
    if (Number.isNaN(nextQuantity) || nextQuantity < 0) {
      return res.status(400).json({ message: 'Quantity must be a valid non-negative number' });
    }

    const catCheck = await pool
      .request()
      .input('categoryId', sql.Int, nextCategoryId)
      .query('SELECT id, name FROM dbo.Categories WHERE id = @categoryId');

    if (catCheck.recordset.length === 0) {
      return res.status(400).json({ message: 'Selected category does not exist' });
    }

    let nextImage = current.image;
    let nextImagePublicId = current.imagePublicId;

    if (req.file) {
      if (current.imagePublicId) {
        await deleteProductImage(current.imagePublicId);
      }
      const uploaded = await uploadProductImage(req.file, req);
      nextImage = uploaded.url;
      nextImagePublicId = uploaded.publicId;
    } else if (imageUrl !== undefined) {
      nextImage = imageUrl;
    }

    const nextStatus = nextQuantity > 0 ? 'Available' : 'Out of Stock';

    const updateRes = await pool
      .request()
      .input('id', sql.Int, id)
      .input('name', sql.NVarChar(120), nextName)
      .input('description', sql.NVarChar(1000), nextDescription)
      .input('image', sql.NVarChar(500), nextImage)
      .input('imagePublicId', sql.NVarChar(255), nextImagePublicId)
      .input('categoryId', sql.Int, nextCategoryId)
      .input('price', sql.Decimal(10, 2), nextPrice)
      .input('quantity', sql.Int, nextQuantity)
      .input('status', sql.NVarChar(20), nextStatus)
      .query(`
        UPDATE dbo.Products
        SET name = @name,
            description = @description,
            image = @image,
            imagePublicId = @imagePublicId,
            categoryId = @categoryId,
            price = @price,
            quantity = @quantity,
            status = @status,
            updatedAt = SYSUTCDATETIME()
        OUTPUT INSERTED.*
        WHERE id = @id
      `);

    const updated = updateRes.recordset[0];
    updated.categoryName = catCheck.recordset[0].name;
    res.json(mapProduct(updated));
  } catch (error) {
    next(error);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }

    const pool = getPool();
    const existingRes = await pool
      .request()
      .input('id', sql.Int, id)
      .query('SELECT id, imagePublicId FROM dbo.Products WHERE id = @id');

    const current = existingRes.recordset[0];
    if (!current) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (current.imagePublicId) {
      await deleteProductImage(current.imagePublicId);
    }

    await pool
      .request()
      .input('id', sql.Int, id)
      .query('DELETE FROM dbo.Products WHERE id = @id');

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
}
