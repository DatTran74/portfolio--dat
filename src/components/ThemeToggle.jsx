import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'

const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'dark') {
      setIsDarkMode(true)
      document.documentElement.classList.add('dark')
    } else {
      setIsDarkMode(false)
      document.documentElement.classList.remove('dark')
    }
  }, [])

    const toggleTheme = () => {
    const nextIsDarkMode = !isDarkMode
    setIsDarkMode(nextIsDarkMode)
    document.documentElement.classList.toggle('dark', nextIsDarkMode)
    localStorage.setItem('theme', nextIsDarkMode ? 'dark' : 'light')
    }

  return (
  <button type="button" onClick={toggleTheme} aria-label="Toggle theme" className={cn("fixed max-sm:hidden top-5 right-5 z-50 rounded-full transiton-colors duration-300",
    "focus:outline-hidden"
  )}>
      {isDarkMode ? <Sun className='h-6 w-6 text-yellow-300' /> : <Moon className='h-6 w-6 text-blue-900' />}
    </button>
  )
}

export default ThemeToggle; 