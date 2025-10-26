import React from "react";
function OtpStep({ onVerify, error }) {
  return (
    <form onSubmit={onVerify}>
      <h5 className="mb-3 text center">کد تایید ارسال شد</h5>
      {error && <div className="alert alert-danger">{error}</div>}
      <input name="code" className="form-control mb-3" placeholder="کد تایید" />
      <div id="recaptcha-container"></div>
      <button className="btn btn-success w-100">تایید</button>
    </form>
  );
}
export default OtpStep;
