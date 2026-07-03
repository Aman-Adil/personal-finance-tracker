const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const db = new Pool({
    host: "localhost",
    user: "postgres",
    password: "root123",
    database: "crud_db",
    port: 5432
});

db.connect()
    .then(() => console.log("Database Connected"))
    .catch(err => console.log(err));


// ---------------- GET ----------------

app.get("/expenses", async (req, res) => {

    try {

        const result = await db.query(
            "SELECT * FROM expenses ORDER BY id"
        );

        res.json(result.rows);

    } catch (err) {

        console.log(err);
        res.status(500).json({ message: "Server Error" });

    }

});


// ---------------- POST ----------------

app.post("/expenses", async (req, res) => {

    try {

        const { title, amount, category, date } = req.body;

        await db.query(
            `INSERT INTO expenses(title, amount, category, date)
             VALUES($1,$2,$3,$4)`,
            [title, amount, category, date]
        );

        res.json({
            message: "Expense Added"
        });

    } catch (err) {

        console.log(err);
        res.status(500).json({ message: "Server Error" });

    }

});


// ---------------- PUT ----------------

app.put("/expenses/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const { title, amount, category, date } = req.body;

        await db.query(
            `UPDATE expenses
             SET title=$1,
                 amount=$2,
                 category=$3,
                 date=$4
             WHERE id=$5`,
            [title, amount, category, date, id]
        );

        res.json({
            message: "Expense Updated"
        });

    } catch (err) {

        console.log(err);
        res.status(500).json({ message: "Server Error" });

    }

});


// ---------------- DELETE ----------------

app.delete("/expenses/:id", async (req, res) => {

    try {

        const id = req.params.id;

        await db.query(
            "DELETE FROM expenses WHERE id=$1",
            [id]
        );

        res.json({
            message: "Expense Deleted"
        });

    } catch (err) {

        console.log(err);
        res.status(500).json({ message: "Server Error" });

    }

});


app.listen(port, () => {

    console.log(`Server running on port ${port}`);

});