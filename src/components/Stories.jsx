import StoryCard from "./storycard.jsx";

import "./Stories.css";

function Stories() {
  return (
    <section className="stories">
      <h2>Be inspired by Real Weddings</h2>
      <p className="subtitle">
        Find inspiration for your Special Day. Yours could be the next success
        story.
      </p>

      <div className="story-grid">
       <StoryCard
  image="/images/img1.jpg"
  name="Sonakshi & Yusuf"
  text="I am thankful to the team who helped me find my perfect match."
/>

<StoryCard
  image="/images/img2.jpg"
  name="Surbhi & Sahil"
  text="I always wanted a partner who understands and supports me."
/>

<StoryCard
  image="/images/img3.jpg"
  name="Gaurav & Priya"
  text="We found each other through this platform and are happily married."
/>

      </div>

      <button className="view-btn">VIEW HAPPY STORIES</button>
    </section>
  );
}

export default Stories;

