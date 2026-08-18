import player from "../data/player.json";

function Profile({ onLogout }) {
  return (
    <div className="profile-page">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <div className="nav-logo">
          ⚽ <span>FOOTBALL</span>
        </div>

        <div className="nav-menu">
          <a href="#profile">PROFILE</a>
          <a href="#career">CAREER</a>
          <a href="#achievements">ACHIEVEMENTS</a>
        </div>

        <button
          className="logout-btn"
          onClick={onLogout}
        >
          ออกจากระบบ
        </button>

      </nav>


      {/* ================= HERO ================= */}

      <section
        className="hero"
        id="profile"
      >

        <div className="hero-content">

          <div className="hero-small-title">
            นักฟุตบอลทีมชาติโปรตุเกส
          </div>

          <h1>
            JOÃO
            <span>FÉLIX</span>
          </h1>

          <p className="hero-description">
            นักฟุตบอลชาวโปรตุเกสที่มีความโดดเด่นด้านเทคนิค
            <br />
            การสร้างสรรค์เกม และการเล่นเกมรุก
          </p>

          <div className="hero-buttons">

            <a
              href="#career"
              className="primary-btn"
            >
              ดูเส้นทางอาชีพ
              <span>→</span>
            </a>

            <a
              href="#achievements"
              className="secondary-btn"
            >
              เกียรติประวัติ
            </a>

          </div>

        </div>


        {/* HERO IMAGE */}

        <div className="hero-player">

          <div className="player-number">
            {player.number}
          </div>

          <div className="player-glow"></div>

          <img
            src={player.images.hero}
            alt="João Félix"
          />

        </div>

      </section>


      {/* ================= PLAYER INFORMATION ================= */}

      <section className="info-section">

        <div className="section-title">
          <span>01</span>
          PLAYER INFORMATION / ข้อมูลนักเตะ
        </div>

        <div className="info-grid">

          <InfoCard
            title="FULL NAME / ชื่อเต็ม"
            value={player.fullName}
          />

          <InfoCard
            title="POSITION / ตำแหน่ง"
            value={player.position}
          />

          <InfoCard
            title="NATIONALITY / สัญชาติ"
            value={player.nationality}
          />

          <InfoCard
            title="BIRTH DATE / วันเกิด"
            value={player.birthDate}
          />

          <InfoCard
            title="BIRTH PLACE / สถานที่เกิด"
            value={player.birthPlace}
          />

          <InfoCard
            title="HEIGHT / ส่วนสูง"
            value={player.height}
          />

          <InfoCard
            title="PREFERRED FOOT / เท้าที่ถนัด"
            value={player.preferredFoot}
          />

          <InfoCard
            title="CURRENT CLUB / สโมสรปัจจุบัน"
            value={player.currentClub}
            highlight
          />

        </div>

      </section>


      {/* ================= ABOUT ================= */}

      <section className="about-section">

        {/* ABOUT IMAGE */}

        <div className="about-image">

          <img
            src={player.images.about}
            alt="João Félix"
          />

        </div>


        {/* ABOUT TEXT */}

        <div className="about-content">

          <div className="section-title">
            <span>02</span>
            ABOUT THE PLAYER / เกี่ยวกับนักเตะ
          </div>

          <h2>
            THE
            <strong> PLAYMAKER</strong>
          </h2>

          <p>
            {player.bio}
          </p>

          <div className="player-tags">

            <span>TECHNICAL / เทคนิค</span>

            <span>CREATIVE / สร้างสรรค์</span>

            <span>ATTACKING / เกมรุก</span>

            <span>VISION / วิสัยทัศน์</span>

          </div>

        </div>

      </section>


      {/* ================= CAREER ================= */}

      <section
        className="career-section"
        id="career"
      >

        <div className="section-title">
          <span>03</span>
          CAREER TIMELINE / เส้นทางอาชีพ
        </div>

        <h2 className="section-heading">
          CLUB <span>HISTORY</span>
        </h2>

        <p className="section-thai-description">
          ประวัติการค้าแข้งและสโมสรที่ João Félix เคยร่วมเล่น
        </p>

        <div className="timeline">

          {player.career.map((item, index) => (

            <div
              className="timeline-item"
              key={index}
            >

              <div className="timeline-year">
                {item.year}
              </div>

              <div className="timeline-dot"></div>

              <div className="timeline-card">

                <h3>
                  {item.club}
                </h3>

                <p>
                  {item.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ================= ACHIEVEMENTS ================= */}

      <section
        className="achievements-section"
        id="achievements"
      >

        <div className="section-title">
          <span>04</span>
          ACHIEVEMENTS / เกียรติประวัติ
        </div>

        <h2 className="section-heading">
          CAREER <span>HONOURS</span>
        </h2>

        <p className="section-thai-description">
          ผลงานและความสำเร็จที่สำคัญตลอดเส้นทางอาชีพ
        </p>

        <div className="achievement-grid">

          {player.achievements.map(
            (item, index) => (

              <div
                className="achievement-card"
                key={index}
              >

                <div className="trophy">
                  🏆
                </div>

                <div>

                  <span>
                    {item.year}
                  </span>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.club}
                  </p>

                </div>

              </div>

            )
          )}

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer>

        <div className="footer-logo">
          ⚽ FOOTBALL
        </div>

        <p>
          เว็บไซต์ประวัตินักฟุตบอล João Félix
        </p>

        <p className="copyright">
          © 2026 Football Player Profile
        </p>

      </footer>

    </div>
  );
}


/* ================= INFO CARD ================= */

function InfoCard({
  title,
  value,
  highlight
}) {

  return (

    <div
      className={`info-card ${
        highlight ? "highlight" : ""
      }`}
    >

      <span>
        {title}
      </span>

      <strong>
        {value}
      </strong>

    </div>

  );
}


export default Profile;