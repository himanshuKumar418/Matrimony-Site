import "./stories.css";

function Stories() {
  return (
    <div className="stories-page">

      <div className="stories-hero">
        <h1>Success Stories</h1>
        <p>
          Real couples. Real love. Real stories that began on Silicon Matrimony.
        </p>
      </div>

      <div className="stories-container">

        <div className="story-card">
          <img src="https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg" />
          <div className="story-content">
            <h3>Rahul & Anjali</h3>
            <span>Married • Delhi • 2024 <h2>95% MATCH</h2></span>
            <p>
              We connected on Silicon Matrimony and instantly felt a strong
              bond. After months of conversations and family meetings, we
              finally tied the knot.
            </p>
            <button>Read Full Story</button>
          </div>
        </div>

        <div className="story-card">
          <img src="https://images.pexels.com/photos/1456613/pexels-photo-1456613.jpeg" />


          <div className="story-content">
            <h3>Amit & Pooja</h3>
            <span>Married • Mumbai • 2023 <h2>92% MATCH</h2></span>
            <p>
              Our families found perfect compatibility through the platform.
              Today, we are happily married and grateful for this beautiful
              journey.
            </p>
            <button>Read Full Story</button>
          </div>
        </div>

        <div className="story-card">
          <img src="https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg" />
          <div className="story-content">
            <h3>Rohan & Neha</h3>
            <span>Married • Bangalore • 2022 <h2>89% MATCH</h2></span>
            <p>
              From first message to wedding mandap — everything felt magical.
              Silicon Matrimony made our dream come true.
            </p>
            <button>Read Full Story</button>
          </div>
        </div>
          <div className="view-more-wrapper">
        <button className="view-more-btn">
                VIEW MORE STORIES !!!
        </button>
       </div>

      </div>

    </div>
  );
}

export default Stories;



