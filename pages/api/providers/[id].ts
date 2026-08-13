import type { NextApiRequest, NextApiResponse } from 'next'
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const id = Number(req.query.id)
  if (req.method === 'GET') {
    const provider = await prisma.provider.findUnique({ where: { id }, include: { availabilities: true } })
    if (!provider) return res.status(404).end()
    return res.json(provider)
  }
  res.status(405).end()
}
