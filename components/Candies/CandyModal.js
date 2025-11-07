// components/Candies/CandyModal.js
import Modal from '../UI/Modal'
import Input from '../UI/Input'
import GlassButton from '../UI/GlassButton'
import { useState, useEffect } from 'react'

export default function CandyModal({ isOpen, onClose, onSave, candy, masses, products }) {
  const [formData, setFormData] = useState({
    name: '',
    massName: '',
    candyGrams: '',
    extras: []
  })

  useEffect(() => {
    if (candy) {
      setFormData(candy)
    } else {
      setFormData({ 
        name: '', 
        massName: '', 
        candyGrams: '',
        extras: [] 
      })
    }
  }, [candy, isOpen])

  const addExtra = () => {
    setFormData({
      ...formData,
      extras: [...formData.extras, { productId: '', grams: '' }]
    })
  }

  const removeExtra = (index) => {
    const newExtras = formData.extras.filter((_, i) => i !== index)
    setFormData({ ...formData, extras: newExtras })
  }

  const updateExtra = (index, field, value) => {
    const newExtras = [...formData.extras]
    newExtras[index][field] = value
    setFormData({ ...formData, extras: newExtras })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const candyData = {
      ...formData,
      candyGrams: parseFloat(formData.candyGrams),
      extras: formData.extras
        .filter(extra => extra.productId && extra.grams)
        .map(extra => ({
          ...extra,
          grams: parseFloat(extra.grams)
        }))
    }
    
    onSave(candyData)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={candy ? 'Editar Docinho' : 'Novo Docinho'}
      size="md"
    >
      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        <Input
          label="Nome do Docinho"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Ex: Brigadeiro Gourmet"
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              Massa Base
            </label>
            <select
              value={formData.massName}
              onChange={(e) => setFormData({ ...formData, massName: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl 
                       text-white focus:outline-none focus:ring-2 focus:ring-primary-400 
                       focus:border-transparent transition-all duration-300"
              required
            >
              <option value="">Selecione a massa</option>
              {masses.map(mass => (
                <option key={mass.name} value={mass.name}>
                  {mass.name} ({mass.totalGrams}g)
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Gramas por Docinho"
            type="number"
            step="0.01"
            value={formData.candyGrams}
            onChange={(e) => setFormData({ ...formData, candyGrams: e.target.value })}
            placeholder="Ex: 12.00"
            required
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="block text-sm font-medium text-white/80">
              Extras (opcional)
            </label>
            <GlassButton
              type="button"
              variant="secondary"
              onClick={addExtra}
              className="px-3 py-1 text-sm"
            >
              <i className="fas fa-plus"></i>
              Adicionar Extra
            </GlassButton>
          </div>

          <div className="space-y-3 max-h-40 overflow-y-auto pr-2">
            {formData.extras.map((extra, index) => (
              <div key={index} className="flex gap-3 items-start p-3 rounded-2xl bg-white/5">
                <div className="flex-1">
                  <select
                    value={extra.productId}
                    onChange={(e) => updateExtra(index, 'productId', e.target.value)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-xl 
                             text-white focus:outline-none focus:ring-2 focus:ring-primary-400 
                             focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Selecione o produto</option>
                    {products.map(product => (
                      <option key={product._id} value={product._id}>
                        {product.name} ({product.unit})
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="w-32">
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Gramas"
                    value={extra.grams}
                    onChange={(e) => updateExtra(index, 'grams', e.target.value)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-xl 
                             text-white placeholder-white/50 focus:outline-none focus:ring-2 
                             focus:ring-primary-400 focus:border-transparent transition-all duration-300"
                  />
                </div>
                
                <button
                  type="button"
                  onClick={() => removeExtra(index)}
                  className="w-8 h-8 flex items-center justify-center rounded-xl 
                           bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-400 
                           transition-colors duration-200"
                >
                  <i className="fas fa-times text-sm"></i>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3 justify-end pt-4 border-t border-white/10">
          <GlassButton type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </GlassButton>
          <GlassButton type="submit">
            <i className="fas fa-save"></i>
            {candy ? 'Atualizar' : 'Salvar'}
          </GlassButton>
        </div>
      </form>
    </Modal>
  )
}