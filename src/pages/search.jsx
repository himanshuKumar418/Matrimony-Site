import "./search.css";

function Search() {
  return (
    <div className="search-page">

      <div className="search-hero">
        <div className="search-left">
          <h1>Find Your Life Partner</h1>
          <p>
            Search from millions of verified matrimonial profiles and
            find your perfect match today.
          </p>

          <div className="search-box">

            <select>
              <option>Looking for</option>
              <option>Bride</option>
              <option>Groom</option>
            </select>

            <select>
              <option>Age From</option>
              <option>18</option>
              <option>21</option>
              <option>25</option>
              <option>30</option>
            </select>

            <select>
              <option>Age To</option>
              <option>25</option>
              <option>30</option>
              <option>35</option>
              <option>40</option>
            </select>

            <select>
              <option>Religion</option>
              <option>Hindu</option>
              <option>Muslim</option>
              <option>Christian</option>
              <option>Sikh</option>
            </select>

            <select>
              <option>Mother Tongue</option>
              <option>Hindi</option>
              <option>English</option>
              <option>Bengali</option>
              <option>Marathi</option>
            </select>

            <select>
              <option>Marital Status</option>
              <option>Never Married</option>
              <option>Divorced</option>
              <option>Widowed</option>
            </select>

            <select>
              <option>Country</option>
              <option>India</option>
              <option>USA</option>
              <option>Canada</option>
            </select>

            <select>
              <option>City</option>
              <option>Delhi</option>
              <option>Mumbai</option>
              <option>Bangalore</option>
              <option>Pune</option>
            </select>

            <button>Search Profiles</button>

          </div>
        </div>

        <div className="search-right">
          <img
            src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
            alt="search"
          />
        </div>
      </div>

      <div className="search-results">
        <h2>Recommended Profiles</h2>

        <div className="result-grid">

          <div className="profile-card">
            <img src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg" />
            <h3>Anjali, 26</h3>
            <p>Delhi • Software Engineer</p>
            <span>Hindu • Hindi</span>
            <button>View Profile</button>
          </div>

          <div className="profile-card">
            <img src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg" />
            <h3>Pooja, 28</h3>
            <p>Mumbai • HR Manager</p>
            <span>Hindu • Marathi</span>
            <button>View Profile</button>
          </div>

          <div className="profile-card">
            <img src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg" />
            <h3>Riya, 25</h3>
            <p>Bangalore • UI Designer</p>
            <span>Christian • English</span>
            <button>View Profile</button>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Search;
