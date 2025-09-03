// Connect to the TelTechDb database
use TelTechDb;

// Drop the collection if it already exists (optional, for rerun purposes)
db.product.drop();

// Create the product collection and insert sample data
db.product.insertMany([
    {
        "productId": 1,
        "name": "Smartphone",
        "category": "Electronics",
        "price": 699.99,
        "stockQuantity": 50,
        "features": {
            "brand": "TechBrand",
            "screenSize": "6.5 inches",
            "batteryLife": "24 hours"
        },
        "createdAt": new Date(),
        "updatedAt": new Date()
    },
    {
        "productId": 2,
        "name": "Laptop",
        "category": "Electronics",
        "price": 999.99,
        "stockQuantity": 30,
        "features": {
            "brand": "CompTech",
            "processor": "Intel i7",
            "ram": "16GB",
            "storage": "512GB SSD"
        },
        "createdAt": new Date(),
        "updatedAt": new Date()
    },
    {
        "productId": 3,
        "name": "Wireless Headphones",
        "category": "Accessories",
        "price": 199.99,
        "stockQuantity": 100,
        "features": {
            "brand": "SoundTech",
            "batteryLife": "20 hours",
            "noiseCancellation": true
        },
        "createdAt": new Date(),
        "updatedAt": new Date()
    },
    {
        "productId": 4,
        "name": "Smartwatch",
        "category": "Wearables",
        "price": 249.99,
        "stockQuantity": 40,
        "features": {
            "brand": "TimeTech",
            "waterResistant": true,
            "heartRateMonitor": true
        },
        "createdAt": new Date(),
        "updatedAt": new Date()
    }
]);

// Display all documents in the collection
printjson(db.product.find().toArray());
