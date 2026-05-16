import { Link } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import { useRegister } from "../hooks/useRegister";

export default function RegisterPage() {
  const { form, handleChange, handleRegister } = useRegister();

  return (
    <AuthCard title="Register" subtitle="Create your account">
      <form onSubmit={handleRegister}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          required
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit">Register</button>
      </form>

      <p className="auth-link">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </AuthCard>
  );
}