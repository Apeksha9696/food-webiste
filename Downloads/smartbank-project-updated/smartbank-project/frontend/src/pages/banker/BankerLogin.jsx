import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../../components/AuthShell";
import bankerApi from "../../api/bankerAxios";
import { useBankerAuth } from "../../context/BankerAuthContext";

export default function BankerLogin() {
  const { login } = useBankerAuth();
  const navigate = useNavigate();
  const [useCredentials, setUseCredentials] = useState(false);
  const [idForm, setIdForm] = useState({ fullName: "", bankerId: "" });
  const [credForm, setCredForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleIdSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(idForm.fullName, idForm.bankerId);
      navigate("/banker/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Sign in failed. Check your name and banker ID.");
    } finally {
      setLoading(false);
    }
  };

  const handleCredSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await bankerApi.post("/banker/login-credentials", credForm);
      localStorage.setItem("smartbank_banker_token", data.token);
      navigate("/banker/dashboard");
      // Force a reload so BankerAuthContext picks up the freshly-set token.
      window.location.reload();
    } catch (err) {
      setError(err?.response?.data?.message || "Sign in failed. Check your email and password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Banker desk"
      title="Banker sign in"
      footer={
        <>
          First time here?{" "}
          <Link to="/banker/register" className="text-maroon-600 font-semibold hover:underline">
            Register with the bank
          </Link>
          <br />
          <Link to="/login" className="text-navy-600 hover:underline">
            Back to customer sign in
          </Link>
        </>
      }
    >
      {error && (
        <div className="text-sm bg-maroon-50 border border-maroon-100 text-maroon-700 px-3 py-2 rounded-lg mb-4">
          {error}
        </div>
      )}

      {!useCredentials ? (
        <form onSubmit={handleIdSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-800 mb-1">Full name</label>
            <input
              required
              value={idForm.fullName}
              onChange={(e) => setIdForm({ ...idForm, fullName: e.target.value })}
              className="w-full rounded-lg border border-navy-800/15 px-3 py-2.5 bg-white focus:border-maroon-600 outline-none text-sm"
              placeholder="Your registered name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-800 mb-1">Banker ID</label>
            <input
              required
              value={idForm.bankerId}
              onChange={(e) => setIdForm({ ...idForm, bankerId: e.target.value.toUpperCase() })}
              className="w-full rounded-lg border border-navy-800/15 px-3 py-2.5 bg-white focus:border-maroon-600 outline-none text-sm font-mono"
              placeholder="BNK-XXXXXX"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-maroon-600 hover:bg-maroon-700 text-parchment font-semibold py-2.5 rounded-lg transition-colors disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
          <button
            type="button"
            onClick={() => {
              setError("");
              setUseCredentials(true);
            }}
            className="w-full text-xs text-navy-600/70 hover:text-navy-800 hover:underline"
          >
            Don't have your ID yet? Sign in with email &amp; password instead
          </button>
        </form>
      ) : (
        <form onSubmit={handleCredSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-800 mb-1">Work email</label>
            <input
              type="email"
              required
              value={credForm.email}
              onChange={(e) => setCredForm({ ...credForm, email: e.target.value })}
              className="w-full rounded-lg border border-navy-800/15 px-3 py-2.5 bg-white focus:border-maroon-600 outline-none text-sm"
              placeholder="you@gmail.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-800 mb-1">Password</label>
            <input
              type="password"
              required
              value={credForm.password}
              onChange={(e) => setCredForm({ ...credForm, password: e.target.value })}
              className="w-full rounded-lg border border-navy-800/15 px-3 py-2.5 bg-white focus:border-maroon-600 outline-none text-sm"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-maroon-600 hover:bg-maroon-700 text-parchment font-semibold py-2.5 rounded-lg transition-colors disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
          <button
            type="button"
            onClick={() => {
              setError("");
              setUseCredentials(false);
            }}
            className="w-full text-xs text-navy-600/70 hover:text-navy-800 hover:underline"
          >
            Use name &amp; banker ID instead
          </button>
        </form>
      )}
    </AuthShell>
  );
}
