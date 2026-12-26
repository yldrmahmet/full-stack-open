import { render, screen } from "@testing-library/react";
import NoteForm from "./NoteForm";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";

test("<NoteForm /> updates parent state and calls onSubmit", async () => {
  const createNote = vi.fn();
  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <NoteForm createNote={createNote} />
    </MemoryRouter>,
  );

  const input = screen.getByPlaceholderText("write note content here");
  const sendButton = screen.getByText("save");

  await user.type(input, "testing a form...");
  await user.click(sendButton);

  expect(createNote.mock.calls).toHaveLength(1);
  expect(createNote.mock.calls[0][0].content).toBe("testing a form...");
  expect(createNote.mock.calls[0][0].important).toBe(true);
});
