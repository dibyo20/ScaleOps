import { useEffect } from 'react'
import LoginForm from '../components/LoginForm'
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearAuthError, login } from '../auth.slice';
import '../styles/auth.scss';

const LoginPage = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {user, status, error} = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(clearAuthError());
    }, [dispatch]);

    useEffect(() => {
        if(user){
            navigate('/courses');
        }
    }, [user, navigate]);

    function handleLogin(credentials){
        dispatch(login(credentials));
    }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Login</h2>
        <LoginForm 
        onSubmit={handleLogin}
        error={error}
        loading={status === 'loading'}
        />
        <p className="auth-footer">
            New Student? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </section>
  )
}

export default LoginPage