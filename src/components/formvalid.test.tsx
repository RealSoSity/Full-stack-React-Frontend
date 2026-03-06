import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import { FormValidated } from "./form-validated";

describe("components/form-validated", () => {
  const onSubmit = vi.fn();

  beforeEach(() => {
    cleanup();
  });

  it("should show fullname at fullName text field when provide fullname", () => {
    render(<FormValidated onSubmit={onSubmit} />);

    //Arrange
    const fullName = "Tana";
    const fullNameTextField = screen.getByRole("textbox", {
      name: "fullName",
    }) as HTMLInputElement;
    const emailTextField = screen.getByRole("textbox", {
      name: "email",
    }) as HTMLInputElement;
    const ageTextField = screen.getByRole("spinbutton", {
      name: "age",
    }) as HTMLInputElement;
    const roleSelection = screen.getByRole("combobox", {
      name: "role",
    }) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: "Submit",
    }) as HTMLButtonElement;

    // Act
    fireEvent.change(fullNameTextField, { target: { value: fullName } });
    fireEvent.change(emailTextField, { target: { value: "pee@gmail.com" } });
    fireEvent.change(ageTextField, { target: { value: 11 } });
    fireEvent.change(roleSelection, { target: { value: "frontend" } });
    fireEvent.click(submitButton);

    //Assert
    expect(fullNameTextField.value).toEqual("Tana");
  });

  it("should call onSubmit function when a user click on submit button", () => {
    render(<FormValidated onSubmit={onSubmit} />);

    //Arrange
    const fullName = "Tana";
    const fullNameTextField = screen.getByRole("textbox", {
      name: "fullName",
    }) as HTMLInputElement;
    const emailTextField = screen.getByRole("textbox", {
      name: "email",
    }) as HTMLInputElement;
    const ageTextField = screen.getByRole("spinbutton", {
      name: "age",
    }) as HTMLInputElement;
    const roleSelection = screen.getByRole("combobox", {
      name: "role",
    }) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: "Submit",
    }) as HTMLButtonElement;

    // Act
    fireEvent.change(fullNameTextField, { target: { value: fullName } });
    fireEvent.change(emailTextField, { target: { value: "pee@gmail.com" } });
    fireEvent.change(ageTextField, { target: { value: 11 } });
    fireEvent.change(roleSelection, { target: { value: "frontend" } });
    fireEvent.click(submitButton);

    //Assert
    expect(onSubmit).toBeCalled();
    // expect(onSubmit).toBeCalledWith({fullName});
  });
  it("should show form error when data is undefined.", async () => {
    render(<FormValidated onSubmit={onSubmit} />);

    //Arrange
    const fullName = "";
    const fullNameTextField = screen.getByRole("textbox", {
      name: "fullName",
    }) as HTMLInputElement;
    const emailTextField = screen.getByRole("textbox", {
      name: "email",
    }) as HTMLInputElement;
    const ageTextField = screen.getByRole("spinbutton", {
      name: "age",
    }) as HTMLInputElement;
    const roleSelection = screen.getByRole("combobox", {
      name: "role",
    }) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: "Submit",
    }) as HTMLButtonElement;

    // Act
    fireEvent.change(fullNameTextField, { target: { value: fullName } });
    fireEvent.change(emailTextField, { target: { value: "" } });
    fireEvent.change(ageTextField, { target: { value: 9 } });
    fireEvent.change(roleSelection, { target: { value: "" } });
    fireEvent.click(submitButton);

    //Assert
    expect(onSubmit).toBeCalled();
    await waitFor(() => {
      expect(screen.queryByRole('alert', {name: /email-alert/i})).toBeTruthy();
    })
    // expect(onSubmit).toBeCalledWith({fullName});
  });
});
