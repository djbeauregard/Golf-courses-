import { useState, useEffect } from "react";

const GREEN = "#1a3d2b";
const GOLD = "#c9a84c";
const CREAM = "#f5f0e8";
const LIGHT = "#faf8f4";

const SEED_COURSES = [
  { id: 1,  name: "Red Tail Golf Club",                             location: "Devens, MA",            holes: 18, par: 72, phone: "(978) 772-3273", website: "https://www.redtailgolf.net",                  emoji: "🦅" },
  { id: 2,  name: "Shaker Hills Country Club",                      location: "Harvard, MA",            holes: 18, par: 71, phone: "(978) 772-3330", website: "https://www.shakerhills.com",                 emoji: "⛳" },
  { id: 3,  name: "Atkinson Resort & Country Club",                 location: "Atkinson, NH",           holes: 18, par: 72, phone: "(603) 362-8700", website: "https://www.atkinsonresort.com",              emoji: "🏡" },
  { id: 4,  name: "Butter Brook Golf Club",                         location: "Westford, MA",           holes: 18, par: 72, phone: "(978) 692-6560", website: "https://www.butterbrookgc.com",               emoji: "🌿" },
  { id: 5,  name: "Granite Links Golf Club",                        location: "Quincy, MA",             holes: 27, par: 72, phone: "(617) 689-1900", website: "https://www.granitelinks.com",                emoji: "🪨" },
  { id: 6,  name: "George Wright Golf Course",                      location: "Hyde Park, Boston, MA",  holes: 18, par: 70, phone: "(617) 364-2300", website: "https://www.cityofbostongolf.com",            emoji: "🌳" },
  { id: 7,  name: "Cyprian Keyes Golf Club",                        location: "Boylston, MA",           holes: 18, par: 72, phone: "(508) 869-9999", website: "https://www.cypriankeyes.com",                emoji: "🏌️" },
  { id: 8,  name: "Campbell's Scottish Highlands",                  location: "Salem, NH",              holes: 18, par: 72, phone: "(603) 894-4653", website: "https://www.scottishhighlandsgolf.com",       emoji: "🏴󠁧󠁢󠁳󠁣󠁴󠁿" },
  { id: 9,  name: "Merrimack Valley Golf Club",                     location: "Methuen, MA",            holes: 18, par: 72, phone: "(978) 683-7771", website: "https://merrimackvalleygolfclub.com",          emoji: "🌊" },
  { id: 10, name: "William J. Devine Golf Course at Franklin Park", location: "Dorchester, MA",         holes: 18, par: 70, phone: "(617) 265-4084", website: "https://www.cityofbostongolf.com",            emoji: "🌲" },
  { id: 11, name: "Mount Hood Golf Club",                           location: "Melrose, MA",            holes: 18, par: 69, phone: "(781) 665-6656", website: "https://www.mthoodgolfclub.com",               emoji: "⛰️" },
  { id: 12, name: "Sagamore Spring Golf Club",                      location: "Lynnfield, MA",          holes: 18, par: 72, phone: "(781) 334-3151", website: "https://www.sagamoregolf.com",                emoji: "🌸" },
  { id: 13, name: "Black Swan Country Club",                        location: "Georgetown, MA",         holes: 18, par: 72, phone: "(978) 352-7926", website: "https://www.blackswancountryclub.com",         emoji: "🦢" },
  { id: 14, name: "Far Corner Golf Course",                         location: "Boxford, MA",            holes: 27, par: 72, phone: "(978) 352-8300", website: "https://www.farcornergolf.com",               emoji: "🌾" },
  { id: 15, name: "Hillview Golf Course",                           location: "North Reading, MA",      holes: 18, par: 69, phone: "(978) 664-4435", website: "https://www.hillviewgc.com",                  emoji: "🏔️" },
  { id: 16, name: "Trull Brook Golf Course",                        location: "Tewksbury, MA",          holes: 18, par: 72, phone: "(978) 851-6731", website: "https://trullbrook.com",                      emoji: "🦫" },
  { id: 17, name: "Hickory Hill Golf Course",                       location: "Methuen, MA",            holes: 18, par: 72, phone: "(978) 686-0822", website: "https://golfhickoryhill.com",                 emoji: "🌰" },
  { id: 18, name: "Stow Acres Country Club",                        location: "Stow, MA",               holes: 36, par: 72, phone: "(978) 568-1100", website: "https://www.stowacres.com",                   emoji: "🍂" },
  { id: 19, name: "The Brookside Club",                             location: "Bourne, MA",             holes: 18, par: 72, phone: "(508) 743-4653", website: "https://www.golfbrookside.com",               emoji: "🌉" },
  { id: 20, name: "Cape Cod Country Club",                          location: "East Falmouth, MA",      holes: 18, par: 71, phone: "(508) 563-9842", website: "https://www.capecodcountryclub.com",           emoji: "🦞" },
  { id: 21, name: "Falmouth Country Club",                          location: "East Falmouth, MA",      holes: 27, par: 72, phone: "(508) 548-3211", website: "https://www.falmouthcountryclub.com",          emoji: "⛵" },
  { id: 22, name: "Pinehills Golf Club",                            location: "Plymouth, MA",           holes: 36, par: 72, phone: "(508) 209-3000", website: "https://www.pinehillsgolf.com",               emoji: "🌲" },
  { id: 23, name: "Waverly Oaks Golf Club",                         location: "Plymouth, MA",           holes: 18, par: 72, phone: "(508) 224-6700", website: "https://www.waverlyoaksgc.com",               emoji: "🌳" },
  { id: 24, name: "Crosswinds Golf Club",                           location: "Plymouth, MA",           holes: 18, par: 72, phone: "(508) 830-1199", website: "https://www.golfcrosswinds.com",              emoji: "💨" },
  { id: 25, name: "Wachusett Country Club",                         location: "West Boylston, MA",      holes: 18, par: 72, phone: "(508) 835-2264", website: "https://wachusettcc.com",                     emoji: "⛳" },
  { id: 26, name: "South Shore Country Club",                       location: "Hingham, MA",            holes: 18, par: 72, phone: "(781) 749-1747", website: "https://www.southshorecc.com",                emoji: "🌊" },
  { id: 27, name: "New Meadows Golf Club",                          location: "Topsfield, MA",          holes: 9,  par: 70, phone: "(978) 887-9307", website: "https://newmeadowsgolf.com",                  emoji: "🌱" },
  { id: 28, name: "Beverly Golf & Tennis",                          location: "Beverly, MA",            holes: 18, par: 72, phone: "(978) 922-9072", website: "https://beverlygolfandtennis.com",            emoji: "🎾" },
];

