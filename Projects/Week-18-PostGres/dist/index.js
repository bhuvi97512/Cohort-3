import { Client } from "pg";
import express from "express";
const app = express();
app.use(express.json());
const pgClient = new Client("postgresql://neondb_owner:npg_s8gtdiS0ZnDk@ep-polished-shape-beqx2xrb-pooler.c-9.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require");
pgClient.connect();
// const pgClient = new Client({
//     user: "neondb_owner",
//     password: "weWg5ki2xiyB",
//     port: 5432,
//     host: "ep-polished-shape-beqx2xrb-pooler.c-9.us-east-2.aws.neon.tech",
//     database: "neondb",
//  ssl: true
// })
// async function main() {
//     await pgClient.connect();
//     const response = await pgClient.query("UPDATE users SET username = 'Bhuvi' WHERE id = 2 ");
//     console.log(response.rows);
// }
// main();
app.post("/signup", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const email = req.body.email;
    try {
        // const insertQuery = `INSERT INTO users (username, email, password) VALUES ('${username}', '${email}', '${password}');`
        // To solve the SQL INJECTION 
        const insertQuery = `INSERT INTO users (username, email, password) VALUES ($1, $2, $3);`;
        const response = await pgClient.query(insertQuery, [username, email, password]);
        res.json({
            message: "You have signed up"
        });
    }
    catch (e) {
        console.log(e);
        res.json({
            message: "Error while signing up"
        });
    }
});
app.listen(3000);
/*
//SQL INJECTION

INSERT INTO users (username, email, password) VALUES ('Mayankk1132123332', 'mayankk32233@gmail.com', 'hello123' );
DELETE  FROM users;
INSERT INTO users (username, password, email) VALUES ('12341234', '123123', '123123');
*/ 
//# sourceMappingURL=index.js.map