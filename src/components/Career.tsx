import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> background
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Advanced Computing</h4>
                <h5>University of Sydney — Major: Software Development</h5>
              </div>
              <h3>2023–2027</h3>
            </div>
            <p>
              Relevant coursework: Data Structures &amp; Algorithms, Algorithm
              Design, Systems Programming, Databases, Object-Oriented
              Programming, Software Construction &amp; Agile Development,
              Computer Networks &amp; Operating Systems, Web &amp; App
              Development, Introduction to Artificial Intelligence.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Currently Studying</h4>
                <h5>Self-directed technical prep</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Actively practising data structures and algorithms (NeetCode 150)
              with Python implementations. Strengthening system design
              fundamentals — caching strategies, REST API design, and database
              optimisation — in preparation for technical interviews.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
