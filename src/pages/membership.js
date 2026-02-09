import "./membership.css";

function Membership() {
  return (
    <div className="membership-hero">

      <div className="membership-header">
        <h1>
          Choose Your <span>Membership Plan</span>
        </h1>
        <p>
          Upgrade your membership to connect with verified and genuine profiles.
        </p>
      </div>

      <div className="pricing-grid">

        
        <div className="price-card">
          <h3>Free</h3>
          <h2>₹0</h2>
          <ul>
            <li>✔ Create Profile</li>
            <li>✔ Browse Profiles</li>
            <li>✖ Contact Details</li>
            <li>✖ Chat Access</li>
          </ul>
          <button>Current Plan</button>
        </div>

       
        <div className="price-card popular">
          <div className="badge">Most Popular</div>
          <h3>Silver</h3>
          <h2>₹999</h2>
          <ul>
            <li>✔ View Contact Details</li>
            <li>✔ Send Interests</li>
            <li>✔ Limited Chat</li>
            <li>✖ Priority Support</li>
          </ul>
          <button>Upgrade Now</button>
        </div>

        <div className="price-card">
          <h3>Gold</h3>
          <h2>₹1999</h2>
          <ul>
            <li>✔ Unlimited Chat</li>
            <li>✔ Direct Contact</li>
            <li>✔ Profile Highlight</li>
            <li>✔ Priority Support</li>
          </ul>
          <button>Get Gold</button>
        </div>

      </div>

    </div>
  );
}

export default Membership;


