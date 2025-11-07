// components/Products/ProductList.js
import GlassButton from '../UI/GlassButton'
import { FaEdit, FaTrash, FaBox } from 'react-icons/fa'

export default function ProductList({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-500 mx-auto mb-4">
          <FaBox size={32} />
        </div>
        <h3 className="text-primary text-lg font-semibold mb-2">Nenhum produto cadastrado</h3>
        <p className="text-secondary">Comece adicionando suas primeiras matérias-primas</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {products.map((product) => (
        <div key={product._id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center text-white">
              <FaBox size={18} />
            </div>
            <div>
              <h3 className="font-semibold text-primary">{product.name}</h3>
              <p className="text-secondary text-sm">
                {product.unit} • R$ {product.cost?.toFixed(2)}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <GlassButton
              variant="secondary"
              onClick={() => onEdit(product)}
              className="px-3 py-2"
            >
              <FaEdit size={14} />
            </GlassButton>
            <GlassButton
              variant="danger"
              onClick={() => onDelete(product._id)}
              className="px-3 py-2"
            >
              <FaTrash size={14} />
            </GlassButton>
          </div>
        </div>
      ))}
    </div>
  )
}