const SEED_REVIEWS = [
  { id: 1, courseId: 1, author: "Mike T.", rating: 5, comment: "Best course in the area. Fairways were immaculate and the layout is really fun.", date: "May 10, 2026", replies: [{ id: 101, author: "Jake R.", comment: "Agreed — played it last weekend. 18th hole is a great finish.", date: "May 11, 2026" }] },
  { id: 2, courseId: 1, author: "Dan W.", rating: 4, comment: "Great conditions. Pace of play was a little slow but overall a top tier round.", date: "May 8, 2026", replies: [] },
  { id: 3, courseId: 5, author: "Chris L.", rating: 5, comment: "Views of Boston from Granite Links are unreal. Pricey but feels special every time.", date: "Apr 20, 2026", replies: [{ id: 102, author: "Ryan P.", comment: "That back nine view might be the best in Massachusetts.", date: "Apr 21, 2026" }] },
  { id: 4, courseId: 4, author: "Tom H.", rating: 4, comment: "Butter Brook is a sleeper hit. Great shape, reasonable price, never too crowded.", date: "Apr 15, 2026", replies: [] },
];

const EMOJIS = ["⛳", "🌊", "🌿", "🌴", "🏔️", "🏝️", "🌲", "🦅", "🌬️", "⚫", "🏌️", "🌅", "🦢", "🌸", "🍂", "🌾", "⛵", "💨", "🌳", "🏡"];

