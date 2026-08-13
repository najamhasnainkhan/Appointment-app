import type { NextApiRequest, NextApiResponse } from 'next'
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const id = Number(req.query.id)
  if (req.method === 'PATCH') {
    const { status, memo } = req.body
    const appt = await prisma.appointment.update({ where: { id }, data: { status, memo } })
    // notify user
    await prisma.notification.create({ data: { recipientId: appt.userId, type: 'APPOINTMENT_UPDATE', payload: { appointmentId: appt.id, status } } })
    return res.json(appt)
  }
  if (req.method === 'GET') {
    const appt = await prisma.appointment.findUnique({ where: { id }, include: { messages: true } })
    if (!appt) return res.status(404).end()
    return res.json(appt)
  }
  res.status(405).end()
}
