import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/api/leads')({ server: { handlers: { POST: async ({ request }) => { const { handleSubmission } = await import('../../lib/submissions.server'); return handleSubmission(request, 'lead') } } } })
