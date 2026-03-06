import type { Developer } from "../types/developer";

interface resultsProps {
  results: Developer[];
  onButton: (uuid: string) => void;
  buttonText: string;
}

export const Results = ({ results, onButton, buttonText }: resultsProps) => {
  return (
    <ul aria-label="list">
      {results.map((v) => (
        <li aria-label={v.id}>
          {v.fullName} {v.email} {v.age} {v.role}
          <button style={{ marginLeft: "1rem" }}
            name="resultButton"
            aria-label="resultButton"
            onClick={() => {
              onButton(v.id);
            }}
          >
            {buttonText}
          </button>
        </li>
      ))}
    </ul>
  );
};
