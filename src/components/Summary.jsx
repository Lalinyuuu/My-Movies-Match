export default function Summary({ data, onRestart }) {
  const { name, email, movie, comment } = data;

  return (
    <div className="survey_page_card">
      <h2 className="survey_heading_title">สรุปการส่งแบบสำรวจ</h2>

      <ul className="survey_text_main" style={{ margin: "0 0 1rem 1rem", listStyle: "disc" }}>
        <li><b>ชื่อ:</b> {name}</li>
        <li><b>อีเมล:</b> {email}</li>
        <li>
          <b>ภาพยนตร์ที่เลือก:</b> {movie.title} ({movie.year}) – {movie.director}
        </li>
        <li>
          <b>ความคิดเห็น:</b> {comment?.trim() ? comment : "—"}
        </li>
      </ul>

      <button onClick={onRestart} type="button" className="survey_button_primary">
        เริ่มทำแบบสำรวจใหม่
      </button>
    </div>
  );
}