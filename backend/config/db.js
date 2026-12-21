import sql from 'mssql';

let pool = null;

export function getPool() {
  if (!pool) {
    throw new Error('SQL Server pool is not initialized yet.');
  }
  return pool;
}

export async function connectDB() {
  const config = {
    server: process.env.DB_SERVER || 'localhost',
    port: Number(process.env.DB_PORT || 1433),
    database: process.env.DB_NAME || 'dream_fitness',
    user: process.env.DB_USER || 'sa',
    password: process.env.DB_PASSWORD || '',
    options: {
      encrypt: process.env.DB_ENCRYPT === 'true',
      trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE !== 'false',
    },
  };

  pool = await sql.connect(config);
  console.log(`SQL Server Connected: ${config.server}:${config.port}/${config.database}`);

  // Ensure tables exist automatically if database is already created
  await pool.request().query(`
    IF OBJECT_ID('dbo.Admins', 'U') IS NULL
    BEGIN
      CREATE TABLE dbo.Admins (
        id INT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(100) NOT NULL DEFAULT 'Dream Fitness Admin',
        email NVARCHAR(150) NOT NULL UNIQUE,
        password NVARCHAR(255) NOT NULL,
        role NVARCHAR(20) NOT NULL DEFAULT 'admin',
        createdAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
        updatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
      );
    END

    IF OBJECT_ID('dbo.Categories', 'U') IS NULL
    BEGIN
      CREATE TABLE dbo.Categories (
        id INT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(60) NOT NULL UNIQUE,
        description NVARCHAR(240) NOT NULL DEFAULT '',
        createdAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
        updatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
      );
    END

    IF OBJECT_ID('dbo.Products', 'U') IS NULL
    BEGIN
      CREATE TABLE dbo.Products (
        id INT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(120) NOT NULL,
        description NVARCHAR(1000) NOT NULL,
        image NVARCHAR(500) NOT NULL DEFAULT '',
        imagePublicId NVARCHAR(255) NOT NULL DEFAULT '',
        categoryId INT NOT NULL,
        price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
        quantity INT NOT NULL DEFAULT 0 CHECK (quantity >= 0),
        status NVARCHAR(20) NOT NULL DEFAULT 'Available' CHECK (status IN ('Available', 'Out of Stock')),
        createdAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
        updatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
        CONSTRAINT FK_Products_Categories FOREIGN KEY (categoryId) REFERENCES dbo.Categories(id)
      );
    END
  `);

  return pool;
}

export { sql };
