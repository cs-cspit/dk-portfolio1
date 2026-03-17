import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My education <span>&</span>
          <br /> career
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science Engineering</h4>
                <h5>CSPIT, CHARUSAT University</h5>
              </div>
              <h3>2024 — 2028</h3>
            </div>
            <p>
              Currently pursuing a Bachelor of Technology degree, maintaining a CGPA of 8.5. Focusing on core computer science subjects and practical engineering applications.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Career Objective</h4>
                <h5>Future Aspirations</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              To become a skilled Full Stack Developer and Cyber Security Analyst by continuously learning modern technologies, building innovative applications, and contributing to secure and scalable software solutions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
