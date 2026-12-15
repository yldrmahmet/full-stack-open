import { screen, render } from "@testing-library/react";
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
});
