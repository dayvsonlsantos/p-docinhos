// components/Products/ProductModal.js
import Modal from '../UI/Modal'
import Input from '../UI/Input'
import GlassButton from '../UI/GlassButton'
import { useState, useEffect } from 'react'
import { FaSave, FaTimes } from 'react-icons/fa'

export default function ProductModal({ isOpen, onClose, onSave, product }) {
  const [formData, setFormData] = useState({
    name: '',
    unit: 'g',
    cost: ''
  })

  useEffect(() => {
    if (product) {
      setFormData(product)
    } else {
      setFormData({ name: '', unit: 'g', cost: '' })
    }
  }, [product, isOpen])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      ...formData,
      cost: parseFloat(formData.cost)
    })
  }

  if (!isOpen) return null

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={product ? 'Editar Produto' : 'Novo Produto'}
      size="sm"
    >
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <Input
          label="Nome do Produto"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Ex: Leite Condensado"
          required
        />

        <div>
          <label className="block text-sm font-medium text-primary mb-2">
            Unidade de Medida
          </label>
          <select
            value={formData.unit}
            onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
            className="glass-input w-full"
            required
          >
            <option value="g">Gramas (g)</option>
            <option value="kg">Quilogramas (kg)</option>
            <option value="ml">Mililitros (ml)</option>
            <option value="l">Litros (l)</option>
            <option value="un">Unidade</option>
          </select>
        </div>

        <Input
          label="Custo (R$)"
          type="number"
          step="0.01"
          value={formData.cost}
          onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
          placeholder="0.00"
          required
        />

        <div className="flex gap-3 justify-end pt-4">
          <GlassButton type="button" variant="secondary" onClick={onClose}>
            <FaTimes />
            Cancelar
          </GlassButton>
          <GlassButton type="submit">
            <FaSave />
            {product ? 'Atualizar' : 'Salvar'}
          </GlassButton>
        </div>
      </form>
    </Modal>
  )
}