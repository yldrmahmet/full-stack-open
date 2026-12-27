import { test, expect, beforeEach, describe } from "@playwright/test";
import { loginWith, createBlog } from "./helper";

describe("Blog app", () => {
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

  test("Login form is shown", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();
    await expect(page.getByLabel("username")).toBeVisible();
    await expect(page.getByLabel("password")).toBeVisible();
    await expect(page.getByRole("button", { name: "login" })).toBeVisible();
  });

  describe("Login", () => {
    beforeEach(async ({ page }) => {
      await page.goto("/login");
    });
    test("succeeds with correct credentials", async ({ page }) => {
      await loginWith(page, "yldrmahmet", "yldrmahmet");
      await expect(
        page.getByRole("button", { name: "logout (Ahmet Yıldırım)" }),
      ).toBeVisible();
      await expect(page).toHaveURL("/");
    });

    test("fails with wrong credentials", async ({ page }) => {
      await loginWith(page, "yldrmahmet", "wrong");

      const errorDiv = page.locator(".error");
      await expect(errorDiv).toContainText("invalid username or password");
      await expect(errorDiv).toHaveCSS("border-style", "solid");
      await expect(errorDiv).toHaveCSS("color", "rgb(255, 0, 0)");

      await expect(
        page.getByRole("button", { name: "logout (Ahmet Yıldırım)" }),
      ).not.toBeVisible();
      await expect(page).toHaveURL("/login");
    });
  });

  describe("When logged in", () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, "yldrmahmet", "yldrmahmet");
    });

    test("a new blog can be created", async ({ page }) => {
      await createBlog(page, {
        title: "test blog",
        author: "test author",
        url: "http://test.url",
      });

      await expect(page.getByText("New blog added.")).toBeVisible();
      await expect(page.getByRole("link", { name: "test blog" })).toBeVisible();
    });

    describe("and a blog exists", () => {
      beforeEach(async ({ page }) => {
        await createBlog(page, {
          title: "test blog",
          author: "test author",
          url: "http://test.url",
        });
        await page.getByRole("link", { name: "test blog" }).click();
      });

      test("a blog can be liked", async ({ page }) => {
        await page.getByRole("button", { name: "like" }).click();
        await expect(page.getByText("likes: 1")).toBeVisible();
        await expect(page.getByText("You liked blog.")).toBeVisible();
      });

      test("a blog can be deleted", async ({ page }) => {
        page.on("dialog", (dialog) => dialog.accept());
        await page.getByRole("button", { name: "remove" }).click();
        await expect(page.getByText("Removed blog.")).toBeVisible();
        await expect(page.getByText("test blog")).not.toBeVisible();
        await expect(page).toHaveURL("/");
      });

      test("only the user who added a blog sees its remove button", async ({
        page,
        request,
      }) => {
        await page.getByRole("button", { name: "logout" }).click();

        await request.post("/api/users", {
          data: {
            name: "Mehmet Yıldırım",
            username: "mehmet",
            password: "mehmet",
          },
        });
        await loginWith(page, "mehmet", "mehmet");
        await page.getByRole("link", { name: "test blog" }).click();
        await expect(page.getByText("http://test.url")).toBeVisible();
        await expect(
          page.getByRole("button", { name: "remove" }),
        ).not.toBeVisible();
      });
    });
  });
});
