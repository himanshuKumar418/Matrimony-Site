function StoryCard({ image, name, text }) {
  return (
    <div className="story-card">
      <div className="story-img">
        <img src={image} alt={name} />
      </div>

      <div className="story-content">
        <h3>{name}</h3>
        <p>{text}</p>
        <button>Read Story</button>
      </div>
    </div>
  );
}

export default StoryCard;


