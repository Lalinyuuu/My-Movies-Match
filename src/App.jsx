import { useState } from "react";
import SurveyForm from "./components/SurveyForm";
import Summary from "./components/Summary";

export default function App() {
  const [submitted, setSubmitted] = useState(null);

  return (
    <main className="survey_screen_center">
      {!submitted ? (
        <section aria-label="movie-survey-form">
          <header className="survey_block_space_md" style={{ textAlign: "center" }}>
            <h1 className="survey_heading_title" lang="en">Movie Match</h1>
            <p className="survey_subheading_text">แบบสำรวจความชอบภาพยนตร์</p>
          </header>

          <SurveyForm onSubmit={setSubmitted} />
        </section>
      ) : (
        <section aria-label="movie-survey-summary">
          <header className="survey_block_space_md" style={{ textAlign: "center" }}>
            <h1 className="survey_heading_title" lang="en">Movie Match</h1>
            <p className="survey_subheading_text">ขอบคุณสำหรับการทำแบบสำรวจ 🎬</p>
          </header>

          <Summary data={submitted} onRestart={() => setSubmitted(null)} />
        </section>
      )}
    </main>
  );
}