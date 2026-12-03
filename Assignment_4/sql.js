
// CREATE TABLE Suppliers(
//      SupplierName VARCHAR(55) ,
//       SupplierID INT PRIMARY KEY AUTO_INCREMENT ,
//        ContactNumber VARCHAR(55) )


//         CREATE TABLE Products (
//              ProductID INT PRIMARY KEY AUTO_INCREMENT , 
//              ProductName varchar(50), 
//              Price DECIMAL(10,2) , 
//              StockQuantity INT,

//               SupplierID INT,
//                FOREIGN KEY(SupplierID)REFERENCES Suppliers(SupplierID) )
               
// CREATE TABLE Sales (
//     SaleID INT PRIMARY KEY AUTO_INCREMENT,
//     ProductID INT,
//     FOREIGN KEY(ProductID) REFERENCES Products(productID),
//     QuantitySold INT,
//     SaleDate DATE
// )
