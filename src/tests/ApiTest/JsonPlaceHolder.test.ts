import { test, expect } from "../../core/baseTest";

test.describe("API test suite >", () => {
  test(`should create simple user`, async ({ jsonPlaceHolder }) => {
    const users = await jsonPlaceHolder.createUsers(10);
    expect(users).toHaveLength(10);
    for (const { status, body } of users) {
      expect(status).toBe(201);
      expect(body).toHaveProperty("id");
    }
  });

  test(`should create simple todo`, async ({ jsonPlaceHolder }) => {
    const todos = await jsonPlaceHolder.createTodos(20);
    expect(todos).toHaveLength(20);
    for (const { status, body } of todos) {
      expect(status).toBe(201);
      expect(body).toHaveProperty("id");
    }
  });
});
