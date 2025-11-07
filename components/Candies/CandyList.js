// components/Candies/CandyList.js
import GlassButton from '../UI/GlassButton'

export default function CandyList({ candies, masses, products, onEdit, onDelete }) {
  const getMassName = (massName) => {
    return massName || 'Massa não definida'
  }

  const getProductName = (productId) => {
    const product = products.find(p => p._id === productId)
    return product ? product.name : 'Produto não encontrado'
  }

  if (candies.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 rounded-2xl bg-white/10 flex items-center justify-center text-white/30 mx-auto mb-4">
          <i className="fas fa-cookie text-3xl"></i>
        </div>
        <h3 className="text-white text-lg font-semibold mb-2">Nenhum docinho cadastrado</h3>
        <p className="text-white/60">Comece criando seus primeiros tipos de docinhos</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {candies.map((candy) => (
        <div key={candy._id} className="p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors duration-300">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center text-white">
                <i className="fas fa-cookie"></i>
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg">{candy.name}</h3>
                <p className="text-white/60">
                  Massa: {getMassName(candy.massName)} • {candy.candyGrams}g cada
                </p>
                <p className="text-primary-300 font-semibold mt-1">
                  Custo: R$ {candy.costPerUnit?.toFixed(4)} /un
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <GlassButton
                variant="secondary"
                onClick={() => onEdit(candy)}
                className="px-4 py-2"
              >
                <i className="fas fa-edit"></i>
              </GlassButton>
              <GlassButton
                variant="danger"
                onClick={() => onDelete(candy._id)}
                className="px-4 py-2"
              >
                <i className="fas fa-trash"></i>
              </GlassButton>
            </div>
          </div>

          {candy.extras && candy.extras.length > 0 && (
            <div className="mt-4">
              <h4 className="text-white/80 text-sm font-medium mb-2">Extras:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {candy.extras.map((extra, index) => (
                  <div key={index} className="flex justify-between items-center p-2 rounded-xl bg-white/5">
                    <span className="text-white text-sm">
                      {getProductName(extra.productId)}
                    </span>
                    <span className="text-primary-300 text-sm font-semibold">
                      {extra.grams}g
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}