import pkg from "pg";
const { Pool } = pkg;

// Cambiá estas variables con tu configuración local
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "Forrajeria",
  password: "velez2010",
  port: 5432,
});

export default pool;
