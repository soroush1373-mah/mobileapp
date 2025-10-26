import React from "react";
function InputStep({ input, setInput, onNext, error }) {
  return (
    <form onSubmit={onNext}>
      <h4 className="mb-3 text-center">ورود یا ثبت نام</h4>
      {error && <div className="alert alert-denger">{error}</div>}
      <input
        className="form-control mb-3"
        placeholder="ایمیل یا شماره تلفن"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button className="btn btn-primary w-100">ادامه</button>
    </form>
  );
}
export default InputStep;
