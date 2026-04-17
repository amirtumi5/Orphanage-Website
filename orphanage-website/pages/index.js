export default function Home() {
  const programs = [
    {
      title: "Safe Shelter",
      description:
        "A secure and caring home where orphaned boys and girls receive daily support, supervision, and a sense of belonging.",
      icon: "🏠",
    },
    {
      title: "Free Education",
      description:
        "We support children with access to education, school materials, learning guidance, and encouragement for a better future.",
      icon: "📚",
    },
    {
      title: "Food and Medical Care",
      description:
        "Children receive free nutritious meals, basic medical support, and essential care for their wellbeing.",
      icon: "💙",
    },
    {
      title: "Clothing and Dignity",
      description:
        "We provide clothing, personal care, and a nurturing environment that helps every child grow with dignity and hope.",
      icon: "🌱",
    },
  ];

  const stats = [
    { value: "Safe", label: "Shelter for Children" },
    { value: "Free", label: "Food and Clothing" },
    { value: "Free", label: "Education Support" },
    { value: "Care", label: "Medical Assistance" },
  ];

  const testimonials = [
    {
      quote:
        "This orphanage is giving children not only shelter, but also dignity, compassion, and hope for the future.",
      name: "Community Supporter",
    },
    {
      quote:
        "Their support for education, food, shelter, and healthcare is making a real difference in children's lives every day.",
      name: "Volunteer",
    },
    {
      quote:
        "Supporting this orphanage has been one of the most meaningful ways our family has been able to give back.",
      name: "Donor",
    },
  ];

  const donationMethods = [
    ["Zelle", "832-398-3411"],
    ["PayPal", "golberhossain@gmail.com"],
    ["Bkash/Nogod", "01736453744 (Shafikul Islam)"],
    ["Bank Account", "Available in Bangladesh"],
  ];

  const galleryImages = [
    "/OrphansPic1.jpg",
    "/OrphansPic2.jpg",
  ];

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(to bottom, #fffbeb, white, #f0f9ff)", color: "#1e293b", fontFamily: "Arial, sans-serif" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 50, borderBottom: "1px solid #e2e8f0", background: "rgba(255,255,255,0.95)", backdropFilter: "blur(8px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 24 }}>Parswadanga Model Orphanage</h1>
            <p style={{ margin: "4px 0 0", color: "#64748b" }}>Safe shelter, education, and hope for every child</p>
          </div>
          <nav style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href="#about">About</a>
            <a href="#programs">Programs</a>
            <a href="#impact">Impact</a>
            <a href="#girls">Girls Support</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 40, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-block", padding: "8px 14px", borderRadius: 999, background: "#e0f2fe", color: "#0369a1", marginBottom: 20 }}>
              Serving orphaned children in Parswadanga, Pabna, Bangladesh
            </div>
            <h2 style={{ fontSize: 44, lineHeight: 1.1, margin: 0 }}>
              A safe and nurturing home where every orphan is cared for, respected, and empowered to dream.
            </h2>
            <p style={{ fontSize: 18, lineHeight: 1.7, color: "#475569", marginTop: 24 }}>
              We provide the orphans of Parswadanga, Pabna, Bangladesh with free food, shelter, clothing, education, and medical care — empowering them with dignity, hope, and the opportunity to build a brighter future.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 28 }}>
              <a href="#impact" style={{ background: "#0284c7", color: "white", padding: "14px 22px", borderRadius: 14, textDecoration: "none", fontWeight: 700 }}>Support a Child</a>
              <a href="#contact" style={{ border: "1px solid #cbd5e1", color: "#334155", padding: "14px 22px", borderRadius: 14, textDecoration: "none", fontWeight: 700, background: "white" }}>Contact Us</a>
            </div>
          </div>
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(2,minmax(0,1fr))" }}>
            {programs.map((program) => (
              <div key={program.title} style={{ background: "white", padding: 24, borderRadius: 24, boxShadow: "0 8px 24px rgba(15,23,42,0.08)" }}>
                <div style={{ fontSize: 36 }}>{program.icon}</div>
                <h3>{program.title}</h3>
                <p style={{ color: "#475569", lineHeight: 1.6 }}>{program.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 24px 64px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 32 }}>
          <div style={{ background: "white", padding: 32, borderRadius: 28, boxShadow: "0 8px 24px rgba(15,23,42,0.06)" }}>
            <p style={{ color: "#0369a1", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>About Us</p>
            <h3 style={{ fontSize: 32, marginTop: 8 }}>A place of safety, care, and opportunity</h3>
            <p style={{ color: "#475569", lineHeight: 1.8 }}>
              Parswadanga Model Orphanage is committed to caring for orphaned boys and girls in Parswadanga, Pabna, Bangladesh by providing a safe home environment, free food, clothing, education support, and medical care.
            </p>
            <p style={{ color: "#475569", lineHeight: 1.8 }}>
              Our goal is to ensure every child in our care feels safe, valued, and empowered to build a brighter future with dignity and hope.
            </p>
          </div>
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(2,minmax(0,1fr))" }}>
            {stats.map((item) => (
              <div key={item.label} style={{ background: "#0284c7", color: "white", padding: 24, borderRadius: 24 }}>
                <div style={{ fontSize: 30, fontWeight: 800 }}>{item.value}</div>
                <div style={{ marginTop: 8 }}>{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="programs" style={{ background: "#0f172a", color: "white", padding: "64px 24px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <p style={{ color: "#7dd3fc", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Our Programs</p>
            <h3 style={{ fontSize: 36, marginTop: 8 }}>Supporting children with compassionate everyday care</h3>
            <p style={{ color: "#cbd5e1", lineHeight: 1.8, maxWidth: 760 }}>
              From shelter and food to education and healthcare, our mission is to nurture each child with love, protection, and opportunity.
            </p>
            <div style={{ marginTop: 32, display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
              {programs.map((program) => (
                <div key={program.title} style={{ background: "rgba(255,255,255,0.08)", padding: 24, borderRadius: 24 }}>
                  <div style={{ fontSize: 36 }}>{program.icon}</div>
                  <h4>{program.title}</h4>
                  <p style={{ color: "#cbd5e1", lineHeight: 1.7 }}>{program.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="impact" style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 32 }}>
          <div style={{ background: "#fffbeb", padding: 32, borderRadius: 28 }}>
            <p style={{ color: "#b45309", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Our Impact</p>
            <h3 style={{ fontSize: 34, marginTop: 8 }}>Every contribution helps change a child’s story</h3>
            <p style={{ lineHeight: 1.8 }}>• Provides free meals, clothing, and safe accommodation for orphaned children.</p>
            <p style={{ lineHeight: 1.8 }}>• Supports learning, school participation, and educational growth.</p>
            <p style={{ lineHeight: 1.8 }}>• Helps fund medical care and essential daily needs.</p>
            <p style={{ lineHeight: 1.8 }}>• Gives children dignity, hope, and a stronger foundation for the future.</p>
          </div>
          <div style={{ background: "white", padding: 32, borderRadius: 28, boxShadow: "0 8px 24px rgba(15,23,42,0.06)" }}>
            <h4 style={{ fontSize: 28, marginTop: 0 }}>Ways to donate</h4>
            <div style={{ display: "grid", gap: 14 }}>
              {donationMethods.map(([label, value]) => (
                <div key={label} style={{ border: "1px solid #e2e8f0", borderRadius: 18, padding: 16, display: "flex", justifyContent: "space-between", gap: 16 }}>
                  <strong>{label}</strong>
                  <span style={{ textAlign: "right" }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="girls" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 64px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 32, alignItems: "center" }}>
          <div>
            <p style={{ color: "#0369a1", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Support for Orphan Girls</p>
            <h3 style={{ fontSize: 36, marginTop: 8 }}>Education assistance today, a dedicated girls’ orphanage tomorrow</h3>
            <p style={{ color: "#475569", lineHeight: 1.8 }}>
              While the current residential orphanage serves boys in Parswadanga, land has been acquired and planning is underway for a dedicated girls’ orphanage nearby. In the meantime, Parswadanga Model Orphanage is providing financial assistance so orphan girls can continue their education as non-residential students.
            </p>
            <p style={{ color: "#475569", lineHeight: 1.8 }}>• Educational assistance helps orphan girls stay in school and continue higher studies.</p>
            <p style={{ color: "#475569", lineHeight: 1.8 }}>• Support includes monthly financial help, clothing during Eid and winter, and food support when available.</p>
            <p style={{ color: "#475569", lineHeight: 1.8 }}>• Future plans include a girls’ orphanage, teachers’ residence, and expanded long-term support.</p>
          </div>
          <div style={{ overflow: "hidden", borderRadius: 28, boxShadow: "0 8px 24px rgba(15,23,42,0.08)", background: "white" }}>
            <img src="/OrphansPic2.jpg" alt="Girls receiving educational assistance through Parswadanga Model Orphanage" style={{ width: "100%", display: "block" }} />
          </div>
        </section>

        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 64px" }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "#0369a1", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Gallery</p>
            <h3 style={{ fontSize: 34, marginTop: 8 }}>Our Children and Activities</h3>
          </div>
          <div style={{ marginTop: 32, display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
            {galleryImages.map((src, i) => (
              <div key={i} style={{ overflow: "hidden", borderRadius: 20, background: "white", boxShadow: "0 8px 24px rgba(15,23,42,0.06)" }}>
                <img
                  src={src}
                  alt={i === 0 ? "Parswadanga Model Orphanage students in front of the residence building" : "Girls receiving educational assistance through Parswadanga Model Orphanage"}
                  style={{ width: "100%", display: "block" }}
                />
                <div style={{ padding: 16, color: "#475569", lineHeight: 1.6 }}>
                  {i === 0 && "Students at Parswadanga Model Orphanage and a summary of the residence, education, and farm activities."}
                  {i === 1 && "Support for orphaned girls through education assistance and future plans for a girls' orphanage."}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" style={{ background: "#0f172a", color: "white", padding: "64px 24px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 32 }}>
            <div>
              <p style={{ color: "#7dd3fc", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Contact Us</p>
              <h3 style={{ fontSize: 36, marginTop: 8 }}>We’d love to hear from you</h3>
              <p style={{ color: "#cbd5e1", lineHeight: 1.8 }}>
                Reach out to learn more about the orphanage, donations, volunteering, or partnership opportunities.
              </p>
              <p><strong>Address:</strong> Village: Parswadanga, Upazilla: Chatmohor, District: Pabna, Bangladesh</p>
              <p><strong>Phone:</strong> 832-398-3411</p>
              <p><strong>Email:</strong> golberhossain@gmail.com</p>
              <p><strong>Additional Donation Contact:</strong> Bkash/Nogod 01736453744 (Shafikul Islam)</p>
            </div>
            <div style={{ background: "white", color: "#1e293b", borderRadius: 28, padding: 32 }}>
              <h4 style={{ fontSize: 28, marginTop: 0 }}>Send us a message</h4>
              <p style={{ lineHeight: 1.7, color: "#475569" }}>
                This download package includes a design preview. To make the contact form send real emails, a form service such as Formspree or EmailJS can be connected later.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid #e2e8f0", background: "white", padding: "24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap", color: "#64748b" }}>
          <p style={{ margin: 0 }}>© 2026 Parswadanga Model Orphanage. All rights reserved.</p>
          <div style={{ display: "flex", gap: 16 }}>
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="mailto:golberhossain@gmail.com">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
