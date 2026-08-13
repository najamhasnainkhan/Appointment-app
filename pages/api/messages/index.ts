import type { NextApiRequest, NextApiResponse } from 'next'
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { appointmentId, senderId, body } = req.body
    if (!senderId || !body) return res.status(400).json({ error: 'missing' })
    const msg = await prisma.message.create({ data: { appointmentId, senderId, body } })
    // notify the other party
    const appt = appointmentId ? await prisma.appointment.findUnique({ where: { id: appointmentId } }) : null
    if (appt) {
      const recipientId = appt.userId === senderId ? (await prisma.provider.findUnique({ where: { id: appt.providerId } }))!.userId : appt.userId
      await prisma.notification.create({ data: { recipientId, type: 'MESSAGE', payload: { appointmentId: appt.id, messageId: msg.id } } })
    }
    return res.json(msg)
  }
  if (req.method === 'GET') {
    const appointmentId = Number(req.query.appointmentId)
    if (!appointmentId) return res.status(400).json({ error: 'missing' })
    const msgs = await prisma.message.findMany({ where: { appointmentId }, orderBy: { createdAt: 'asc' } })
    return res.json(msgs)
  }
  res.status(405).end()
}
