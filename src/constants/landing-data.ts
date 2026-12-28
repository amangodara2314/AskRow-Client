export const databases = [
  { id: "prod", name: "Production", type: "PostgreSQL", last: "2 min ago" },
  { id: "analytics", name: "Analytics", type: "PostgreSQL", last: "1 hour ago" },
  { id: "store", name: "Store", type: "MySQL", last: "Yesterday" },
];

export type Query = { q: string; sql: string; head: [string, string]; rows: [string, number][]; answer: string };

const nov = "created_at >= '2026-11-01' AND o.created_at < '2026-12-01'";

export const queries: Query[] = [
  { q: "What were our top 5 best-selling products last month?", head: ["Product", "Units"],
    sql: `SELECT p.name, SUM(oi.quantity) AS units\nFROM order_items oi\nJOIN orders o ON o.id = oi.order_id\nJOIN products p ON p.id = oi.product_id\nWHERE o.${nov}\nGROUP BY p.id, p.name\nORDER BY units DESC\nLIMIT 5;`,
    rows: [["Desk Lamp", 412], ["Bottle", 388], ["Notebook", 351], ["Keyboard", 297], ["Tote", 264]], answer: "Desk Lamp led with 412 units." },
  { q: "Show monthly revenue for the last six months.", head: ["Month", "Revenue"],
    sql: "SELECT EXTRACT(MONTH FROM created_at) AS month,\n       SUM(total) AS revenue\nFROM orders\nWHERE created_at >= '2026-06-01'\n  AND created_at < '2026-12-01'\nGROUP BY EXTRACT(MONTH FROM created_at)\nORDER BY month;",
    rows: [["Jun", 48200], ["Jul", 51900], ["Aug", 49700], ["Sep", 56300], ["Oct", 61800], ["Nov", 72400]], answer: "November was the strongest month at 72,400." },
  { q: "Which customers have placed the most orders?", head: ["Customer", "Orders"],
    sql: "SELECT c.name, COUNT(*) AS orders\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name\nORDER BY orders DESC\nLIMIT 4;",
    rows: [["#1042", 38], ["#0877", 31], ["#2310", 27], ["#0415", 22]], answer: "Customer #1042 placed the most orders: 38." },
  { q: "Compare sales across different regions.", head: ["Region", "Sales"],
    sql: "SELECT region, SUM(total) AS sales\nFROM orders\nGROUP BY region\nORDER BY sales DESC;",
    rows: [["North", 182000], ["South", 149000], ["West", 131000], ["East", 97000]], answer: "North leads sales and East trails." },
];
