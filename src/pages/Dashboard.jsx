import "./Dashboard.css";

function Dashboard() {
  return (
    
    <div className="dashboard">

      <div className="dashboard-top">
        <div>
          <h1>Welcome, Himanshu 👋</h1>
          <p>Your perfect match is just one click away ❤️</p>
        </div>

        <img
          src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"
          alt="profile"
          className="profile-img"
        />
      </div>

      <div className="stats-grid">
        <div className="stat pink">
          <h2>25</h2>
          <p>New Matches</p>
        </div>

        <div className="stat purple">
          <h2>12</h2>
          <p>Interests</p>
        </div>

        <div className="stat blue">
          <h2>5</h2>
          <p>Messages</p>
        </div>

        <div className="stat orange">
          <h2>Premium</h2>
          <p>Membership</p>
        </div>
      </div>

      <h2 className="section-title">⚡ Quick Actions</h2>

      <div className="actions-grid">

        <div className="action-card">
          <img src="https://cdn-icons-png.flaticon.com/512/2922/2922510.png" />
          <h3>My Profile</h3>
          <p>Edit your personal details</p>
          <button>View Profile</button>
        </div>

        <div className="action-card">
          <img src="https://cdn-icons-png.flaticon.com/512/747/747376.png" />
          <h3>Matches</h3>
          <p>View recommended matches</p>
          <button>See Matches</button>
        </div>

        <div className="action-card">
          <img src="https://cdn-icons-png.flaticon.com/512/2462/2462719.png" />
          <h3>Messages</h3>
          <p>Chat with your connections</p>
          <button>Open Chats</button>
        </div>

        <div className="action-card premium">
          <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" />
          <h3>Premium</h3>
          <p>Unlock full features</p>
          <button>Upgrade</button>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;

