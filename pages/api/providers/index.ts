import type { NextApiRequest, NextApiResponse } from 'next'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const q = String(req.query.q || '')
    const occupation = String(req.query.occupation || '')
    const where: any = {}
    if (q) where.OR = [{ name: { contains: q, mode: 'insensitive' } }, { specialties: { contains: q, mode: 'insensitive' } }]
    if (occupation) where.occupation = occupation
    const providers = await prisma.provider.findMany({ where, include: { availabilities: true } })
    return res.json(providers)
  }
  if (req.method === 'POST') {
    const { userId, name, occupation, specialties, bio, location, priceCents } = req.body
    if (!userId || !name || !occupation) return res.status(400).json({ error: 'missing' })
    const provider = await prisma.provider.create({ data: { userId, name, occupation, specialties, bio, location, priceCents } })
    return res.json(provider)
  }
  res.status(405).end()
}
