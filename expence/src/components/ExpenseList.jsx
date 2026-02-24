function ExpenseList() {
  const expenses = [
    { id: 1, description: "Groceries", amount: 50 },
    { id: 2, description: "Gas", amount: 40 },
    { id: 3, description: "Rent", amount: 1000 }
  ];

  return (
    <div>
      <table border="1" style={{ width: "100%", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Description</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map(expense => (
            <tr key={expense.id}>
              <td>{expense.description}</td>
              <td>${expense.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseList;
