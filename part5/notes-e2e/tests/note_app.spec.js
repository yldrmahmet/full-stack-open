import { test, expect, describe, beforeEach } from "@playwright/test";
import { loginWith, createNote } from "./helper";

beforeEach(async ({ page, request }) => {
  await request.post("/api/testing/reset");
  await request.post("/api/users", {
    data: {
      name: "Ahmet Yıldırım",
      username: "yldrmahmet",
      password: "yldrmahmet",
    },
  });
  await page.goto("/");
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
    await loginWith(page, "yldrmahmet", "yldrmahmet");
    await expect(page.getByText("logged in")).toBeVisible();
  });

  test("login fails with wrong password", async ({ page }) => {
    await loginWith(page, "yldrmahmet", "wrong");

    await expect(page.getByText("invalid username or password")).toBeVisible();

    const errorDiv = page.locator(".error");
    await expect(errorDiv).toContainText("invalid username or password");
    await expect(errorDiv).toHaveCSS("border-style", "solid");
    await expect(errorDiv).toHaveCSS("color", "rgb(255, 0, 0)");

    await expect(page.getByText("Ahmet Yıldırım logged in")).not.toBeVisible();
  });

  describe("when logged in", () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, "yldrmahmet", "yldrmahmet");
    });

    test("a new note can be created", async ({ page }) => {
      await createNote(page, "a note created by playwright");
      await expect(
        page
          .getByRole("listitem")
          .filter({ hasText: "a note created by playwright" }),
      ).toBeVisible();
    });

    describe("and several notes exists", () => {
      beforeEach(async ({ page }) => {
        await createNote(page, "first note");
        await createNote(page, "second note");
        await createNote(page, "third note");
      });

      test("one of those can be made nonimportant", async ({ page }) => {
        const secondNoteElement = page
          .getByRole("listitem")
          .filter({ hasText: "second note" });

        await secondNoteElement
          .getByRole("button", { name: "make no important" })
          .click();

        await expect(
          secondNoteElement.getByText("make important"),
        ).toBeVisible();
      });
    });
  });
});
