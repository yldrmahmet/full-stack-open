const { test, expect, describe, beforeEach } = require("@playwright/test");

beforeEach(async ({ page }) => {
  await page.goto("http://localhost:5173");
});

describe("Note app", () => {
  test("front page can be opened", async ({ page }) => {
    const locator = page.getByRole("heading", { name: "Notes" });
    await expect(locator).toBeVisible();
    await expect(
      page.getByText(
        "Note app, Department of Computer Science, University of Helsinki 2025",
      ),
    ).toBeVisible();
  });

  test("user can log in", async ({ page }) => {
    await page.getByRole("button", { name: "log in" }).click();
    await page.getByLabel("username").fill("root");
    await page.getByLabel("password").fill("sekret");
    await page.getByRole("button", { name: "login" }).click();

    await expect(page.getByText("logged in")).toBeVisible();
  });

  describe("when logged in", () => {
    beforeEach(async ({ page }) => {
      await page.getByRole("button", { name: "log in" }).click();
      await page.getByLabel("username").fill("root");
      await page.getByLabel("password").fill("sekret");
      await page.getByRole("button", { name: "login" }).click();
    });

    test("a new note can be created", async ({ page }) => {
      await page.getByRole("button", { name: "new note" }).click();
      await page.getByRole("textbox").fill("a note created by playwright");
      await page.getByRole("button", { name: "save" }).click();
      await expect(
        page
          .getByRole("listitem")
          .filter({ hasText: "a note created by playwright" }),
      ).toBeVisible();
    });
  });
});