function Stars({ value, onChange, size = 22 }) {
  const [hov, setHov] = useState(0);
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[1, 2, 3, 4, 5].map(s => (
        <span key={s}
          onClick={() => onChange?.(s)}
          onMouseEnter={() => onChange && setHov(s)}
          onMouseLeave={() => onChange && setHov(0)}
          style={{ fontSize: size, color: s <= (hov || value) ? GOLD : "#d4ccba", cursor: onChange ? "pointer" : "default", transition: "color 0.1s", userSelect: "none" }}>
          ★
        </span>
      ))}
    </div>
  );
}

function avgRating(reviews, courseId) {
  const r = reviews.filter(r => r.courseId === courseId);
  if (!r.length) return null;
  return (r.reduce((a, b) => a + b.rating, 0) / r.length).toFixed(1);
}

function Input({ label, value, onChange, placeholder }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#888", marginBottom: 6 }}>{label}</label>}
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: "1.5px solid #ddd8cc", fontSize: 14, fontFamily: "inherit", background: "#fff", outline: "none", boxSizing: "border-box", color: "#1a1a1a" }} />
    </div>
  );
}

function ReplyBox({ onSubmit, onCancel }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const ok = name.trim() && text.trim();
  return (
    <div style={{ marginTop: 10, padding: "12px", background: CREAM, borderRadius: 10 }}>
      <Input value={name} onChange={setName} placeholder="Your name" />
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Write a reply..." rows={2}
        style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1.5px solid #ddd8cc", fontSize: 13, fontFamily: "inherit", background: "#fff", resize: "none", outline: "none", boxSizing: "border-box", marginBottom: 10 }} />
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => { if (ok) onSubmit(name.trim(), text.trim()); }}
          disabled={!ok}
          style={{ padding: "8px 18px", borderRadius: 8, border: "none", background: ok ? GREEN : "#ccc", color: "#fff", fontSize: 13, cursor: ok ? "pointer" : "not-allowed", fontFamily: "inherit", fontWeight: 600 }}>
          Post Reply
        </button>
        <button onClick={onCancel}
          style={{ padding: "8px 14px", borderRadius: 8, border: "1.5px solid #ddd", background: "transparent", fontSize: 13, cursor: "pointer", fontFamily: "inherit", color: "#888" }}>
          Cancel
        </button>
      </div>
    </div>
  );
}

