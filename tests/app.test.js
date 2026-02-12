const request = require("supertest");
const { app, server } = require("../index");

afterAll(() => {
  server.close();
});

test("GET / zwraca status 200", async () => {
  const res = await request(app).get("/");
  expect(res.statusCode).toBe(200);
});

test("GET /products zwraca format JSON", async () => {
  const res = await request(app).get("/products");
  expect(res.type).toBe("application/json");
});
