import { useState } from "react";

function AddExpense() {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Added expense: ${description} - $${amount}`);
    setDescription("");
    setAmount("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add New Expense</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>
            Description:
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              style={{ marginLeft: "10px", padding: "5px" }}
            />
          </label>
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>
            Amount:
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              style={{ marginLeft: "10px", padding: "5px" }}
            />
          </label>
        </div>
        <button type="submit" style={{ padding: "8px 15px" }}>Add Expense</button>
      </form>
    </div>
  );
}

export default AddExpense;
