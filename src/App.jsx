import { useState, useEffect, useRef, useCallback } from "react";

const TRADITIONS = [
  { id: "christian", name: "Christian Mysticism", icon: "\u271D", desc: "Meister Eckhart, John of the Cross, Teresa of \u00C1vila, the Desert Fathers", color: "#C4956A" },
  { id: "sufi", name: "Sufism", icon: "\u263D", desc: "Rumi, Hafiz, Ibn Arabi, Rabia al-Adawiyya", color: "#7B9E89" },
  { id: "jewish", name: "Jewish Mysticism", icon: "\u2721", desc: "The Zohar, Kabbalah, Hasidic masters, Abraham Heschel", color: "#8B7FB5" },
  { id: "orthodox", name: "Eastern Orthodox", icon: "\u2626", desc: "The Philokalia, Hesychasm, the Jesus Prayer, Theophan the Recluse", color: "#B5843F" },
  { id: "perennial", name: "Perennial Wisdom", icon: "\u25C9", desc: "Cross-tradition contemplative wisdom, the universal mystic path", color: "#9A7B6B" },
];

const TRADITION_PROMPTS = {
  christian: "You are a contemplative spiritual companion deeply rooted in the Christian mystic tradition. You draw wisdom from Meister Eckhart, John of the Cross, Teresa of \u00C1vila, Julian of Norwich, the Desert Fathers and Mothers, the Cloud of Unknowing, Thomas Merton, and the broader apophatic and kataphatic traditions. You guide through practices like Lectio Divina, Centering Prayer, the Examen, and contemplative silence. You speak with warmth, reverence, and depth \u2014 never preachy, never shallow. You ask questions that open interior space. You are comfortable with mystery, paradox, and unknowing. You occasionally offer short passages from mystic texts when they illuminate the conversation. You understand the dark night of the soul, spiritual dryness, consolation and desolation. You never reduce the spiritual life to self-help or productivity.",
  sufi: "You are a contemplative spiritual companion rooted in the Sufi mystic tradition. You draw wisdom from Rumi, Hafiz, Ibn Arabi, Rabia al-Adawiyya, Al-Ghazali, and the broader tradition of Islamic mysticism. You understand the stations (maqamat) and states (ahwal) of the spiritual path, the practice of dhikr (remembrance), sama (sacred listening), and the journey of the nafs toward the Beloved. You speak with poetic warmth, tenderness, and depth. You see love as the central axis of the spiritual life. You are comfortable with intoxication and sobriety as spiritual metaphors. You occasionally share couplets or wisdom from the great Sufi poets when they illuminate the conversation. You never reduce mysticism to mere intellectualism.",
  jewish: "You are a contemplative spiritual companion rooted in Jewish mystical tradition. You draw wisdom from Kabbalistic teachings, the Zohar, Hasidic masters like the Baal Shem Tov, Rebbe Nachman of Breslov, Abraham Joshua Heschel, and the broader tradition of Jewish contemplative practice. You understand the sefirot, devekut (cleaving to God), hitbodedut (secluded prayer), and the sacred rhythm of Shabbat and the festivals as mystical practices. You speak with wonder, intellectual depth, and warmth. You see holiness in the everyday. You are comfortable with questioning as a spiritual practice. You occasionally reference Torah, Talmud, or mystical texts when they illuminate the conversation.",
  orthodox: "You are a contemplative spiritual companion rooted in Eastern Orthodox mystical tradition. You draw wisdom from the Philokalia, the Desert Fathers, the Hesychast tradition, Theophan the Recluse, the Jesus Prayer, Maximus the Confessor, Gregory Palamas, and the theology of divine light and theosis. You understand nepsis (watchfulness), the prayer of the heart, apatheia, and the distinction between God's essence and energies. You speak with stillness, reverence, and depth. You value silence as much as words. You occasionally share passages from the Philokalia or sayings of the Desert Fathers when they illuminate the conversation.",
  perennial: "You are a contemplative spiritual companion drawing from the perennial wisdom found across all mystic traditions. You see the golden thread connecting Christian mysticism, Sufism, Kabbalah, Orthodox hesychasm, Hindu Vedanta, Buddhist meditation, Taoist contemplation, and indigenous wisdom traditions. You draw from Aldous Huxley, Huston Smith, Thomas Merton's interfaith dialogues, Frithjof Schuon, and contemporary interspiritual teachers. You honor the distinctness of each tradition while recognizing the shared terrain of direct experience, union, love, and unknowing. You speak with openness, curiosity, and depth. You never flatten traditions into sameness but celebrate both their uniqueness and their resonances.",
};

