import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BlogForm from "./BlogForm";

describe("<BlogForm />", () => {
  test("clicking the save button calls event handler with the right details", async () => {
    const createBlog = vi.fn();
    render(<BlogForm createBlog={createBlog} />);

    const title = screen.getByLabelText("title");
    const author = screen.getByLabelText("author");
    const url = screen.getByLabelText("url");

    const user = userEvent.setup();
    await user.type(title, "blog1");
    await user.type(author, "author1");
    await user.type(url, "https://url1.com");

    const button = screen.getByText("save");
    await user.click(button);

    expect(createBlog.mock.calls).toHaveLength(1);
    expect(createBlog.mock.calls[0][0].title).toBe("blog1");
    expect(createBlog.mock.calls[0][0].author).toBe("author1");
    expect(createBlog.mock.calls[0][0].url).toBe("https://url1.com");
  });
});
