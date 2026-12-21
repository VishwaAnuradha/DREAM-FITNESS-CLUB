-- ============================================================================
-- Dream Fitness Club - Microsoft SQL Server (SSMS) Schema
-- Run this script in SQL Server Management Studio (SSMS)
-- ============================================================================

IF DB_ID('dream_fitness') IS NULL
BEGIN
  CREATE DATABASE dream_fitness;
END
GO

USE dream_fitness;
GO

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
GO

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
GO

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
GO
