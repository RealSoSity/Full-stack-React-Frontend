import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Developer } from "../types/developer";
import { Results } from "./results";

describe("components/results", () => {
  const uuid1 = crypto.randomUUID();
  const uuid2 = crypto.randomUUID();
  const uuid3 = crypto.randomUUID();
  const developers: Developer[] = [
    {
      id: uuid1,
      fullName: "Perapat",
      email: "P@gmail.com",
      age: 5,
      role: "backend",
    },
    {
      id: uuid2,
      fullName: "A",
      email: "A@gmail.com",
      age: 18,
      role: "frontend",
    },
    {
      id: uuid3,
      fullName: "WangYi Tang",
      email: "wangmail.com",
      age: 20,
      role: "front end",
    },
  ];

  const listNull: Developer[] = [];

  const onClick = vi.fn();

  beforeEach(() => {
    cleanup();
  });

  it("Should add result into Results", () => {
    render(
      <Results results={developers} onButton={onClick} buttonText="Button" />,
    );

    const head = screen.getAllByRole("listitem");

    //Assert
    expect(head).toBeDefined();
  });
  
  it("Results should to be Empty.", () => {
    render(
      <Results results={listNull} onButton={onClick} buttonText="Button" />,
    );

    screen.debug();

    const ul = screen.getByRole("list", {name: "list"}).innerHTML;

    //Assert
    expect(ul).toEqual("");
  });

  it("Result info should correct", () => {
    render(
      <Results results={developers} onButton={onClick} buttonText="Button" />,
    );

    const listitem = screen.getByRole("listitem", { name: uuid1 });

    expect(listitem).not.toBeNull();
  });

  it("Should call onDelete when user click delete button.", () => {
    render(
      <Results results={developers} onButton={onClick} buttonText="Button" />,
    );

    const button = screen.getAllByRole("button", { name: "resultButton" });

    fireEvent.click(button[0]);
    fireEvent.click(button[1]);

    expect(onClick).toBeCalled();
  });
});
