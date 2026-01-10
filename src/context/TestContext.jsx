import { createContext, useContext, useState } from "react";

// 1. Create context
const TestContext = createContext();

// 2. Provider component
export function TestProvider({ children }) {
  const [user, setUser] = useState({ first: "", last: "" });
  const [reading, setReading] = useState(null); // { score: number, cefr: "B2", percent: 70 }
  const [writing, setWriting] = useState(null); // { score: number, cefr: "B2" }

  // Optional: function to reset everything
  const resetTest = () => {
    setUser({ first: "", last: "" });
    setReading(null);
    setWriting(null);
  };

  return (
    <TestContext.Provider
      value={{
        user,
        setUser,
        reading,
        setReading,
        writing,
        setWriting,
        resetTest
      }}
    >
      {children}
    </TestContext.Provider>
  );
}

// 3. Custom hook for easier usage
export function useTest() {
  const context = useContext(TestContext);
  if (!context) {
    throw new Error("useTest must be used within a TestProvider");
  }
  return context;
}
