import { ArrowRight } from "lucide-react";
import logo from "../assets/logo-devclub.png";
import logoRoxo from "../assets/logo-devclub-roxo.png";
import { useTheme } from "../context/ThemeContext";
import ThemeToggle from "./ThemeToggle";

export function Header() {
  const { theme } = useTheme();

  return (
    <header className="flex w-full justify-between p-4 px-8 text-text border-b border-b-text/30">
      <div>
        <img src={theme === "dark" ? logoRoxo : logo} alt="logo-devclub" className="w-8 h-8" />
      </div>
      <div className="text-sm flex items-center gap-8">
        <ThemeToggle />
        <p className="border-b border-b-transparent hover:border-b-white transition cursor-pointer">Formações</p>
        <p className="border-b border-b-transparent hover:border-b-white transition cursor-pointer">Faculdade</p>
        <p className="border-b border-b-transparent hover:border-b-white transition cursor-pointer">Área do Aluno</p>
        <button
          type="button"
          className="flex items-center justify-center gap-2 text-black bg-primary hover:bg-primary-hover dark:bg-purple dark:hover:bg-purple-hover p-2 px-3 transiction rounded-md cursor-pointer"
        >
          Quero ser Aluno <ArrowRight className="w-6 h-4" />{" "}
        </button>
      </div>
    </header>
  );
}

export default Header;
