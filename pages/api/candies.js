// pages/api/candies.js
import clientPromise from '../../lib/mongodb'
import { ObjectId } from 'mongodb'

export default async function handler(req, res) {
  const client = await clientPromise
  const db = client.db('docinhos')
  
  try {
    switch (req.method) {
      case 'GET':
        const candies = await db.collection('candies').find({}).toArray()
        res.json(candies)
        break
        
      case 'POST':
        const candy = {
          ...req.body,
          createdAt: new Date(),
          updatedAt: new Date()
        }
        const result = await db.collection('candies').insertOne(candy)
        res.json({ success: true, insertedId: result.insertedId })
        break
        
      case 'DELETE':
        await db.collection('candies').deleteOne({ _id: new ObjectId(req.body.id) })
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