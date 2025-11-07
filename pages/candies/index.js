// pages/candies/index.js
import Layout from '../../components/Layout/Layout'
import GlassCard from '../../components/UI/GlassCard'
import GlassButton from '../../components/UI/GlassButton'
import CandyModal from '../../components/Candies/CandyModal'
import CandyList from '../../components/Candies/CandyList'
import { useState, useEffect } from 'react'

export default function Candies() {
  const [candies, setCandies] = useState([])
  const [masses, setMasses] = useState([])
  const [products, setProducts] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCandy, setEditingCandy] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [candiesRes, massesRes, productsRes] = await Promise.all([
        fetch('/api/candies'),
        fetch('/api/masses'),
        fetch('/api/products')
      ])
      
      if (!candiesRes.ok || !massesRes.ok || !productsRes.ok) {
        throw new Error('Erro ao carregar dados')
      }
      
      setCandies(await candiesRes.json())
      setMasses(await massesRes.json())
      setProducts(await productsRes.json())
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
      alert('Erro ao carregar dados: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (candyData) => {
    try {
      const response = await fetch('/api/candies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(candyData)
      })

      if (!response.ok) {
        throw new Error('Erro ao salvar docinho')
      }

      await loadData()
      setIsModalOpen(false)
      setEditingCandy(null)
      alert('Docinho criado com sucesso! O custo foi calculado automaticamente.')
    } catch (error) {
      console.error('Erro ao salvar docinho:', error)
      alert('Erro ao salvar docinho: ' + error.message)
    }
  }

  const handleEdit = (candy) => {
    setEditingCandy(candy)
    setIsModalOpen(true)
  }

  const handleDelete = async (candyId) => {
    if (confirm('Tem certeza que deseja excluir este docinho?')) {
      try {
        const response = await fetch('/api/candies', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: candyId })
        })

        if (!response.ok) {
          throw new Error('Erro ao excluir docinho')
        }

        await loadData()
        alert('Docinho excluído com sucesso!')
      } catch (error) {
        console.error('Erro ao excluir docinho:', error)
        alert('Erro ao excluir docinho: ' + error.message)
      }
    }
  }

  const canCreateCandy = masses.length > 0 && products.length > 0

  return (
    <Layout activePage="candies">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Docinhos</h1>
          <p className="text-white/60">Cadastre os tipos de docinhos e visualize seus custos</p>
        </div>
        <GlassButton 
          onClick={() => setIsModalOpen(true)}
          disabled={!canCreateCandy}
        >
          <i className="fas fa-plus"></i>
          Novo Docinho
        </GlassButton>
      </div>

      {!canCreateCandy && (
        <div className="glass rounded-3xl p-6 text-center mb-6 border border-orange-500/30">
          <div className="w-16 h-16 rounded-2xl bg-orange-500/20 flex items-center justify-center text-orange-300 mx-auto mb-4">
            <i className="fas fa-exclamation-triangle text-xl"></i>
          </div>
          <h3 className="text-white font-semibold mb-2">Cadastre massas e produtos primeiro</h3>
          <p className="text-white/60 mb-4">Você precisa cadastrar massas e produtos antes de criar docinhos</p>
          <div className="flex gap-3 justify-center">
            <GlassButton onClick={() => window.location.href = '/masses'}>
              <i className="fas fa-weight-scale"></i>
              Cadastrar Massas
            </GlassButton>
            <GlassButton onClick={() => window.location.href = '/products'}>
              <i className="fas fa-box"></i>
              Cadastrar Produtos
            </GlassButton>
          </div>
        </div>
      )}

      {/* Content */}
      <GlassCard>
        {loading ? (
          <div className="text-center py-12">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white mx-auto mb-4">
              <i className="fas fa-spinner fa-spin text-xl"></i>
            </div>
            <p className="text-white/60">Carregando docinhos...</p>
          </div>
        ) : (
          <CandyList
            candies={candies}
            masses={masses}
            products={products}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </GlassCard>

      {/* Modal */}
      <CandyModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingCandy(null)
        }}
        onSave={handleSave}
        candy={editingCandy}
        masses={masses}
        products={products}
      />
    </Layout>
  )
}