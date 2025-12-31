import "./Profile.css";

function Profile({ transactions }) {
  const user = JSON.parse(localStorage.getItem("user"));

  const income = transactions
    .filter(t => t.amount > 0)
    .reduce((a, t) => a + t.amount, 0);

  const expense = transactions
    .filter(t => t.amount < 0)
    .reduce((a, t) => a + t.amount, 0);

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <div className="avatar">
          {user?.email.charAt(0).toUpperCase()}
        </div>

        <h2 className="profile-title">My Profile</h2>
        <p className="profile-email">{user?.email}</p>

        <div className="stats">
          <div className="stat income">
            <h4>Income</h4>
            <p>₹{income}</p>
          </div>

          <div className="stat expense">
            <h4>Expense</h4>
            <p>₹{Math.abs(expense)}</p>
          </div>

          <div className="stat transactions">
            <h4>Transactions</h4>
            <p>{transactions.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
