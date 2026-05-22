import { useState } from "react";
import "./App.css";


function App() {

  const [income, setIncome] = useState("");

  const [expenses, setExpenses] = useState("");

  const [result, setResult] = useState("");

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  function calculateBudget() {

    setError("");

      if (income === "" || expenses === "") {

        setError("Enter values in both fields.");

        return;
      }

      let incomeNum = Number(income);

      let expensesNum = Number(expenses);

      if (incomeNum < 0 || expensesNum < 0) {

          setError("You can't have negative numbers");

        return;
      }

      let remaining = incomeNum - expensesNum;

        setResult(remaining);

      if (remaining > 0) {

          setMessage("You are saving money");

      }

      else if (remaining === 0) {

          setMessage("You ain't saving, but you ain't losing.");

      }

      else {

        setMessage("You losing money man");

      }

    }

  return (

<div className="App">

<h1>Monthly Budget Calculator</h1>

<input type="number" placeholder="Monthly Income" value={income} onChange={(e) => setIncome(e.target.value)}></input>

<input type="number" placeholder="Monthly Expenses" value={expenses} onChange={(e) => setExpenses(e.target.value)}></input>

<button onClick={calculateBudget}>Calculate</button>

<h2>Remaining: ${result}</h2>

<p>{message}</p>

<p>{error}</p>

</div>
);
}

export default App;