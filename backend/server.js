const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   FRONTEND STATIC FILES
========================= */

app.use(
    express.static(
        path.join(__dirname, 'frontend')
    )
);

/* =========================
   MYSQL CONNECTION
========================= */

const db = mysql.createConnection({

    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {

    if (err) {

        console.log(err);

    } else {

        console.log('MySQL Connected');
    }
});

/* =========================
   GET ALL DELIVERIES
========================= */

app.get('/deliveries', (req, res) => {

    const sql =
        'SELECT * FROM deliveries ORDER BY id DESC';

    db.query(sql, (err, result) => {

        if (err) {

            return res.status(500).json(err);
        }

        res.json(result);
    });
});

/* =========================
   CREATE DELIVERY
========================= */

app.post('/create-delivery', (req, res) => {

    const { customerName, product, address } =
        req.body;

    const orderId =
        'ORD' +
        Math.floor(10000 + Math.random() * 90000);

    const sql = `
        INSERT INTO deliveries
        (customerName, product, address, status, orderId)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(

        sql,

        [
            customerName,
            product,
            address,
            'Order Placed',
            orderId
        ],

        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json(err);
            }

            res.json({

                message: 'Delivery Created',
                orderId
            });
        }
    );
});

/* =========================
   UPDATE STATUS
========================= */

app.put('/update-status/:id', (req, res) => {

    const { status } = req.body;

    const sql =
        'UPDATE deliveries SET status=? WHERE id=?';

    db.query(

        sql,

        [status, req.params.id],

        (err, result) => {

            if (err) {

                return res.status(500).json(err);
            }

            res.json({

                message: 'Status Updated'
            });
        }
    );
});

/* =========================
   TRACK ORDER BY ORDER ID
========================= */

app.get('/track/:orderId', (req, res) => {

    const sql =
        'SELECT * FROM deliveries WHERE orderId=?';

    db.query(

        sql,

        [req.params.orderId],

        (err, result) => {

            if (err) {

                return res.status(500).json(err);
            }

            res.json(result);
        }
    );
});

/* =========================
   HOME PAGE
========================= */

app.get('/', (req, res) => {

    res.sendFile(

        path.join(
            __dirname,
            'frontend',
            'index.html'
        )
    );
});

/* =========================
   SERVER
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);
});