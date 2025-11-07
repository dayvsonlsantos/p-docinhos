// components/Masses/MassList.js
import GlassButton from '../UI/GlassButton'

export default function MassList({ masses, products, onEdit, onDelete }) {
  const getProductName = (productId) => {
    const product = products.find(p => p._id === productId)
    return product ? product.name : 'Produto não encontrado'
  }

  if (masses.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 rounded-2xl bg-white/10 flex items-center justify-center text-white/30 mx-auto mb-4">
          <i className="fas fa-weight-scale text-3xl"></i>
        </div>
        <h3 className="text-white text-lg font-semibold mb-2">Nenhuma massa cadastrada</h3>
        <p className="text-white/60">Comece criando suas primeiras receitas de massa</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {masses.map((mass) => (
        <div key={mass._id} className="p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors duration-300">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white">
                <i className="fas fa-weight-scale"></i>
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg">{mass.name}</h3>
                <p className="text-white/60">Rendimento: {mass.totalGrams}g</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <GlassButton
                variant="secondary"
                onClick={() => onEdit(mass)}
                className="px-4 py-2"
              >
                <i className="fas fa-edit"></i>
              </GlassButton>
              <GlassButton
                variant="danger"
                onClick={() => onDelete(mass._id)}
                className="px-4 py-2"
              >
                <i className="fas fa-trash"></i>
              </GlassButton>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mass.ingredients?.map((ingredient, index) => (
              <div key={index} className="flex justify-between items-center p-3 rounded-xl bg-white/5">
                <span className="text-white font-medium">
                  {getProductName(ingredient.productId)}
                </span>
                <span className="text-primary-300 font-semibold">
                  {ingredient.grams}g
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}