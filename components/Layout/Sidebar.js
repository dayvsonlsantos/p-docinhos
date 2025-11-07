// components/Layout/Sidebar.js
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useTheme } from '../../contexts/ThemeContext'
import { FaHome, FaBox, FaWeight, FaCookie, FaCookieBite } from 'react-icons/fa'

export default function Sidebar({ activePage, onClose }) {
  const router = useRouter()
  const { theme } = useTheme()
  
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: FaHome },
    { name: 'Produtos', path: '/products', icon: FaBox },
    { name: 'Massas', path: '/masses', icon: FaWeight },
    { name: 'Docinhos', path: '/candies', icon: FaCookie },
  ]

  return (
    <div className="h-full glass-dark w-80 flex flex-col">
      <div className="p-6 border-b border-white/10 dark:border-gray-200/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-500 flex items-center justify-center text-white">
            <FaCookieBite size={20} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary">Docinhos</h1>
            <p className="text-secondary text-sm">Master</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = router.pathname === item.path
          const IconComponent = item.icon
          
          return (
            <Link
              key={item.name}
              href={item.path}
              onClick={onClose}
              className={`flex items-center gap-3 p-4 rounded-2xl transition-all ${
                isActive 
                  ? 'bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/30' 
                  : 'text-secondary hover:bg-white/10 dark:hover:bg-gray-800/50 hover:text-primary'
              }`}
            >
              <IconComponent size={18} />
              <span className="font-medium">{item.name}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-white/10 dark:border-gray-200/10">
        <div className="text-center text-secondary text-sm">
          <p>Tema: {theme === 'dark' ? 'Escuro' : 'Claro'}</p>
          <p>v2.0.0</p>
        </div>
      </div>
    </div>
  )
}