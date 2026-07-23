import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
    type="button"
      onClick={toggleTheme}
      className="p-2 rounded-lg border border-primary dark:border-purple cursor-pointer"
    >
      {theme === 'dark'
        ? <Sun size={20} className='text-purple'/>
        : <Moon size={20} className='text-primary'/>
      }
    </button>
  );
}