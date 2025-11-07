// pages/api/products.js
import clientPromise from '../../lib/mongodb'
import { ObjectId } from 'mongodb'

export default async function handler(req, res) {
  const client = await clientPromise
  const db = client.db('docinhos')
  
  try {
    switch (req.method) {
      case 'GET':
        const products = await db.collection('products').find({}).toArray()
        res.json(products)
        break
        
      case 'POST':
        const product = {
          ...req.body,
          createdAt: new Date(),
          updatedAt: new Date()
        }
        const result = await db.collection('products').insertOne(product)
        res.json({ success: true, insertedId: result.insertedId })
        break
        
      case 'PUT':
        const { id, ...updateData } = req.body
        await db.collection('products').updateOne(
          { _id: new ObjectId(id) },
          { $set: { ...updateData, updatedAt: new Date() } }
        )
        res.json({ success: true })
        break
        
      case 'DELETE':
        await db.collection('products').deleteOne({ _id: new ObjectId(req.body.id) })
        res.json({ success: true })
        break
        
      default:
        res.status(405).json({ error: 'Method not allowed' })
    }
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}