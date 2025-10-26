import React from "react";
function PasswordStep({ password, setPassword, onSubmit, error }) {
  return (
    <form onSubmit={onSubmit}>
      <h5 className="mb-3 text-center">رمز ورود خود را وارد کنید</h5>
      {error && <div className="alert alert-denger">{error}</div>}
      <input
        type="password"
        className="form-control mb-3"
        placeholder="رمز عبور"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="btn btn-primary w-100">ورود/ثبت نام</button>
    </form>
  );
}
export default PasswordStep;
