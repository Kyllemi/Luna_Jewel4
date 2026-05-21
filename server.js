const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

function readData(fileName){

    const data = fs.readFileSync(
        "data/" + fileName,
        "utf8"
    );

    return JSON.parse(data);
}

function writeData(fileName, data){

    fs.writeFileSync(
        "data/" + fileName,
        JSON.stringify(data, null, 2)
    );
}

app.get("/api/products", function(req, res){

    res.json(
        readData("products.json")
    );
});

app.post("/api/products", function(req, res){

    const products = readData("products.json");

    const newProduct = {
        id: Date.now(),
        name: req.body.name,
        type: req.body.type,
        price: Number(req.body.price),
        popularity: Number(req.body.popularity),
        description: req.body.description,
        image: req.body.image
    };

    products.push(newProduct);

    writeData("products.json", products);

    res.json({
        message: "Товар додано",
        product: newProduct
    });
});

app.put("/api/products/:id", function(req, res){

    const products = readData("products.json");

    const id = Number(req.params.id);

    const productIndex = products.findIndex(product =>
        product.id === id
    );

    if(productIndex === -1){
        return res.status(404).json({
            message: "Товар не знайдено"
        });
    }

    products[productIndex] = {
        ...products[productIndex],
        name: req.body.name,
        type: req.body.type,
        price: Number(req.body.price),
        popularity: Number(req.body.popularity),
        description: req.body.description,
        image: req.body.image
    };

    writeData("products.json", products);

    res.json({
        message: "Товар оновлено",
        product: products[productIndex]
    });
});

app.delete("/api/products/:id", function(req, res){

    let products = readData("products.json");

    const id = Number(req.params.id);

    const exists = products.find(product =>
        product.id === id
    );

    if(!exists){
        return res.status(404).json({
            message: "Товар не знайдено"
        });
    }

    products = products.filter(product =>
        product.id !== id
    );

    writeData("products.json", products);

    res.json({
        message: "Товар видалено"
    });
});

app.get("/api/news", function(req, res){

    res.json(
        readData("news.json")
    );
});

app.get("/api/users", function(req, res){

    res.json(
        readData("users.json")
    );
});

app.get("/api/ads", function(req, res){

    res.json(
        readData("ad.json")
    );
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});