function ReviewCard({ review, onAddReply }) {
  const [showReply, setShowReply] = useState(false);
  return (
    <div style={{ background: "#fff", borderRadius: 14, padding: "18px 20px", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", border: "1px solid #ece7db", marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: "50%", background: GREEN, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15, flexShrink: 0 }}>
            {review.author[0].toUpperCase()}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{review.author}</div>
            <div style={{ fontSize: 11, color: "#bbb" }}>{review.date}</div>
          </div>
        </div>
        <Stars value={review.rating} size={16} />
      </div>
      <p style={{ margin: "0 0 12px", fontSize: 14, color: "#444", lineHeight: 1.65 }}>{review.comment}</p>
      {review.replies.length > 0 && (
        <div style={{ marginLeft: 16, borderLeft: `3px solid #e8e0cc`, paddingLeft: 14, marginBottom: 10 }}>
          {review.replies.map(rep => (
            <div key={rep.id} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                <div style={{ width: 26, height: 26, borderRadius: "50%", background: GOLD, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>
                  {rep.author[0].toUpperCase()}
                </div>
                <span style={{ fontWeight: 700, fontSize: 13 }}>{rep.author}</span>
                <span style={{ fontSize: 11, color: "#bbb" }}>{rep.date}</span>
              </div>
              <p style={{ margin: "0 0 0 34px", fontSize: 13, color: "#555", lineHeight: 1.5 }}>{rep.comment}</p>
            </div>
          ))}
        </div>
      )}
      <button onClick={() => setShowReply(!showReply)}
        style={{ background: "none", border: "none", color: GREEN, fontSize: 13, cursor: "pointer", padding: 0, fontFamily: "inherit", fontWeight: 600 }}>
        ↩ Reply
      </button>
      {showReply && (
        <ReplyBox
          onSubmit={(name, text) => { onAddReply(review.id, name, text); setShowReply(false); }}
          onCancel={() => setShowReply(false)}
        />
      )}
    </div>
  );
}

function AddCourseModal({ onSave, onClose }) {
  const [form, setForm] = useState({ name: "", location: "", holes: "18", par: "72", phone: "", website: "", emoji: "⛳" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const ok = form.name.trim() && form.location.trim();
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: "#fff", borderRadius: 18, padding: "28px 24px", maxWidth: 480, width: "100%", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 12px 48px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
          <div style={{ fontWeight: 700, fontSize: 18, color: GREEN }}>Add a Course</div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#aaa", lineHeight: 1 }}>×</button>
        </div>
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#888", marginBottom: 8 }}>Icon</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {EMOJIS.map(e => (
              <button key={e} onClick={() => set("emoji", e)}
                style={{ width: 38, height: 38, borderRadius: 8, border: `2px solid ${form.emoji === e ? GREEN : "#ddd"}`, background: form.emoji === e ? CREAM : "#fff", fontSize: 20, cursor: "pointer" }}>
                {e}
              </button>
            ))}
          </div>
        </div>
        <Input label="Course Name *" value={form.name} onChange={v => set("name", v)} placeholder="e.g. Augusta National" />
        <Input label="Location *" value={form.location} onChange={v => set("location", v)} placeholder="e.g. Augusta, GA" />
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ flex: 1 }}><Input label="Holes" value={form.holes} onChange={v => set("holes", v)} placeholder="18" /></div>
          <div style={{ flex: 1 }}><Input label="Par" value={form.par} onChange={v => set("par", v)} placeholder="72" /></div>
        </div>
        <Input label="Pro Shop Phone" value={form.phone} onChange={v => set("phone", v)} placeholder="+1 (555) 000-0000" />
        <Input label="Website" value={form.website} onChange={v => set("website", v)} placeholder="https://..." />
        <button onClick={() => { if (ok) { onSave({ ...form, holes: parseInt(form.holes) || 18, par: parseInt(form.par) || 72, id: Date.now() }); onClose(); } }}
          disabled={!ok}
          style={{ width: "100%", padding: "14px", borderRadius: 12, border: "none", background: ok ? GREEN : "#ccc", color: "#fff", fontWeight: 700, fontSize: 15, cursor: ok ? "pointer" : "not-allowed", fontFamily: "inherit", marginTop: 4 }}>
          Add Course
        </button>
      </div>
    </div>
  );
}

