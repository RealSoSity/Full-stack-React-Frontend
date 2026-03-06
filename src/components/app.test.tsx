import { beforeEach, describe, expect, it } from "vitest";
import App from "../App";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";

describe("/App", () => {
  beforeEach(() => {
    cleanup();
  });

  it("Integate Form and Result and delete and restore.", async () => {
    render(<App />);

    const numberOfDev = 2;
    const fullName1 = "Tana";
    const fullName2 = "Smart";
    const fullNameTextField = screen.getByRole("textbox", {
      name: /fullName/i
    }) as HTMLInputElement;
    const emailTextField = screen.getByRole("textbox", {
      name: "email",
    }) as HTMLInputElement;
    const ageTextField = screen.getByRole("spinbutton", {
      name: /age/i,
    }) as HTMLInputElement;
    const roleSelection = screen.getByRole("combobox", {
      name: /role/i,
    }) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: "Submit",
    }) as HTMLButtonElement;

    // Act
    fireEvent.change(fullNameTextField, { target: { value: fullName1 } });
    fireEvent.change(emailTextField, { target: { value: "pee@gmail.com" } });
    fireEvent.change(ageTextField, { target: { value: 11 } });
    fireEvent.change(roleSelection, { target: { value: "frontend" } });
    fireEvent.click(submitButton);
    await waitFor(() => {}, { timeout: 2000 });

    fireEvent.change(fullNameTextField, { target: { value: fullName2 } });
    fireEvent.change(emailTextField, { target: { value: "A@gmail.com" } });
    fireEvent.change(ageTextField, { target: { value: 20 } });
    fireEvent.change(roleSelection, { target: { value: "backend" } });
    fireEvent.click(submitButton);
    await waitFor(() => {}, { timeout: 2000 });

    const results = screen.getAllByRole("listitem");
    expect(results.length).toEqual(numberOfDev);

    const resultButtons = screen.getAllByRole("button", {
      name: "resultButton",
    });
    fireEvent.click(resultButtons[0]);

    const undoButton = screen.getAllByText("Undo");
    fireEvent.click(undoButton[0]);
  });
});