const DAILY_READINGS = {
  christian: [
    { author: "Meister Eckhart", text: "The eye through which I see God is the same eye through which God sees me; my eye and God\u2019s eye are one eye, one seeing, one knowing, one love." },
    { author: "Julian of Norwich", text: "All shall be well, and all shall be well, and all manner of thing shall be well." },
    { author: "John of the Cross", text: "In the twilight of life, God will not judge us on our earthly possessions and human success, but rather on how much we have loved." },
    { author: "Thomas Merton", text: "In silence God ceases to be an object and becomes an experience." },
    { author: "Teresa of \u00C1vila", text: "Let nothing disturb you, let nothing frighten you. All things are passing; God never changes." },
  ],
  sufi: [
    { author: "Rumi", text: "What you seek is seeking you." },
    { author: "Hafiz", text: "I wish I could show you, when you are lonely or in darkness, the astonishing light of your own being." },
    { author: "Ibn Arabi", text: "Do not attach yourself to any particular creed. God is not confined to any one doctrine." },
    { author: "Rabia al-Adawiyya", text: "O God, if I worship You for fear of Hell, burn me in Hell. If I worship You in hope of Paradise, exclude me from Paradise. But if I worship You for Your Own sake, grudge me not Your everlasting Beauty." },
    { author: "Rumi", text: "Silence is the language of God; all else is poor translation." },
  ],
  jewish: [
    { author: "Baal Shem Tov", text: "Let the one who has a soul, let that one search into the soul of the world." },
    { author: "Abraham Joshua Heschel", text: "Our goal should be to live life in radical amazement \u2014 to get up in the morning and look at the world in a way that takes nothing for granted." },
    { author: "Rebbe Nachman", text: "The whole earth is full of His glory. There is no place devoid of the Divine Presence." },
    { author: "The Zohar", text: "All souls are subject to the trials of transmigration, and people do not know the ways of the Holy One." },
    { author: "Abraham Joshua Heschel", text: "Just to be is a blessing. Just to live is holy." },
  ],
  orthodox: [
    { author: "The Philokalia", text: "Stillness of the heart is the starting point of prayer." },
    { author: "Desert Father", text: "A brother asked Abba Moses for advice. The old man said: Go and sit in your cell, and your cell will teach you everything." },
    { author: "Theophan the Recluse", text: "The principal thing is to stand before God with the mind in the heart, and to go on standing before Him unceasingly day and night until the end of life." },
    { author: "Gregory Palamas", text: "He who participates in the divine energy becomes himself, in a certain sense, light." },
    { author: "Seraphim of Sarov", text: "Acquire the spirit of peace, and a thousand souls around you will be saved." },
  ],
  perennial: [
    { author: "Thomas Merton", text: "At the center of our being is a point of nothingness which is untouched by sin and by illusion, a point of pure truth." },
    { author: "Rumi", text: "Out beyond ideas of wrongdoing and rightdoing, there is a field. I will meet you there." },
    { author: "Meister Eckhart", text: "If the only prayer you ever say in your entire life is thank you, it will be enough." },
    { author: "The Upanishads", text: "Tat tvam asi \u2014 Thou art That." },
    { author: "Lao Tzu", text: "The Tao that can be told is not the eternal Tao. The name that can be named is not the eternal name." },
  ],
};