function ReviewModal({ course, onSave, onClose }) {
  const [form, setForm] = useState({ author: "", rating: 0, comment: "" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const ok = form.author.trim() && form.rating && form.comment.trim();
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: "#fff", borderRadius: 18, padding: "28px 24px", maxWidth: 460, width: "100%", boxShadow: "0 12px 48px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <div style={{ fontWeight: 700, fontSize: 18, color: GREEN }}>Write a Review</div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#aaa" }}>×</button>
        </div>
        <div style={{ fontSize: 13, color: "#999", marginBottom: 22 }}>{course.name}</div>
        <Input label="Your Name" value={form.author} onChange={v => set("author", v)} placeholder="e.g. Mike T." />
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#888", marginBottom: 8 }}>Rating</label>
          <Stars value={form.rating} onChange={v => set("rating", v)} size={32} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#888", marginBottom: 6 }}>Your Review</label>
          <textarea value={form.comment} onChange={e => set("comment", e.target.value)} rows={4}
            placeholder="How were the conditions? Layout? Value for money?"
            style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: "1.5px solid #ddd8cc", fontSize: 14, fontFamily: "inherit", resize: "vertical", outline: "none", boxSizing: "border-box" }} />
        </div>
        <button onClick={() => { if (ok) onSave(form); }}
          disabled={!ok}
          style={{ width: "100%", padding: "14px", borderRadius: 12, border: "none", background: ok ? GREEN : "#ccc", color: "#fff", fontWeight: 700, fontSize: 15, cursor: ok ? "pointer" : "not-allowed", fontFamily: "inherit" }}>
          Post Review
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [courses, setCourses] = useState(SEED_COURSES);
  const [reviews, setReviews] = useState(SEED_REVIEWS);
  const [view, setView] = useState("home");
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [toast, setToast] = useState("");

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  }

  function openCourse(course) {
    setSelected(course);
    setView("course");
    setSearch("");
    window.scrollTo(0, 0);
  }

  function addCourse(data) {
    setCourses(c => [...c, data]);
    showToast("Course added! ⛳");
  }

  function addReview(form) {
    const date = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    setReviews(r => [...r, { id: Date.now(), courseId: selected.id, ...form, date, replies: [] }]);
    setShowReviewModal(false);
    showToast("Review posted! 🏌️");
  }

  function addReply(reviewId, author, comment) {
    const date = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    setReviews(rs => rs.map(r => r.id === reviewId
      ? { ...r, replies: [...r.replies, { id: Date.now(), author, comment, date }] }
      : r
    ));
    showToast("Reply posted!");
  }

  // Sort: rated courses first by rating desc, then unrated alphabetically
  const filtered = courses
    .filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.location.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const ra = avgRating(reviews, a.id);
      const rb = avgRating(reviews, b.id);
      if (ra && rb) return parseFloat(rb) - parseFloat(ra);
      if (ra) return -1;
      if (rb) return 1;
      return a.name.localeCompare(b.name);
    });

  const courseReviews = selected ? reviews.filter(r => r.courseId === selected.id) : [];
  const rating = selected ? avgRating(reviews, selected.id) : null;

  return (
    <div style={{ fontFamily: "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif", background: LIGHT, minHeight: "100vh" }}>

      {toast && (
        <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", background: GREEN, color: "#fff", padding: "12px 24px", borderRadius: 50, fontSize: 14, fontWeight: 600, zIndex: 999, boxShadow: "0 4px 20px rgba(0,0,0,0.2)", whiteSpace: "nowrap" }}>
          {toast}
        </div>
      )}

      {showAddCourse && <AddCourseModal onSave={addCourse} onClose={() => setShowAddCourse(false)} />}
      {showReviewModal && selected && <ReviewModal course={selected} onSave={addReview} onClose={() => setShowReviewModal(false)} />}

      <nav style={{ background: GREEN, color: CREAM, padding: "0 20px", display: "flex", alignItems: "center", height: 58, boxShadow: "0 2px 16px rgba(0,0,0,0.2)", position: "sticky", top: 0, zIndex: 100 }}>
        <div onClick={() => setView("home")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", flex: 1 }}>
          <span style={{ fontSize: 22 }}>⛳</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: CREAM }}>The Caddie Book</div>
            <div style={{ fontSize: 9, color: GOLD, letterSpacing: 2, textTransform: "uppercase" }}>Golf Course Reviews</div>
          </div>
        </div>
        {view === "home" ? (
          <button onClick={() => setShowAddCourse(true)}
            style={{ background: GOLD, border: "none", color: "#fff", borderRadius: 8, padding: "7px 14px", cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "inherit" }}>
            + Add Course
          </button>
        ) : (
          <button onClick={() => setView("home")}
            style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: CREAM, borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
            ← Back
          </button>
        )}
      </nav>

      {/* HOME */}
      {view === "home" && (
        <div style={{ maxWidth: 620, margin: "0 auto", padding: "28px 16px" }}>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="🔍  Search courses or locations..."
            style={{ width: "100%", padding: "13px 16px", borderRadius: 12, border: "2px solid #ddd8cc", fontSize: 15, fontFamily: "inherit", background: "#fff", outline: "none", boxSizing: "border-box", marginBottom: 20, color: "#1a1a1a" }} />

          <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#aaa", marginBottom: 14 }}>
            {filtered.length} Course{filtered.length !== 1 ? "s" : ""} · Ranked by Rating
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "50px 0", color: "#bbb" }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>🏌️</div>
              <div style={{ fontSize: 15 }}>No courses found. Add one!</div>
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filtered.map((course, index) => {
              const r = avgRating(reviews, course.id);
              const count = reviews.filter(rv => rv.courseId === course.id).length;
              const isRanked = !!r;
              return (
                <div key={course.id} onClick={() => openCourse(course)}
                  style={{ background: "#fff", borderRadius: 16, padding: "16px 18px", cursor: "pointer", border: "1px solid #ece7db", boxShadow: "0 1px 6px rgba(0,0,0,0.06)", display: "flex", alignItems: "center", gap: 14, transition: "box-shadow 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 18px rgba(26,61,43,0.13)"}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = "0 1px 6px rgba(0,0,0,0.06)"}>
                  {isRanked && (
                    <div style={{ width: 28, textAlign: "center", fontSize: 13, fontWeight: 800, color: index === 0 ? GOLD : index === 1 ? "#888" : index === 2 ? "#b87333" : "#bbb", flexShrink: 0 }}>
                      #{index + 1}
                    </div>
                  )}
                  <div style={{ width: 50, height: 50, borderRadius: 12, background: CREAM, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>
                    {course.emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{course.name}</div>
                    <div style={{ fontSize: 12, color: "#888", marginBottom: 6 }}>📍 {course.location} · {course.holes} holes · Par {course.par}</div>
                    {r ? (
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ color: GOLD, fontSize: 13 }}>★</span>
                        <span style={{ fontWeight: 700, fontSize: 13, color: GREEN }}>{r}</span>
                        <span style={{ color: "#bbb", fontSize: 12 }}>({count} review{count !== 1 ? "s" : ""})</span>
                      </div>
                    ) : (
                      <span style={{ fontSize: 12, color: "#bbb", fontStyle: "italic" }}>No reviews yet</span>
                    )}
                  </div>
                  <span style={{ color: "#ccc", fontSize: 20, flexShrink: 0 }}>›</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* COURSE PAGE */}
      {view === "course" && selected && (
        <div style={{ maxWidth: 620, margin: "0 auto", padding: "0 0 40px" }}>
          <div style={{ background: GREEN, color: CREAM, padding: "28px 24px 24px" }}>
            <div style={{ fontSize: 44, marginBottom: 10 }}>{selected.emoji}</div>
            <h1 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 700, color: "#fff" }}>{selected.name}</h1>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", marginBottom: 16 }}>
              📍 {selected.location} &nbsp;·&nbsp; {selected.holes} holes &nbsp;·&nbsp; Par {selected.par}
            </div>
            {rating ? (
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                <span style={{ fontWeight: 800, fontSize: 30, color: GOLD }}>{rating}</span>
                <Stars value={Math.round(rating)} size={20} />
                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>({courseReviews.length} review{courseReviews.length !== 1 ? "s" : ""})</span>
              </div>
            ) : (
              <div style={{ color: "rgba(255,255,255,0.45)", fontStyle: "italic", fontSize: 14, marginBottom: 18 }}>No reviews yet — be the first!</div>
            )}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {selected.phone && (
                <a href={`tel:${selected.phone}`}
                  style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, padding: "8px 14px", color: CREAM, textDecoration: "none", fontSize: 13, fontWeight: 600 }}>
                  📞 {selected.phone}
                </a>
              )}
              {selected.website && (
                <a href={selected.website} target="_blank" rel="noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, padding: "8px 14px", color: CREAM, textDecoration: "none", fontSize: 13, fontWeight: 600 }}>
                  🌐 Website ↗
                </a>
              )}
            </div>
          </div>

          <div style={{ padding: "20px 16px 0" }}>
            <button onClick={() => setShowReviewModal(true)}
              style={{ width: "100%", padding: "13px", borderRadius: 12, border: "none", background: GOLD, color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 2px 10px rgba(201,168,76,0.35)", marginBottom: 24 }}>
              ✍️ Write a Review
            </button>

            <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#aaa", marginBottom: 14 }}>
              {courseReviews.length} Review{courseReviews.length !== 1 ? "s" : ""}
            </div>

            {courseReviews.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px 0", color: "#bbb" }}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>🏌️</div>
                <div style={{ fontSize: 14 }}>No reviews yet. Be the first to rate this course!</div>
              </div>
            ) : (
              courseReviews.slice().reverse().map(review => (
                <ReviewCard key={review.id} review={review} onAddReply={addReply} />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
