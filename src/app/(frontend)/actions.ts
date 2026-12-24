'use server'

import config from '@payload-config'
import { checkBotId } from 'botid/server'
import { getPayload } from 'payload'
import * as z from 'zod'

import {
  licenseOptions,
  positionOptions,
  questionMaxLength,
  questions,
  type QuestionName,
} from '@/lib/careers'

type SubmittedValues = ReturnType<typeof getSubmittedValues>

function getSubmittedValues(formData: FormData) {
  const get = (key: string) => {
    const value = formData.get(key)
    return typeof value === 'string' ? value : ''
  }

  const questionValues = Object.fromEntries(
    questions.map(({ name }) => [name, get(name)]),
  ) as Record<QuestionName, string>

  return {
    address: get('address'),
    email: get('email'),
    firstName: get('firstName'),
    instagramHandle: get('instagramHandle'),
    lastName: get('lastName'),
    license: get('license'),
    phone: get('phone'),
    position: get('position'),
    startDate: get('startDate'),
    ...questionValues,
  }
}

function formatStartDate(date: string) {
  const [year, month, day] = date.split('-')
  if (!year || !month || !day) return date
  return `${month}/${day}/${year}`
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function recoverableError(
  values: SubmittedValues,
  extras: Pick<CareerApplicationState, 'errorMessage' | 'fieldErrors'> = {},
): CareerApplicationState {
  return { formKey: crypto.randomUUID(), values, ...extras }
}

type CareerApplicationState = {
  errorMessage?: string
  fieldErrors?: Record<string, string>
  formKey?: string
  successMessage?: string
  values?: SubmittedValues
}

export async function submitCareerApplication(
  _prevState: CareerApplicationState | undefined,
  formData: FormData,
): Promise<CareerApplicationState> {
  const values = getSubmittedValues(formData)

  const verification = await checkBotId()
  if (verification.isBot) {
    return recoverableError(values, {
      errorMessage: 'Unable to submit application. Please try again.',
    })
  }

  const schema = z.object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z.email('Invalid email address'),
    phone: z.string().min(1, 'Phone is required'),
    address: z.string().min(1, 'Address is required'),
    startDate: z.string().min(1, 'Start date is required'),
    instagramHandle: z.string().optional(),
    license: z.enum(licenseOptions, {
      error: 'Please select an option',
    }),
    position: z.enum(positionOptions, {
      error: 'Please select an option',
    }),
    ...Object.fromEntries(
      questions.map(({ name }) => [
        name,
        z.string().max(questionMaxLength, 'Response must be 800 characters or less').optional(),
      ]),
    ),
    resumeFile: z
      .file()
      .max(1024 * 1024 * 4, 'File must be less than 4MB')
      .mime(
        [
          'application/pdf',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ],
        {
          error: 'File must be a PDF or Word document',
        },
      ),
  })

  const result = await schema.safeParseAsync({
    ...values,
    resumeFile: formData.get('resumeFile'),
  })
  if (!result.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of result.error.issues) {
      const field = issue.path[0]
      if (typeof field === 'string' && !fieldErrors[field]) {
        fieldErrors[field] = issue.message
      }
    }
    return recoverableError(values, { fieldErrors })
  }

  const {
    firstName,
    lastName,
    email,
    phone,
    address,
    startDate,
    instagramHandle,
    license,
    position,
    resumeFile,
  } = result.data

  const questionRows = questions
    .map(
      ({ label, name }) =>
        `<strong>${label}:</strong> ${escapeHtml(values[name])}`,
    )
    .join('\n      <br />\n      ')

  try {
    const payload = await getPayload({ config })
    const resumeContent = Buffer.from(await resumeFile.arrayBuffer()).toString('base64')

    await payload.sendEmail({
      to: 'info@hairbysaintrose.com',
      subject: 'Submission from careers page',
      html: `
      <strong>What position are you applying for?:</strong> ${escapeHtml(position)}
      <br />
      <strong>First Name:</strong> ${escapeHtml(firstName)}
      <br />
      <strong>Last Name:</strong> ${escapeHtml(lastName)}
      <br />
      <strong>Email:</strong> ${escapeHtml(email)}
      <br />
      <strong>Phone:</strong> ${escapeHtml(phone)}
      <br />
      <strong>Address:</strong> ${escapeHtml(address)}
      <br />
      <strong>When can you start?:</strong> ${escapeHtml(formatStartDate(startDate))}
      <br />
      <strong>Business Instagram handle:</strong> ${escapeHtml(instagramHandle ?? '')}
      <br />
      <strong>Do you have a valid Texas Cosmetology License?:</strong> ${escapeHtml(license)}
      <br />
      ${questionRows}
      <br />
      `,
      attachments: [
        {
          filename: resumeFile.name,
          content: resumeContent,
        },
      ],
    })
  } catch (error) {
    console.error('Error sending career application email:', error)
    return recoverableError(values, {
      errorMessage: 'Unable to submit application. Please try again.',
    })
  }

  return { successMessage: 'Application submitted successfully.' }
}
