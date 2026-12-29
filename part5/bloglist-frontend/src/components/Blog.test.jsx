import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Blog from "./Blog";

const blog = {
  title: "blog1",
  author: "author1",
  url: "url1",
  likes: 10,
  user: { username: "username1", name: "name1" },
};

describe("<Blog />", () => {
  test("Blog information and the number of likes are displayed to unauthenticated users, buttons are not displayed", () => {
    render(<Blog blog={blog} />);
    screen.debug();

    const title = screen.getByText(`${blog.title}`);
    const author = screen.getByText(`by ${blog.author}`);
    const likes = screen.getByText(`${blog.likes} likes`);
    const url = screen.getByText(`${blog.url}`);

    expect(title).toBeDefined();
    expect(author).toBeDefined();
    expect(likes).toBeDefined();
    expect(url).toBeDefined();

    const buttons = screen.queryAllByRole("button");
    expect(buttons).toHaveLength(0);
  });

  test("Authenticated users who are not the blog’s creator are shown only the like button", () => {
    // in this test, user is not creator of this blog
    render(
      <Blog blog={blog} user={{ username: "username2", name: "name2" }} />,
    );

    const buttons = screen.queryAllByRole("button");
    const likeButton = screen.getByRole("button", { name: "like" });

    expect(buttons).toHaveLength(1);
    expect(likeButton).toBeDefined();
  });

  test("clicking the like button twice calls event handler twice", async () => {
    const mockHandler = vi.fn();

    render(
      <Blog
        blog={blog}
        user={{ username: "username2", name: "name2" }}
        likeBlog={mockHandler}
      />,
    );

    const user = userEvent.setup();

    const likeButton = screen.getByRole("button", { name: "like" });
    await user.click(likeButton);
    expect(mockHandler.mock.calls).toHaveLength(1);
    await user.click(likeButton);
    expect(mockHandler.mock.calls).toHaveLength(2);
  });

  test("The blog’s creator is also shown the delete button", () => {
    // in this test, user is creator of this blog
    render(
      <Blog blog={blog} user={{ username: "username1", name: "name1" }} />,
    );

    const buttons = screen.queryAllByRole("button");
    const likeButton = screen.getByRole("button", { name: "like" });
    const removeButton = screen.getByRole("button", { name: "remove" });

    expect(buttons).toHaveLength(2);
    expect(likeButton).toBeDefined();
    expect(removeButton).toBeDefined();
  });
});
