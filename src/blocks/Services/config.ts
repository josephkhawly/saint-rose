import { Block } from 'payload'

export const Services: Block = {
  slug: 'services',
  interfaceName: 'ServicesBlock',
  imageURL: '/images/thumbnails/services.webp',
  fields: [
    {
      name: 'disclaimer',
      type: 'text',
      defaultValue:
        'Prices shown are starting rates and vary based on the level of the stylist.',
    },
    {
      name: 'linkedMenus',
      label: 'Linked Menus (PDF)',
      type: 'array',
      labels: {
        singular: 'Linked Menu',
        plural: 'Linked Menus',
      },
      admin: {
        description:
          'Optional downloadable service menus (e.g. Esthetics PDF) rendered in the same two-column layout.',
      },
      fields: [
        {
          name: 'category',
          label: 'Section Heading',
          type: 'text',
          required: true,
          admin: {
            description: 'Shown in the left column (e.g. Esthetics).',
          },
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          required: true,
          admin: {
            description: 'Shown in the right column (e.g. Inject & Glow Service Menu).',
          },
        },
        {
          name: 'description',
          type: 'textarea',
          admin: {
            description: 'Optional summary or booking details.',
          },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'file',
              label: 'Menu File (PDF)',
              type: 'upload',
              relationTo: 'media',
              required: true,
              admin: {
                width: '50%',
              },
            },
            {
              name: 'linkLabel',
              label: 'Link Label',
              type: 'text',
              defaultValue: 'View Menu',
              admin: {
                width: '50%',
              },
            },
          ],
        },
      ],
    },
  ],
}