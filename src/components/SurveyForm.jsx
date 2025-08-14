import { useState } from "react";
import TextField from "./TextField";
import RadioGroup from "./RadioGroup";
import { movies } from "../constants/movies";
import { validateSurvey } from "../utils/validation";

export default function SurveyForm({ onSubmit }) {
  const [form, setForm] = useState({ name: "", email: "", movieId: "", comment: "" });
  const [errors, setErrors] = useState({});

  const set_field = (key) => (val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
 
    setErrors((prev) => {
      const { [key]: _omit, ...rest } = prev;
      return rest;
    });
  };

  const reset_form = () => {
    setForm({ name: "", email: "", movieId: "", comment: "" });
    setErrors({});
  };

  const submit_form = (e) => {
    e.preventDefault();
    const eobj = validateSurvey(form);
    setErrors(eobj);
    if (Object.keys(eobj).length) return;

    const movie = movies.find((m) => m.id === form.movieId);
    onSubmit?.({ ...form, movie });
  };

  return (
    <form onSubmit={submit_form} className="survey_page_card">
      <h1 className="survey_heading_title">Movie Preference Survey</h1>
      <p className="survey_subheading_text">กรอกข้อมูลสั้น ๆ แล้วเลือกหนังที่ชอบที่สุด 1 เรื่อง</p>

      <div className="survey_block_space_lg"></div>

      <div className="survey_grid_2">
        <TextField
          label="ชื่อ *"
          name="name"
          value={form.name}
          onChange={set_field("name")}
          placeholder="เช่น ลัลน์ลลินดิ์ คนสวย"
          error={errors.name}
        />

        <TextField
          label="อีเมล *"
          name="email"
          type="email"
          value={form.email}
          onChange={set_field("email")}
          placeholder="you@example.com"
          error={errors.email}
        />
      </div>

      <RadioGroup
        name="movie"
        label="เลือกภาพยนตร์ที่คุณชอบ *"
        options={movies}
        value={form.movieId}
        onChange={set_field("movieId")}
        error={errors.movieId}
        className="survey_section_movies"
      />

      <div className="survey_field_group">
        <label className="survey_section_label" htmlFor="comment">
          แสดงความคิดเห็น (ไม่บังคับ)
        </label>
        <textarea
          id="comment"
          rows={5}
          value={form.comment}
          onChange={(e) => set_field("comment")(e.target.value)}
          className="survey_textarea_field"
          placeholder="ชอบ/ไม่ชอบ เพราะอะไร…"
        />
      </div>

      <div className="survey_buttons_row">
        <button type="submit" className="survey_button_primary">ส่งแบบสำรวจ</button>
        <button type="button" onClick={reset_form} className="survey_button_secondary">รีเซ็ต</button>
      </div>
    </form>
  );
}