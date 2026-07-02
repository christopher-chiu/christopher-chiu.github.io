export interface DataViz {
  title: string
  award: string
  year: string
  description: string
  /** Embed URL used by the Tableau embedding API. */
  url: string
  /** Public page on Tableau Public (profile link). */
  profileUrl: string
  collaborators?: string[]
}

export const dataVizzes: DataViz[] = [
  {
    title: 'A Water Story',
    award: '1st Place — Data VizArt Challenge 2020',
    year: '2020',
    description:
      'A data story about water — where it comes from, how we use it, and why it matters.',
    url: 'https://public.tableau.com/views/awaterstory/Dashboard1',
    profileUrl:
      'https://public.tableau.com/app/profile/ryansoares/viz/awaterstory/Dashboard1',
    collaborators: ['Ryan Soares', 'Paul Jiang'],
  },
  {
    title: 'Satisfaction, Fulfillment, Home',
    award: '2nd Place — Data VizArt Challenge 2019',
    year: '2019',
    description:
      'An exploration of what makes a place feel like home — satisfaction and fulfillment across communities, told through data.',
    url: 'https://public.tableau.com/views/SatisfactionFulfillmentHome_15526948301630/Dashboard1',
    profileUrl:
      'https://public.tableau.com/app/profile/ryansoares/viz/SatisfactionFulfillmentHome_15526948301630/Dashboard1',
    collaborators: ['Ryan Soares', 'Jack Lu'],
  },
]
