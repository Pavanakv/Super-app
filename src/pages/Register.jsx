import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import RegistrationForm from "../components/RegistrationForm.jsx";
import heroImage from "../assets/hero.png";

const Register = () => {
  const setUser = useStore((state) => state.setUser);
  const navigate = useNavigate();

  const handleSuccess = (formData) => {
    setUser(formData);
    navigate("/categories");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-surface">
      <div
        className="relative hidden lg:flex flex-col justify-end p-10 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.2)), url(${heroImage})`,
        }}
      >
        <h1 className="text-3xl font-bold text-white max-w-xs leading-snug">
          Discover new things on Superapp
        </h1>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <h2
            className="text-center text-5xl mb-1 text-brand-400"
            style={{ fontFamily: "'Single Day', cursive" }}
          >
            Super app
          </h2>
          <p className="text-center text-sm text-white/50 mb-8">
            Create your new account
          </p>
          <RegistrationForm onSuccess={handleSuccess} />
        </div>
      </div>
    </div>
  );
};

export default Register;