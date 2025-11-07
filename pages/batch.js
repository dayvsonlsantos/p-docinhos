// pages/batch.js
import Layout from '../components/Layout/Layout'
import GlassCard from '../components/UI/GlassCard'
import GlassButton from '../components/UI/GlassButton'
import { useState, useEffect } from 'react'
import { FaCalculator, FaPlus, FaMinus, FaPrint } from 'react-icons/fa'

export default function BatchCalculator() {
  const [candies, setCandies] = useState([])
  const [selectedCandies, setSelectedCandies] = useState({})
  const [calculations, setCalculations] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCandies()
  }, [])

  const loadCandies = async () => {
    try {
      const res = await fetch('/api/candies')
      const data = await res.json()
      setCandies(data)
    } catch (error) {
      console.error('Erro ao carregar docinhos:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateQuantity = (candyId, quantity) => {
    setSelectedCandies(prev => ({
      ...prev,
      [candyId]: Math.max(0, quantity)
    }))
  }

  const calculateBatch = () => {
    const massGroups = {}
    let totalCost = 0

    // Agrupa por massa
    Object.entries(selectedCandies).forEach(([candyId, quantity]) => {
      if (quantity > 0) {
        const candy = candies.find(c => c._id === candyId)
        if (candy) {
          if (!massGroups[candy.massName]) {
            massGroups[candy.massName] = []
          }
          massGroups[candy.massName].push({
            candy,
            quantity,
            totalGrams: candy.candyGrams * quantity
          })
          totalCost += candy.costPerUnit * quantity
        }
      }
    })

    setCalculations({
      massGroups,
      totalCost: totalCost.toFixed(2)
    })
  }

  const printResults = () => {
    window.print()
  }

  return (
    <Layout activePage="batch">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-primary mb-2">Calculadora de Lote</h1>
        <p className="text-secondary">Calcule os ingredientes necessários para produção em lote</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Seleção de Docinhos */}
        <GlassCard>
          <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
            <FaCalculator />
            Selecionar Docinhos
          </h2>
          
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {candies.map(candy => (
              <div key={candy._id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 dark:bg-gray-800/50">
                <div className="flex-1">
                  <h3 className="font-semibold text-primary">{candy.name}</h3>
                  <p className="text-secondary text-sm">
                    Massa: {candy.massName} • {candy.candyGrams}g cada
                  </p>
                  <p className="text-blue-500 text-sm font-semibold">
                    R$ {candy.costPerUnit?.toFixed(4)}/un
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(candy._id, (selectedCandies[candy._id] || 0) - 1)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-red-500/20 text-red-500 hover:bg-red-500/30 transition-colors"
                  >
                    <FaMinus size={12} />
                  </button>
                  
                  <input
                    type="number"
                    value={selectedCandies[candy._id] || 0}
                    onChange={(e) => updateQuantity(candy._id, parseInt(e.target.value) || 0)}
                    className="w-16 text-center glass-input"
                    min="0"
                  />
                  
                  <button
                    onClick={() => updateQuantity(candy._id, (selectedCandies[candy._id] || 0) + 1)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-green-500/20 text-green-500 hover:bg-green-500/30 transition-colors"
                  >
                    <FaPlus size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <GlassButton
            onClick={calculateBatch}
            className="w-full mt-6"
            disabled={Object.values(selectedCandies).every(qty => qty === 0)}
          >
            <FaCalculator />
            Calcular Lote
          </GlassButton>
        </GlassCard>

        {/* Resultados */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-primary">Resultados</h2>
            {calculations && (
              <GlassButton onClick={printResults} variant="secondary">
                <FaPrint />
                Imprimir
              </GlassButton>
            )}
          </div>

          {calculations ? (
            <div className="space-y-6">
              {Object.entries(calculations.massGroups).map(([massName, candiesInMass]) => (
                <div key={massName} className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20">
                  <h3 className="font-bold text-primary text-lg mb-3">Massa: {massName}</h3>
                  
                  <div className="space-y-2 mb-4">
                    {candiesInMass.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-secondary">{item.candy.name}</span>
                        <span className="text-primary font-semibold">
                          {item.quantity} un • {item.totalGrams.toFixed(1)}g
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t border-white/10 pt-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-secondary">Total da massa:</span>
                      <span className="text-primary font-bold">
                        {candiesInMass.reduce((sum, item) => sum + item.totalGrams, 0).toFixed(1)}g
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-primary">Custo Total Estimado:</span>
                  <span className="text-2xl font-bold text-green-600">R$ {calculations.totalCost}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-500 mx-auto mb-4">
                <FaCalculator size={24} />
              </div>
              <p className="text-secondary">Selecione os docinhos e clique em calcular</p>
            </div>
          )}
        </GlassCard>
      </div>
    </Layout>
  )
}