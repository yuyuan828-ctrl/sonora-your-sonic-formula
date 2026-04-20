import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/contexts/LanguageContext";

const SignUp = () => {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Auth integration will be added later
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative">
      {/* Ambient background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/[0.03] blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-gold/[0.02] blur-[100px]" />

      <div className="relative z-10 w-full max-w-[420px] px-6">
        {/* Branding */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-block font-display text-2xl font-semibold tracking-wider text-gold-gradient mb-8">
            Sonora
          </Link>
          <h1 className="font-display text-3xl font-semibold text-foreground/95 tracking-wide mb-3">
            {t("signup.title")}
          </h1>
          <p className="text-sm font-body text-muted-foreground/50">
            {t("signup.desc")}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-[11px] font-body font-medium tracking-wider uppercase text-muted-foreground/50">
              {t("signup.name")}
            </label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-card/40 border-border/60 focus:border-gold/30 focus:ring-gold/20 h-11 text-foreground/90 placeholder:text-muted-foreground/30"
              placeholder="Your name"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-body font-medium tracking-wider uppercase text-muted-foreground/50">
              {t("signup.email")}
            </label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-card/40 border-border/60 focus:border-gold/30 focus:ring-gold/20 h-11 text-foreground/90 placeholder:text-muted-foreground/30"
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-body font-medium tracking-wider uppercase text-muted-foreground/50">
              {t("signup.password")}
            </label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-card/40 border-border/60 focus:border-gold/30 focus:ring-gold/20 h-11 text-foreground/90 placeholder:text-muted-foreground/30"
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-body font-medium tracking-wider uppercase text-muted-foreground/50">
              {t("signup.confirm")}
            </label>
            <Input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="bg-card/40 border-border/60 focus:border-gold/30 focus:ring-gold/20 h-11 text-foreground/90 placeholder:text-muted-foreground/30"
              placeholder="••••••••"
            />
          </div>

          <Button variant="hero" size="lg" className="w-full text-base mt-2">
            {t("signup.button")}
          </Button>
        </form>

        {/* Secondary link */}
        <div className="text-center mt-8">
          <Link
            to="/login"
            className="text-sm font-body text-muted-foreground/50 hover:text-gold/70 transition-colors"
          >
            {t("signup.login")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
