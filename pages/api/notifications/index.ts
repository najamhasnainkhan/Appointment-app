import type { NextApiRequest, NextApiResponse } from 'next'
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const userId = Number(req.query.userId)
    if (!userId) return res.status(400).json({ error: 'missing' })
    const notifs = await prisma.notification.findMany({ where: { recipientId: userId }, orderBy: { createdAt: 'desc' } })
    return res.json(notifs)
  }
  if (req.method === 'PATCH') {
    const { id, read } = req.body
    if (!id) return res.status(400).json({ error: 'missing' })
    const data: any = {}
    if (read) data.readAt = new Date()
    const n = await prisma.notification.update({ where: { id }, data })
    return res.json(n)
  }
  res.status(405).end()
}