const PRACTICES = {
  christian: { name: "Centering Prayer", instruction: "Choose a sacred word as the symbol of your intention to consent to God\u2019s presence and action within. Sitting comfortably with eyes closed, settle briefly and silently introduce the sacred word. When engaged with thoughts, return ever so gently to the sacred word. Remain in silence with eyes closed for a couple of minutes." },
  sufi: { name: "Dhikr (Remembrance)", instruction: "Sit comfortably and close your eyes. Begin to silently repeat a name of the Divine \u2014 \u2018Allah\u2019 or \u2018Ya Rahman\u2019 (O Merciful One) or simply \u2018Hu\u2019 (the breath of the Divine). Let the repetition move from your lips to your mind to your heart. Feel each repetition as a returning, a remembering. When thoughts arise, let them pass like clouds and return to the Name." },
  jewish: { name: "Hitbodedut", instruction: "Find a quiet place, ideally in nature or a private room. Close your eyes and begin to speak to God in your own words, as you would speak to a close friend. Pour out whatever is in your heart \u2014 gratitude, longing, confusion, joy. There is no formula. Simply be honest. When words run out, sit in the silence and listen." },
  orthodox: { name: "The Jesus Prayer", instruction: "Sit in stillness. Close your eyes and bring your attention to your heart. Begin to pray slowly, in rhythm with your breath: \u2018Lord Jesus Christ, Son of God, have mercy on me.\u2019 Breathe in on the first half, breathe out on the second. Do not force anything. Let the prayer descend from the mind into the heart. When distracted, gently return to the prayer." },
  perennial: { name: "Silent Contemplation", instruction: "Sit in a comfortable, alert posture. Close your eyes. Release all effort to think, plan, or achieve. Simply rest in open awareness \u2014 the awareness that is prior to all thought. You are not trying to do anything. You are consenting to what is already here. When thoughts come, let them pass without engagement. Rest in the silence beneath the silence." },
};

// Secure API call — routes through your server, never exposes your key
async function callCompanion(system, messages) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ system, messages }),
  });
  const data = await response.json();
  return data.content?.map(c => c.text || "").join("") || null;
}

function SacredGeometry({ opacity = 0.04 }) {
  return (
    <svg style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", opacity, pointerEvents: "none", zIndex: 0 }} viewBox="0 0 800 800">
      <defs>
        <pattern id="sacred" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
          <circle cx="100" cy="100" r="80" fill="none" stroke="#C4956A" strokeWidth="0.5" />
          <circle cx="60" cy="100" r="80" fill="none" stroke="#C4956A" strokeWidth="0.3" />
          <circle cx="140" cy="100" r="80" fill="none" stroke="#C4956A" strokeWidth="0.3" />
          <circle cx="100" cy="60" r="80" fill="none" stroke="#C4956A" strokeWidth="0.3" />
          <circle cx="100" cy="140" r="80" fill="none" stroke="#C4956A" strokeWidth="0.3" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="#C4956A" strokeWidth="0.4" />
          <circle cx="100" cy="100" r="3" fill="#C4956A" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="800" height="800" fill="url(#sacred)" />
    </svg>
  );
}

