// pages/api/masses.js
import clientPromise from '../../lib/mongodb'
import { ObjectId } from 'mongodb'

export default async function handler(req, res) {
  const client = await clientPromise
  const db = client.db('docinhos')
  
  try {
    switch (req.method) {
      case 'GET':
        const masses = await db.collection('masses').find({}).toArray()
        res.json(masses)
        break
        
      case 'POST':
        const mass = {
          ...req.body,
          createdAt: new Date(),
          updatedAt: new Date()
        }
        const result = await db.collection('masses').insertOne(mass)
        res.json({ success: true, insertedId: result.insertedId })
        break
        
      default:
        res.status(405).json({ error: 'Method not allowed' })
    }
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}