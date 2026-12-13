import { describe, expect, it } from 'vitest'
import { leadSchema, reportSchema } from '../lib/submissions'
import { typicalRoiInputs } from '../lib/calculations'
const lead = { name: 'Shaquan', practice: 'Optometry', town: 'Johannesburg', phone: '0821234567', email: 'test@example.com', branches: 1, patientsPerMonth: 300 }
describe('SightFlow requests', () => {
  it('requires all five source demo contact fields', () => { for (const key of ['name', 'practice', 'town', 'phone', 'email']) expect(leadSchema.safeParse({ ...lead, [key]: '' }).success).toBe(false) })
  it('accepts the complete demo request', () => expect(leadSchema.safeParse(lead).success).toBe(true))
  it('requires an email and calculator inputs for reports', () => { expect(reportSchema.safeParse({ email: 'test@example.com' }).success).toBe(false); expect(reportSchema.safeParse({ email: 'test@example.com', inputs: typicalRoiInputs }).success).toBe(true) })
})
