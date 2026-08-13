import type { NextApiRequest, NextApiResponse } from 'next'
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { userId, providerId, service, start, end, memo } = req.body
    if (!userId || !providerId || !start || !end) return res.status(400).json({ error: 'missing' })
    const appt = await prisma.appointment.create({ data: { userId, providerId, service, start: new Date(start), end: new Date(end), memo } })
    // create notification for provider
    await prisma.notification.create({ data: { recipientId: (await prisma.provider.findUnique({ where: { id: providerId } }))!.userId, type: 'APPOINTMENT_REQUEST', payload: { appointmentId: appt.id } } })
    return res.json(appt)
  }
  if (req.method === 'GET') {
    const userId = Number(req.query.userId)
    const providerId = Number(req.query.providerId)
    const where: any = {}
    if (userId) where.userId = userId
    if (providerId) where.providerId = providerId
    const appts = await prisma.appointment.findMany({ where, include: { messages: true } })
    return res.json(appts)
  }
  res.status(405).end()
}
