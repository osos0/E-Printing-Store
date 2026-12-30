import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export default function AuthPage({ mode }) {
  const isSignUp = mode === "signup";
  const [notice, setNotice] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (
      isSignUp &&
      formData.get("password") !== formData.get("confirmPassword")
    ) {
      setNotice("Passwords do not match.");
      return;
    }

    setNotice(
      isSignUp
        ? "Account creation is a preview only. Authentication is not connected yet."
        : "Sign in is a preview only. Authentication is not connected yet."
    );
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <aside className="auth-aside">
          <Link className="auth-brand" to="/" aria-label="T-Shirty home">
            <span className="auth-brand__icon" aria-hidden="true">
              <Sparkles size={24} />
            </span>
            <span>T-Shirty</span>
          </Link>

          <div className="auth-aside__message">
            <span className="auth-aside__eyebrow">WEAR YOUR VIBE</span>
            <h2>Your style, your story.</h2>
            <p>
              Sign in to pick up where you left off, or create an account to
              start making something that feels like you.
            </p>
          </div>

          <div className="auth-aside__note">
            <ShieldCheck size={19} aria-hidden="true" />
            <span>A simple preview for your T-Shirty account</span>
          </div>
        </aside>

        <div className="auth-form-panel">
          <div className="auth-form-heading">
            <span className="auth-form-heading__eyebrow">
              {isSignUp ? "JOIN T-SHIRTY" : "WELCOME BACK"}
            </span>
            <h1 id="auth-title">
              {isSignUp ? "Create your account" : "Sign in"}
            </h1>
            <p>
              {isSignUp
                ? "A few details and you’re ready to go."
                : "Enter your details to sign in to your account."}
            </p>
          </div>

          <form
            className="auth-form"
            aria-label={isSignUp ? "Create account" : "Sign in"}
            onSubmit={handleSubmit}
          >
            {isSignUp && (
              <div className="auth-field">
                <label htmlFor="auth-name">Full name</label>
                <input
                  id="auth-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="auth-email">Email address</label>
              <input
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="auth-password">Password</label>
              <input
                id="auth-password"
                name="password"
                type="password"
                autoComplete={isSignUp ? "new-password" : "current-password"}
                placeholder="At least 8 characters"
                minLength={8}
                required
              />
            </div>

            {isSignUp && (
              <div className="auth-field">
                <label htmlFor="auth-confirm-password">Confirm password</label>
                <input
                  id="auth-confirm-password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Enter your password again"
                  minLength={8}
                  required
                />
              </div>
            )}

            <button className="auth-submit" type="submit">
              {isSignUp ? "Create account" : "Sign in"}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>

          {notice && (
            <p className="auth-notice" role="status">
              {notice}
            </p>
          )}

          <p className="auth-switch">
            {isSignUp ? "Already have an account?" : "New to T-Shirty?"}{" "}
            <Link to={isSignUp ? "/signin" : "/signup"}>
              {isSignUp ? "Sign in" : "Create an account"}
            </Link>
          </p>
          <p className="auth-preview-note">
            This is a frontend preview. Your details are not sent or saved.
          </p>
        </div>
      </section>
    </main>
  );
}
