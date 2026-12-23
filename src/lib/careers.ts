export const licenseOptions = ['Yes', 'No'] as const
export const positionOptions = ['Salon Coordinator', 'Stylist', 'Apprentice'] as const
export const questionMaxLength = 800

export const questions = [
  { label: 'What do you know about Saint Rose?', name: 'question1' },
  { label: 'What are you looking for in a salon?', name: 'question2' },
  { label: 'Give us an example of exceptional customer service.', name: 'question3' },
  { label: 'How do you want to improve yourself in the next year?', name: 'question4' },
  { label: 'Who has impacted you the most in your career and how?', name: 'question5' },
  { label: 'Is there anything else you would like us to know?', name: 'question6' },
] as const

export type QuestionName = (typeof questions)[number]['name']
