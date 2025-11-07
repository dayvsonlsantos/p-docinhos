// pages/index.js
import Layout from '../components/Layout/Layout'
import GlassCard from '../components/UI/GlassCard'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { FaBox, FaWeight, FaCookie, FaCalculator, FaArrowRight } from 'react-icons/fa'

export default function Dashboard() {
  const [stats, setStats] = useState({ products: 0, masses: 0, candies: 0 })
  const router = useRouter()

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      const [productsRes, massesRes, candiesRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/masses'),
        fetch('/api/candies')
      ])
      
      const products = await productsRes.json()
      const masses = await massesRes.json()
      const candies = await candiesRes.json()
      
      setStats({
        products: products.length,
        masses: masses.length,
        candies: candies.length
      })
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error)
    }
  }

  const handleNavigation = (path) => {
    router.push(path)
  }

  const QuickActionCard = ({ icon: Icon, title, description, path, color }) => (
    <div 
      className="cursor-pointer"
      onClick={() => handleNavigation(path)}
    >
      <GlassCard className="hover:scale-105 transition-transform duration-300 group h-full">
        <div className="text-center">
          <div className={`w-16 h-16 rounded-2xl ${color} flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform`}>
            <Icon size={24} />
          </div>
          <h3 className="font-bold text-primary mb-2 group-hover:text-blue-500 transition-colors">{title}</h3>
          <p className="text-secondary text-sm mb-3">{description}</p>
          <div className="flex items-center justify-center text-blue-500 text-sm font-semibold">
            <span>Acessar</span>
            <FaArrowRight size={12} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </GlassCard>
    </div>
  )

  return (
    <Layout activePage="dashboard">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-primary mb-2">Dashboard</h1>
        <p className="text-secondary">Gerencie seus docinhos de forma inteligente</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center text-white">
              <FaBox size={20} />
            </div>
            <div>
              <p className="text-secondary text-sm">Produtos</p>
              <p className="text-2xl font-bold text-primary">{stats.products}</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500 flex items-center justify-center text-white">
              <FaWeight size={20} />
            </div>
            <div>
              <p className="text-secondary text-sm">Massas</p>
              <p className="text-2xl font-bold text-primary">{stats.masses}</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-500 flex items-center justify-center text-white">
              <FaCookie size={20} />
            </div>
            <div>
              <p className="text-secondary text-sm">Docinhos</p>
              <p className="text-2xl font-bold text-primary">{stats.candies}</p>
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <QuickActionCard
          icon={FaBox}
          title="Produtos"
          description="Gerenciar matérias-primas"
          path="/products"
          color="bg-green-500"
        />

        <QuickActionCard
          icon={FaWeight}
          title="Massas"
          description="Gerenciar receitas"
          path="/masses"
          color="bg-blue-500"
        />

        <QuickActionCard
          icon={FaCookie}
          title="Docinhos"
          description="Gerenciar tipos"
          path="/candies"
          color="bg-purple-500"
        />

        <QuickActionCard
          icon={FaCalculator}
          title="Calcular Lote"
          description="Calcular produção"
          path="/batch"
          color="bg-orange-500"
        />
      </div>
    </Layout>
  )
}