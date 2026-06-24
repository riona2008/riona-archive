import { useEffect, useState } from "react";
import "./index.css";
import riona from "./assets/riona.jpg";

function App() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
  const elements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, { threshold: 0.2 });

  elements.forEach((el) => observer.observe(el));

  const sections = document.querySelectorAll("section");

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveSection(entry.target.id);
      }
    });
  }, { threshold: 0.5 });

  sections.forEach((sec) => navObserver.observe(sec));
}, []);
  return (
    <>
    <nav className="navbar">
    <div className="logo">RIO.EXE</div>

     <div className="nav-links">
  <a className={activeSection === "lore" ? "active-nav" : ""} href="#lore">Lore</a>
  <a className={activeSection === "stats" ? "active-nav" : ""} href="#stats">Stats</a>
  <a className={activeSection === "evidence" ? "active-nav" : ""} href="#evidence">Evidence</a>
  <a className={activeSection === "contact" ? "active-nav" : ""} href="#contact">Summon Me</a>
</div>
    </nav>

    <div className="hero container">
      <div className="hero-text">

        <p className="small-text">
          Scroll at your own risk.
        </p>

        <h1>
          Hi.
          <br />
          Welcome to the digital archive
          <br />
          of questionable decisions.
        </h1>

        <p className="intro">
          Riona.
          <br />
          A niche baddie trying to survive engineering.
        </p>
      </div>
      <div className="hero-image">
        <div className="photo-tag">
          ARCHIVE ENTRY #001
        </div>
         <img src={riona} alt="Riona" />

        <p className="caption">
          Exhibit A.
          <br />
          Acts like she knows exactly whats going on.
          <br />
          Further investigation required
        </p>
      </div>
      <section id="overview" className="overview reveal container">
  <h2>Subject Overview</h2>

  <p className="overview-subtitle">
    Extracted from classified records. Accuracy not guaranteed.
  </p>

  <div className="overview-grid">

    <div className="overview-card">
      <h3>🌷 Favorite Color</h3>
      <div className="overview-tag">FILE-001</div>
      <p>
        <strong>Pink</strong><br />
        The color of her soul.<br />
        The wardrobe did not get the memo.
      </p>
    </div>

    <div className="overview-card">
      <div className="overview-tag">FILE-002</div>
      <h3>❄️ Favorite Season</h3>
      <p>
        <strong>Winter</strong><br />
        Finally a season where existing doesn't feel like a full-time job.
      </p>
    </div>

    <div className="overview-card">
      <div className="overview-tag">FILE-003</div>
      <h3>🥤 Favorite Drink</h3>
      <p>
        <strong>Diet Coke</strong><br />
        Basically blood type at this point.
      </p>
    </div>

    <div className="overview-card">
      <div className="overview-tag">FILE-004</div>
      <h3>🎤 Weird Habit</h3>
      <p>
        <strong>Yaps Professionally</strong><br />
        Can turn a 2-minute story into a 40-minute podcast episode.
      </p>
    </div>

    <div className="overview-card">
      <h3>🐊 Animal Logic</h3>
      <div className="overview-tag">FILE-005</div>
      <p>
        Loves every animal.<br />
        Would probably pet a crocodile if survival wasn't a factor.
      </p>
    </div>

  </div>
</section>

  <section className="records reveal container">
   <h2>Official Records</h2>

   <div className="record-grid">

    <div className="record-card">
      <h3>🎓 PhD in Sleeping</h3>
      <p>Lowkey obsessed with sleep. Still managed to have a broken sleep schedule.</p>
    </div>

    <div className="record-card">
      <h3>🛏️ Personal Record: 28 Hours</h3>
      <p>Not to brag, but I once slept for 28 hours straight. Some people have medals. I have this.</p>
    </div>

    <div className="record-card">
      <h3>📱 Ultimate Reels Scroller</h3>
      <p>Accidentally spent so much time on reels that Instagram started feeling like my full-time job.</p>
    </div>

    <div className="record-card">
      <h3>🎀 Pink Enthusiast</h3>
      <p>Claims pink is her favorite color. Shows up in black so often that nobody believes her.</p>
    </div>
  </div>
 </section>
 <section id="traits" className="traits reveal container">

  <div className="report-header">
    <p>PSYCHOLOGICAL EVALUATION REPORT</p>
    <h2>Character Traits</h2>
    <span>Results may vary under observation.</span>
  </div>

  <div className="trait">

    <div className="trait-info">
      <span>💄 Makeup Interest</span>
      <span>95%</span>
    </div>

    <div className="trait-bar">
      <div className="trait-fill" style={{ width: "95%" }}></div>
    </div>

    <p>A hobby, an art form, and occasionally a financial liability.</p>

  </div>

  <div className="trait">

    <div className="trait-info">
      <span>🧥 Clothing Interest</span>
      <span>90%</span>
    </div>

    <div className="trait-bar">
      <div className="trait-fill" style={{ width: "90%" }}></div>
    </div>

    <p>Owns clothes. Wants more clothes. The cycle continues.</p>

  </div>

  <div className="trait">

    <div className="trait-info">
      <span>🍝 Food Appreciation</span>
      <span>100%</span>
    </div>

    <div className="trait-bar">
      <div className="trait-fill" style={{ width: "100%" }}></div>
    </div>

    <p>An important personality trait disguised as a basic human need.</p>

  </div>

  <div className="trait">

    <div className="trait-info">
      <span>✈️ Travel Curiosity</span>
      <span>85%</span>
    </div>

    <div className="trait-bar">
      <div className="trait-fill" style={{ width: "85%" }}></div>
    </div>

    <p>Collecting memories, photos, and excuses to avoid reality.</p>

  </div>

  <div className="trait">

    <div className="trait-info">
      <span>🛍️ Consumerism Tendencies</span>
      <span>98%</span>
    </div>

    <div className="trait-bar">
      <div className="trait-fill" style={{ width: "98%" }}></div>
    </div>

    <p>Consumerism, but make it a personality.</p>

  </div>

  <div className="trait">

    <div className="trait-info">
      <span>🚩 Male Decision-Making Tolerance</span>
      <span>3%</span>
    </div>

    <div className="trait-bar">
      <div className="trait-fill" style={{ width: "3%" }}></div>
    </div>

    <p>A professional critic of questionable choices and avoidable situations.</p>

  </div>

</section>
<section id="boosters" className="boosters reveal container">

  <div className="boosters-header">
    <p>EMERGENCY MOOD BOOSTERS</p>
    <h2>Approved Sources of Joy</h2>
    <span>Recommended when morale is critically low.</span>
  </div>

  <div className="booster-item">
    <div className="booster-icon">🌟</div>

    <div className="booster-content">
      <h3>New Piercings</h3>
      <div className="status">STATUS: EFFECTIVE</div>

      <p>
        Immediate improvement in mood detected.
      </p>
    </div>
  </div>

  <div className="booster-item">
    <div className="booster-icon">🎨</div>

    <div className="booster-content">
      <h3>Hair Dye</h3>
      <div className="status">STATUS: HIGHLY EFFECTIVE</div>

      <p>
        Temporary happiness. Permanent screenshots.
      </p>
    </div>
  </div>

  <div className="booster-item">
    <div className="booster-icon">🖋️</div>

    <div className="booster-content">
      <h3>Tattoos</h3>
      <div className="status">STATUS: PENDING APPROVAL</div>

      <p>
        Future plans have been drafted.
        Execution date remains unknown.
      </p>
    </div>
  </div>

</section>
<section id="delusions" className="delusions reveal container">

  <p className="delusion-label">
    CLASSIFIED FILE
  </p>

  <h2>Celebrity Delusions</h2>

  <div className="delusion-file">

    <div className="delusion-row">
      <span>🎧 Favorite Artists</span>
      <span>The Weeknd • BTS</span>
    </div>

    <div className="delusion-row">
      <span>⭐ Special Mention</span>
      <span>JEON JUNGKOOK</span>
    </div>

    <div className="delusion-row">
      <span>Relationship Status</span>
      <span>Lowkey Soulmates</span>
    </div>

    <div className="delusion-row">
      <span>Evidence</span>
      <span>Currently Unavailable</span>
    </div>

    <div className="delusion-row">
      <span>Reality Check</span>
      <span>Highkey Unaware Of My Existence</span>
    </div>

  </div>

</section>
<section id="pinterest" className="pinterest reveal container">

  <p className="pinterest-label">
    PINTEREST BOARD
  </p>

  <h2>Pinterest Archaeology</h2>

  <p className="pinterest-subtitle">
    Current findings recovered from deeply buried boards.
  </p>

  <div className="pinterest-list">

    <div className="pin-item">
      📌 Clothes I'll buy "one day"
    </div>

    <div className="pin-item">
      📌 Tattoos I'll overthink
    </div>

    <div className="pin-item">
      📌 Piercings my mother would disapprove of
    </div>

    <div className="pin-item">
      📌 Makeup inspiration
    </div>

    <div className="pin-item">
      📌 Aesthetic photos with no practical purpose
    </div>

  </div>

</section>

  <section id="lore" className="section reveal container">
  <h2>Lore</h2>
  <p>
    Main character syndrome survivor aka Professionally self-obsessed. Lowkey an only child
  </p>
  </section>

  <section id="stats" className="section reveal container">
  <h2>Stats</h2>
  <p>
    Loves pink but dresses like she's attending a Victorian funeral. Tiny but loud. Has strong opinions.
  </p>
  </section>

  <section id="evidence" className="section reveal container">
  <h2>Evidence</h2>
  <p>
    Somehow balancing engineering, questionable life choices, and an ever-changing personality. Nobody knows what's going on, including her.
  </p>
  </section>

  <section id="contact" className="section reveal container">
  <h2>Summon Me</h2>
  <p>
    Contact protocols not recommended during low battery states.
  </p>
  </section>
      </div>
<section id="evaluation" className="evaluation reveal container">

  <p className="evaluation-label">
    PSYCHOLOGICAL EVALUATION
  </p>

  <h2>Reading Preferences</h2>

  <div className="evaluation-report">

    <p>📚 Favorite Genres</p>

    <ul>
      <li>Enemies to lovers</li>
      <li>Psychological thrillers</li>
      <li>Horror</li>
      <li>Traumatic books that emotionally destroy you</li>
      <li>Stories that keep you awake at 3 AM questioning reality</li>
    </ul>

    <div className="conclusion">
      <h3>Official Conclusion</h3>

      <p>
        If the book doesn't cause emotional damage or an identity crisis,
        she's probably not interested.
      </p>
    </div>

  </div>

</section>
<section id="customization" className="customization reveal container">

  <p className="customization-label">
    CURRENT CHARACTER CUSTOMIZATION
  </p>

  <h2>Customization Report</h2>

  <div className="custom-grid">

    <div className="custom-box">
      <h3>📍 Piercing Report</h3>

      <p><strong>Current Setup:</strong></p>
      <p>6 Lobes</p>
      <p>1 Helix</p>

      <p className="total">
        Total: 7 Piercings
      </p>

      <p><strong>Upcoming Updates:</strong></p>
      <p>Conch</p>
      <p>Another Helix</p>

      <div className="status-box">
        STATUS:
        <br />
        The ears are becoming a Pinterest board.
      </div>
    </div>

    <div className="custom-box">
      <h3>🖋️ Tattoo Status</h3>

      <p><strong>Current Tattoos:</strong></p>
      <p>0</p>

      <p><strong>Future Tattoos:</strong></p>
      <p>Loading...</p>

      <div className="status-box">
        STATUS:
        <br />
        The vision exists.
        <br />
        The commitment issues remain.
      </div>
    </div>

  </div>

</section>
<section id="faq" className="faq reveal container">
  <h2>Frequently Unasked Questions</h2>

  <div className="faq-grid">

    <div className="faq-card">
      <div className="faq-tag">FAQ-001</div>
      <h3>Why engineering?</h3>
      <p>Excellent question.</p>
    </div>

    <div className="faq-card">
      <div className="faq-tag">FAQ-002</div>
      <h3>Do you know what you're doing?</h3>
      <p>Occasionally.</p>
    </div>

    <div className="faq-card">
      <div className="faq-tag">FAQ-003</div>
      <h3>Would you rather sleep or be productive?</h3>
      <p>Sleep.</p>
    </div>

    <div className="faq-card">
      <div className="faq-tag">FAQ-004</div>
      <h3>Pink is your favorite color. Why do you wear black?</h3>
      <p>We're moving on.</p>
    </div>

    <div className="faq-card">
      <div className="faq-tag">FAQ-005</div>
      <h3>Do you have any talents?</h3>
      <p>No. Next question.</p>
    </div>

    <div className="faq-card">
      <div className="faq-tag">FAQ-006</div>
      <h3>What's your biggest achievement?</h3>
      <p>Surviving this long.</p>
    </div>

    <div className="faq-card">
      <div className="faq-tag">FAQ-007</div>
      <h3>What's your type?</h3>
      <p>Historically? Terrible.<br />Working on it.</p>
    </div>

    <div className="faq-card">
      <div className="faq-tag">FAQ-008</div>
      <h3>What's your favorite genre?</h3>
      <p>Psychological horror.<br />I enjoy being mentally unwell recreationally.</p>
    </div>

    <div className="faq-card">
      <div className="faq-tag">FAQ-009</div>
      <h3>Do you read romance?</h3>
      <p>Only if they hate each other first.</p>
    </div>

    <div className="faq-card">
      <div className="faq-tag">FAQ-010</div>
      <h3>How many piercings are enough?</h3>
      <p>Unknown.<br />Research is ongoing.</p>
    </div>

    <div className="faq-card">
      <div className="faq-tag">FAQ-011</div>
      <h3>Do you need another piercing?</h3>
      <p>Need is a strong word.</p>
    </div>

    <div className="faq-card">
      <div className="faq-tag">FAQ-012</div>
      <h3>Do you have tattoos?</h3>
      <p>Not yet.<br />The Pinterest board says otherwise.</p>
    </div>
  </div>
</section>
    </>
  );
}

export default App;