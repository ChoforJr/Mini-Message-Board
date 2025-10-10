#! /usr/bin/env node

import { Client } from "pg";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  username VARCHAR ( 255 ),
  text VARCHAR ( 255 ),
  added TIMESTAMP DEFAULT NOW()
);

INSERT INTO messages (username,text) 
VALUES
  ('Bryan','I am the first to arrive'),
  ('Odin','I am the god of thunder'),
  ('Damon','I am friends with Nikaulus Michaelson');
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.argv[2] || process.env.DATABASE_URL,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
