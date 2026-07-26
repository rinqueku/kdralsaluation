import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const isLight = variant === "light";
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <img src={logo} alt="KDRALSALUATION" className="h-9 w-auto" />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold text-sm tracking-tight ${
            isLight ? "text-white" : "text-foreground"
          }`}
        >
          KDRALSALUATION
        </span>
        <span
          className={`text-[10px] tracking-[0.2em] ${
            isLight ? "text-white/60" : "text-muted-foreground"
          }`}
        >
          SDN BHD · SINCE 2003
        </span>
      </div>
    </Link>
  );
}
