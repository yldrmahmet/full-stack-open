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
    await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();
    await expect(page.getByLabel("username")).toBeVisible();
    await expect(page.getByLabel("password")).toBeVisible();
    await expect(page.getByRole("button", { name: "login" })).toBeVisible();
  });

  describe("Login", () => {
    test("succeeds with correct credentials", async ({ page }) => {
      await loginWith(page, "yldrmahmet", "yldrmahmet");
      await expect(page.getByText("Ahmet Yıldırım logged in")).toBeVisible();
    });

    test("fails with wrong credentials", async ({ page }) => {
      await loginWith(page, "yldrmahmet", "wrong");

      const errorDiv = page.locator(".error");
      await expect(errorDiv).toContainText("invalid username or password");
      await expect(errorDiv).toHaveCSS("border-style", "solid");
      await expect(errorDiv).toHaveCSS("color", "rgb(255, 0, 0)");

      await expect(
        page.getByText("Ahmet Yıldırım logged in"),
      ).not.toBeVisible();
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

      await expect(page.getByText("test blog test author")).toBeVisible();
      await expect(page.getByRole("button", { name: "view" })).toBeVisible();
    });

    describe("and a blog exists", () => {
      beforeEach(async ({ page }) => {
        await createBlog(page, {
          title: "test blog",
          author: "test author",
          url: "http://test.url",
        });
      });

      test("a blog can be liked", async ({ page }) => {
        await page.getByRole("button", { name: "view" }).click();
        await page.getByRole("button", { name: "like" }).click();
        await expect(page.getByText("likes: 1")).toBeVisible();
        await expect(page.getByText("You liked blog.")).toBeVisible();
      });

      test("a blog can be deleted", async ({ page }) => {
        await page.getByRole("button", { name: "view" }).click();
        page.on("dialog", (dialog) => dialog.accept());
        await page.getByRole("button", { name: "remove" }).click();
        await expect(page.getByText("test blog test author")).not.toBeVisible();
        await expect(page.getByText("http://test.url")).not.toBeVisible();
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
        await page.getByRole("button", { name: "view" }).click();
        await expect(page.getByText("http://test.url")).toBeVisible();
        await expect(
          page.getByRole("button", { name: "remove" }),
        ).not.toBeVisible();
      });
    });

    describe("and several blogs exist", () => {
      beforeEach(async ({ page }) => {
        await createBlog(page, {
          title: "test blog1",
          author: "test author1",
          url: "http://test1.url",
        });
        await createBlog(page, {
          title: "test blog2",
          author: "test author2",
          url: "http://test2.url",
        });
        await createBlog(page, {
          title: "test blog3",
          author: "test author3",
          url: "http://test3.url",
        });
      });

      test("blogs are ordered by likes, most liked first", async ({ page }) => {
        const blog1 = page
          .locator(".blog")
          .filter({ hasText: "test blog1 test author1" });
        const blog2 = page
          .locator(".blog")
          .filter({ hasText: "test blog2 test author2" });
        const blog3 = page
          .locator(".blog")
          .filter({ hasText: "test blog3 test author3" });

        await blog1.getByRole("button", { name: "view" }).click();
        await blog2.getByRole("button", { name: "view" }).click();
        await blog3.getByRole("button", { name: "view" }).click();

        await blog3.getByRole("button", { name: "like" }).click();
        await expect(blog3.getByText("likes: 1")).toBeVisible();

        await blog3.getByRole("button", { name: "like" }).click();
        await expect(blog3.getByText("likes: 2")).toBeVisible();

        await blog2.getByRole("button", { name: "like" }).click();
        await expect(blog2.getByText("likes: 1")).toBeVisible();

        const blogs = page.locator(".blog");
        await expect(blogs).toContainText([
          "test blog3",
          "test blog2",
          "test blog1",
        ]);
      });
    });
  });
});