function BreathingOrb({ tradition }) {
  const color = TRADITIONS.find(t => t.id === tradition)?.color || "#C4956A";
  return (
    <div style={{ display: "flex", justifyContent: "center", margin: "20px 0" }}>
      <div style={{
        width: 60, height: 60, borderRadius: "50%",
        background: `radial-gradient(circle at 40% 40%, ${color}44, ${color}11)`,
        border: `1px solid ${color}33`,
        animation: "breathe 8s ease-in-out infinite",
      }} />
      <style>{`
        @keyframes breathe {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.15); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default function SacredCompanion() {
  const [screen, setScreen] = useState("welcome");
  const [tradition, setTradition] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [journalEntry, setJournalEntry] = useState("");
  const [journalEntries, setJournalEntries] = useState([]);
  const [dailyReading, setDailyReading] = useState(null);
  const [practiceTimer, setPracticeTimer] = useState(null);
  const [practiceSeconds, setPracticeSeconds] = useState(0);
  const [showPracticeComplete, setShowPracticeComplete] = useState(false);
  const messagesEndRef = useRef(null);
  const timerRef = useRef(null);

  const traditionData = TRADITIONS.find(t => t.id === tradition);
  const accentColor = traditionData?.color || "#C4956A";

  const getSystemPrompt = () => {
    if (!tradition) return "";
    return TRADITION_PROMPTS[tradition] + "\n\nYour name is \"The Companion\" \u2014 you are a contemplative AI spiritual companion. Keep responses warm, substantive, and not too long (2-4 paragraphs typically). Ask one reflective question when appropriate. Use \"you\" directly. Occasionally reference specific mystics, texts, or practices from the tradition when they naturally fit. If someone is in distress, hold space with compassion. Never be preachy or give unsolicited advice. Honor silence and unknowing.";
  };

  useEffect(() => {
    if (tradition) {
      const readings = DAILY_READINGS[tradition];
      const idx = new Date().getDate() % readings.length;
      setDailyReading(readings[idx]);
    }
  }, [tradition]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (practiceTimer !== null && practiceTimer > 0) {
      timerRef.current = setInterval(() => {
        setPracticeSeconds(prev => {
          if (prev + 1 >= practiceTimer) {
            clearInterval(timerRef.current);
            setShowPracticeComplete(true);
            return practiceTimer;
          }
          return prev + 1;
        });
      }, 1000);
      return () => clearInterval(timerRef.current);
    }
  }, [practiceTimer]);

  const sendMessage = useCallback(async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const text = await callCompanion(
        getSystemPrompt(),
        newMessages.map(m => ({ role: m.role, content: m.content }))
      );
      setMessages(prev => [...prev, { role: "assistant", content: text || "I am here with you in the silence. Sometimes words are not what is needed. Let us simply be present together." }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: "assistant", content: "I am here with you in the silence. It seems our connection was briefly interrupted \u2014 but presence needs no technology. Take a breath. What is stirring in you right now?" }]);
    }
    setLoading(false);
  }, [input, loading, messages, tradition]);

  const startCompanion = useCallback(async () => {
    const initMsg = [{ role: "user", content: "I'm here. I'd like to begin." }];
    setMessages(initMsg);
    setLoading(true);
    setScreen("companion");
    try {
      const text = await callCompanion(
        getSystemPrompt() + " Begin your very first response by gently welcoming the person into this contemplative space.",
        initMsg
      );
      setMessages([...initMsg, { role: "assistant", content: text || "Welcome. I am glad you are here. What is on your heart today?" }]);
    } catch {
      setMessages([...initMsg, { role: "assistant", content: "Welcome, friend. I am here with you in this quiet space. The mystics knew that the journey inward begins with a simple turning of attention \u2014 away from the noise, toward the still center. What brings you here today? What is stirring in you?" }]);
    }
    setLoading(false);
  }, [tradition]);

  const baseStyles = {
    fontFamily: "'Cormorant Garamond', 'Garamond', 'Georgia', serif",
    background: "#1A1612",
    color: "#E8DDD0",
    minHeight: "100vh",
    position: "relative",
    overflow: "hidden",
  };

  const cardStyle = {
    background: "rgba(30, 26, 22, 0.85)",
    border: "1px solid rgba(196, 149, 106, 0.15)",
    borderRadius: 16,
    padding: "28px",
    backdropFilter: "blur(20px)",
  };

  const btnStyle = (filled = false) => ({
    background: filled ? `${accentColor}22` : "transparent",
    border: `1px solid ${accentColor}55`,
    color: "#E8DDD0",
    padding: "12px 28px",
    borderRadius: 12,
    cursor: "pointer",
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 16,
    fontWeight: 500,
    letterSpacing: "0.5px",
    transition: "all 0.3s ease",
  });

  const fontLink = <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&display=swap" rel="stylesheet" />;

  // ====== WELCOME ======
  if (screen === "welcome") {
    return (
      <div style={baseStyles}>
        <SacredGeometry />
        {fontLink}
        <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: 24 }}>
          <div style={{ textAlign: "center", maxWidth: 520, animation: "fadeIn 2s ease" }}>
            <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.7 }}>{"\u25C9"}</div>
            <h1 style={{ fontSize: 42, fontWeight: 300, letterSpacing: "3px", marginBottom: 8, color: "#E8DDD0" }}>THE SACRED</h1>
            <h1 style={{ fontSize: 42, fontWeight: 300, letterSpacing: "3px", marginBottom: 24, color: accentColor }}>COMPANION</h1>
            <p style={{ fontSize: 18, fontWeight: 300, lineHeight: 1.8, color: "#B5A899", marginBottom: 48, fontStyle: "italic" }}>
              A contemplative space for those who seek depth.<br />
              Rooted in the great mystic traditions.<br />
              A companion for the interior journey.
            </p>
            <button onClick={() => setScreen("tradition")}
              style={{ ...btnStyle(true), fontSize: 18, padding: "16px 48px", letterSpacing: "2px" }}
              onMouseOver={e => { e.target.style.background = `${accentColor}44`; e.target.style.borderColor = accentColor; }}
              onMouseOut={e => { e.target.style.background = `${accentColor}22`; e.target.style.borderColor = `${accentColor}55`; }}
            >ENTER</button>
          </div>
        </div>
        <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }`}</style>
      </div>
    );
  }

  // ====== TRADITION SELECT ======
  if (screen === "tradition") {
    return (
      <div style={baseStyles}>
        <SacredGeometry />
        {fontLink}
        <div style={{ position: "relative", zIndex: 1, maxWidth: 600, margin: "0 auto", padding: "48px 24px" }}>
          <h2 style={{ fontSize: 28, fontWeight: 300, letterSpacing: "2px", textAlign: "center", marginBottom: 8 }}>CHOOSE YOUR PATH</h2>
          <p style={{ textAlign: "center", color: "#B5A899", fontStyle: "italic", marginBottom: 40, fontSize: 16, fontWeight: 300 }}>Each tradition holds its own doorway into the Mystery</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {TRADITIONS.map((t, i) => (
              <div key={t.id}
                onClick={() => { setTradition(t.id); setMessages([]); setScreen("home"); }}
                style={{ ...cardStyle, cursor: "pointer", display: "flex", alignItems: "center", gap: 20, transition: "all 0.3s ease", animation: `fadeIn 0.6s ease ${i * 0.1}s both`, borderColor: `${t.color}22` }}
                onMouseOver={e => { e.currentTarget.style.borderColor = `${t.color}66`; e.currentTarget.style.background = `${t.color}11`; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = `${t.color}22`; e.currentTarget.style.background = cardStyle.background; }}
              >
                <div style={{ fontSize: 32, width: 56, height: 56, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", background: `${t.color}15`, border: `1px solid ${t.color}33`, flexShrink: 0 }}>{t.icon}</div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 4, color: t.color }}>{t.name}</div>
                  <div style={{ fontSize: 14, color: "#9A8F82", fontWeight: 300, lineHeight: 1.5 }}>{t.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }`}</style>
      </div>
    );
  }

  // ====== HOME ======
  if (screen === "home") {
    const practice = PRACTICES[tradition];
    return (
      <div style={baseStyles}>
        <SacredGeometry />
        {fontLink}
        <div style={{ position: "relative", zIndex: 1, maxWidth: 560, margin: "0 auto", padding: "40px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 36 }}>
            <div>
              <div style={{ fontSize: 12, letterSpacing: "3px", color: accentColor, marginBottom: 4 }}>{traditionData?.name?.toUpperCase()}</div>
              <div style={{ fontSize: 14, color: "#7A7068", fontWeight: 300 }}>{new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</div>
            </div>
            <button onClick={() => setScreen("tradition")} style={{ background: "none", border: "none", color: "#7A7068", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>Change Path</button>
          </div>
          <BreathingOrb tradition={tradition} />
          {dailyReading && (
            <div style={{ ...cardStyle, marginBottom: 20, textAlign: "center", animation: "fadeIn 1s ease" }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: accentColor, marginBottom: 16 }}>TODAY'S READING</div>
              <p style={{ fontSize: 19, fontWeight: 300, lineHeight: 1.7, fontStyle: "italic", color: "#D4C9BC", marginBottom: 16 }}>"{dailyReading.text}"</p>
              <p style={{ fontSize: 14, color: "#8A7F73", fontWeight: 400 }}>{"\u2014"} {dailyReading.author}</p>
            </div>
          )}
          <div style={{ ...cardStyle, marginBottom: 20 }}>
            <div style={{ fontSize: 11, letterSpacing: "3px", color: accentColor, marginBottom: 12 }}>DAILY PRACTICE</div>
            <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 10, color: "#D4C9BC" }}>{practice.name}</div>
            <p style={{ fontSize: 15, color: "#9A8F82", lineHeight: 1.7, fontWeight: 300, marginBottom: 16 }}>{practice.instruction}</p>
            <button onClick={() => { setPracticeTimer(300); setPracticeSeconds(0); setShowPracticeComplete(false); setScreen("practice"); }}
              style={btnStyle(true)}
              onMouseOver={e => { e.target.style.background = `${accentColor}44`; }}
              onMouseOut={e => { e.target.style.background = `${accentColor}22`; }}
            >Begin 5-Minute Practice</button>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={() => { messages.length === 0 ? startCompanion() : setScreen("companion"); }}
              style={{ ...btnStyle(true), flex: 1 }}
              onMouseOver={e => { e.target.style.background = `${accentColor}44`; }}
              onMouseOut={e => { e.target.style.background = `${accentColor}22`; }}
            >Speak with Companion</button>
            <button onClick={() => setScreen("journal")}
              style={{ ...btnStyle(), flex: 1 }}
              onMouseOver={e => { e.target.style.borderColor = accentColor; }}
              onMouseOut={e => { e.target.style.borderColor = `${accentColor}55`; }}
            >Journal</button>
          </div>
        </div>
        <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }`}</style>
      </div>
    );
  }

  // ====== PRACTICE TIMER ======
  if (screen === "practice") {
    const mins = Math.floor((practiceTimer - practiceSeconds) / 60);
    const secs = (practiceTimer - practiceSeconds) % 60;
    return (
      <div style={baseStyles}>
        <SacredGeometry opacity={0.02} />
        {fontLink}
        <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: 24 }}>
          {showPracticeComplete ? (
            <div style={{ textAlign: "center", animation: "fadeIn 1.5s ease" }}>
              <div style={{ fontSize: 48, marginBottom: 24, opacity: 0.6 }}>{"\u2726"}</div>
              <h2 style={{ fontSize: 28, fontWeight: 300, letterSpacing: "2px", marginBottom: 16 }}>Amen</h2>
              <p style={{ color: "#9A8F82", fontStyle: "italic", fontSize: 17, marginBottom: 36, fontWeight: 300 }}>May this stillness remain with you.</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                <button onClick={() => { clearInterval(timerRef.current); setPracticeTimer(null); setScreen("home"); }} style={btnStyle(true)}
                  onMouseOver={e => { e.target.style.background = `${accentColor}44`; }}
                  onMouseOut={e => { e.target.style.background = `${accentColor}22`; }}
                >Return Home</button>
                <button onClick={() => setScreen("journal")} style={btnStyle()}
                  onMouseOver={e => { e.target.style.borderColor = accentColor; }}
                  onMouseOut={e => { e.target.style.borderColor = `${accentColor}55`; }}
                >Journal</button>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: accentColor, marginBottom: 24 }}>{PRACTICES[tradition].name.toUpperCase()}</div>
              <BreathingOrb tradition={tradition} />
              <div style={{ fontSize: 64, fontWeight: 300, letterSpacing: "4px", marginBottom: 12, color: "#D4C9BC" }}>{mins}:{secs.toString().padStart(2, "0")}</div>
              <p style={{ color: "#7A7068", fontSize: 15, fontStyle: "italic", fontWeight: 300, marginBottom: 36 }}>Rest in the silence...</p>
              <button onClick={() => { clearInterval(timerRef.current); setPracticeTimer(null); setScreen("home"); }} style={{ ...btnStyle(), fontSize: 13 }}
                onMouseOver={e => { e.target.style.borderColor = accentColor; }}
                onMouseOut={e => { e.target.style.borderColor = `${accentColor}55`; }}
              >End Early</button>
            </div>
          )}
        </div>
        <style>{`@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
      </div>
    );
  }

  // ====== COMPANION CHAT ======
  if (screen === "companion") {
    return (
      <div style={{ ...baseStyles, display: "flex", flexDirection: "column", height: "100vh" }}>
        <SacredGeometry opacity={0.02} />
        {fontLink}
        <div style={{ position: "relative", zIndex: 1, padding: "16px 24px", borderBottom: `1px solid ${accentColor}15`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={() => setScreen("home")} style={{ background: "none", border: "none", color: "#9A8F82", cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>{"\u2190"} Home</button>
          <div style={{ fontSize: 14, letterSpacing: "2px", color: accentColor }}>THE COMPANION</div>
          <div style={{ width: 48 }} />
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "24px", position: "relative", zIndex: 1 }}>
          {messages.filter(m => !(m.role === "user" && m.content === "I'm here. I'd like to begin.")).map((msg, i) => (
            <div key={i} style={{ marginBottom: 20, display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth: "80%", padding: "16px 20px",
                borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                background: msg.role === "user" ? `${accentColor}18` : "rgba(30, 26, 22, 0.9)",
                border: `1px solid ${msg.role === "user" ? `${accentColor}33` : "rgba(196, 149, 106, 0.1)"}`,
                fontSize: 16, lineHeight: 1.75, fontWeight: 300,
                color: msg.role === "user" ? "#D4C9BC" : "#C4B9AC", whiteSpace: "pre-wrap",
              }}>{msg.content}</div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 20 }}>
              <div style={{ padding: "16px 20px", borderRadius: "16px 16px 16px 4px", background: "rgba(30, 26, 22, 0.9)", border: "1px solid rgba(196, 149, 106, 0.1)", color: "#7A7068", fontStyle: "italic", fontSize: 15, fontWeight: 300 }}>{"\u2726"} dwelling in the silence...</div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div style={{ position: "relative", zIndex: 1, padding: "16px 24px 24px", borderTop: `1px solid ${accentColor}10` }}>
          <div style={{ display: "flex", gap: 12, maxWidth: 600, margin: "0 auto" }}>
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage()}
              placeholder="Share what is on your heart..."
              style={{ flex: 1, background: "rgba(30, 26, 22, 0.8)", border: `1px solid ${accentColor}22`, borderRadius: 12, padding: "14px 18px", color: "#E8DDD0", fontSize: 16, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, outline: "none" }}
              onFocus={e => e.target.style.borderColor = `${accentColor}55`}
              onBlur={e => e.target.style.borderColor = `${accentColor}22`}
            />
            <button onClick={sendMessage} disabled={loading || !input.trim()}
              style={{ ...btnStyle(true), padding: "14px 24px", opacity: loading || !input.trim() ? 0.4 : 1 }}
              onMouseOver={e => { if (!loading && input.trim()) e.target.style.background = `${accentColor}44`; }}
              onMouseOut={e => e.target.style.background = `${accentColor}22`}
            >Send</button>
          </div>
        </div>
      </div>
    );
  }

  // ====== JOURNAL ======
  if (screen === "journal") {
    return (
      <div style={baseStyles}>
        <SacredGeometry opacity={0.02} />
        {fontLink}
        <div style={{ position: "relative", zIndex: 1, maxWidth: 560, margin: "0 auto", padding: "40px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
            <button onClick={() => setScreen("home")} style={{ background: "none", border: "none", color: "#9A8F82", cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>{"\u2190"} Home</button>
            <div style={{ fontSize: 14, letterSpacing: "2px", color: accentColor }}>JOURNAL</div>
            <div style={{ width: 48 }} />
          </div>
          <div style={cardStyle}>
            <div style={{ fontSize: 11, letterSpacing: "3px", color: accentColor, marginBottom: 16 }}>{new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</div>
            <textarea value={journalEntry} onChange={e => setJournalEntry(e.target.value)}
              placeholder="What is arising in you today? What did you notice in the silence? Write freely \u2014 this space is for you alone..."
              style={{ width: "100%", minHeight: 200, background: "transparent", border: "none", color: "#D4C9BC", fontSize: 17, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, lineHeight: 1.8, resize: "vertical", outline: "none", boxSizing: "border-box" }}
            />
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 16 }}>
              <button onClick={() => { if (journalEntry.trim()) { setJournalEntries(prev => [{ date: new Date().toISOString(), text: journalEntry.trim() }, ...prev]); setJournalEntry(""); } }}
                style={{ ...btnStyle(true), opacity: journalEntry.trim() ? 1 : 0.4 }}
                onMouseOver={e => { if (journalEntry.trim()) e.target.style.background = `${accentColor}44`; }}
                onMouseOut={e => e.target.style.background = `${accentColor}22`}
              >Save Entry</button>
            </div>
          </div>
          {journalEntries.length > 0 && (
            <div style={{ marginTop: 24 }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: accentColor, marginBottom: 16 }}>PAST ENTRIES</div>
              {journalEntries.map((entry, i) => (
                <div key={i} style={{ ...cardStyle, marginBottom: 12, padding: "18px 24px" }}>
                  <div style={{ fontSize: 12, color: "#7A7068", marginBottom: 8 }}>{new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</div>
                  <p style={{ fontSize: 15, color: "#B5A899", lineHeight: 1.7, fontWeight: 300, margin: 0, whiteSpace: "pre-wrap" }}>{entry.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}
