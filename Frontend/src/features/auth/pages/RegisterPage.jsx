import { useEffect } from "react";
import RegisterForm from "../components/RegisterForm";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearAuthError, register } from "../auth.slice";
import "../styles/auth.scss";

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, status, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      navigate("/courses");
    }
  }, [user, navigate]);

  function handleRegister(payload) {
    dispatch(register(payload));
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Register</h2>
        <RegisterForm
          onSubmit={handleRegister}
          error={error}
          loading={status === "loading"}
        />
        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
};

export default RegisterPage;