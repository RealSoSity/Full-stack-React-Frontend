import { useEffect, useState } from "react";
import "./App.css";
import { FormValidated } from "./components/form-validated";
import { Login } from "./components/login";
import type { Developer } from "./types/developer";
import { Results } from "./components/results";
import axios from "axios";

function App() {
  const [results, setResults] = useState<Developer[]>([]);
  const [trash, setTrash] = useState<Developer[]>([]);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const handleLoginSuccess = (success: boolean) => {
    setLoginSuccess(success);
  };

  const getToken = () => {
    return localStorage.getItem("access_token");
  };

  const handleFormSubmit = async (data: Developer) => {
    await axios.post("http://localhost:3000/employee/", {
      fullName: data.fullName,
      email: data.email,
      age: data.age,
      role: data.role,
    });
    getUserAccount();
  };

  const getUserAccount = async () => {
    const users = await axios.get("http://localhost:3000/employee/", {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    });

    console.log(users);
    setResults(users.data);
  };

  const handleDelete = async (id: string) => {
    await axios.delete(`http://localhost:3000/employee/${id}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    });
    getUserAccount();
  };

  useEffect(() => {
    if (getToken()) {
      setLoginSuccess(true);
      getUserAccount();
    }
  }, []);

  return (
    <>
      <div>
        <h1>User APP</h1>
        {!loginSuccess && <Login onSuccess={handleLoginSuccess} />}
        {loginSuccess && (
          <div>
            <FormValidated
              onSubmit={(output) => {
                handleFormSubmit(output);
              }}
            />
            {results.length === 0 ? (
              <h3>No Result</h3>
            ) : (
              <div>
                <h3>Results</h3>
                <Results
                  results={results}
                  buttonText="🗑️"
                  onButton={(id) => {
                    // const removed = results.find((r) => r.id === id);
                    // if (!removed) return;
                    handleDelete(id);
                  }}
                />
              </div>
            )}
            {trash.length === 0 ? (
              <h3>No Trash</h3>
            ) : (
              <div>
                <h3>Trash</h3>
                <Results
                  results={trash}
                  buttonText="Undo"
                  onButton={(id) => {
                    const rollBack = trash.find((r) => r.id === id);
                    // if (!rollBack) return;
                    setResults([...results, rollBack]);
                    setTrash(trash.filter((v) => v.id !== id));
                  }}
                />
              </div>
            )}

            <p className="read-the-docs">
              Click on the Vite and React logos to learn more
            </p>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
