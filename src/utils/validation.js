const email_regex =
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

export function validateSurvey(form) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "โปรดใส่ชื่อของคุณ";
  }

  if (!form.email.trim()) {
    errors.email = "โปรดใส่อีเมลของคุณ";
  } else if (!email_regex.test(form.email.trim())) {
    errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  }

  if (!form.movieId) {
    errors.movieId = "กรุณาเลือกหนังที่คุณชอบ";
  }

  return errors;
}