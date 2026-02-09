import "./Membership.css";

function Membership() {
  return (
    <section className="membership">
      <h2>Upgrade your membership to connect with those you like.</h2>
      <p>
        Search your perfect life-partner from millions of trusted & authentic profiles.
      </p>

      <div className="membership-cards">
        <div className="m-card">
          <div className="icon">📞</div>
          <h4>View Contacts</h4>
          <span>Access contact number and connect directly.</span>
        </div>

        <div className="m-card">
          <div className="icon">📧</div>
          <h4>View Email</h4>
          <span>Get email ID of selected profile.</span>
        </div>

        <div className="m-card">
          <div className="icon">💬</div>
          <h4>Chat</h4>
          <span>Chat instantly with other online users.</span>
        </div>
      </div>

      <button className="membership-btn">
        Browse Membership Plans
      </button>
    </section>
  );
}

export default Membership;

