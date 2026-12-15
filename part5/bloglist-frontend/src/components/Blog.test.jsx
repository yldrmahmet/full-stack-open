import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Blog from "./Blog";

describe("<Blog />", () => {
  test("renders title and author, but not url or likes by default", () => {
    const blog = {
      title: "blog1",
      author: "author1",
      url: "url1",
      likes: 10,
    };

    render(<Blog blog={blog} />);
    screen.debug();

    const titleWithAuthor = screen.getByText(`${blog.title} ${blog.author}`);
    const likes = screen.queryByText(`likes: ${blog.likes}`);
    const url = screen.queryByText(`${blog.url}`);

    expect(titleWithAuthor).toBeDefined();
    expect(likes).toBeNull();
    expect(url).toBeNull();
  });

  test("after clicking the button, details are displayed", async () => {
    const blog = {
      title: "blog1",
      author: "author1",
      url: "url1",
      likes: 10,
    };

    render(<Blog blog={blog} />);

    const user = userEvent.setup();
    const button = screen.getByText("view");
    await user.click(button);

    const likes = screen.getByText(`likes: ${blog.likes}`);
    const url = screen.getByText(`${blog.url}`);

    expect(likes).toBeDefined();
    expect(url).toBeDefined();
  });

  test("clicking the like button twice calls event handler twice", async () => {
    const blog = {
      title: "blog1",
      author: "author1",
      url: "url1",
      likes: 10,
    };

    const mockHandler = vi.fn();

    render(<Blog blog={blog} likeBlog={mockHandler} />);

    const user = userEvent.setup();
    const detailsButton = screen.getByText("view");
    await user.click(detailsButton);

    const likeButton = screen.getByText("like");
    await user.click(likeButton);

    console.log(mockHandler.mock.calls);
    expect(mockHandler.mock.calls).toHaveLength(1);
    await user.click(likeButton);
    expect(mockHandler.mock.calls).toHaveLength(2);
  });
});
