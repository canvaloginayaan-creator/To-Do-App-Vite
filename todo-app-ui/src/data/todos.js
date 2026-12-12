// Static dummy data for the design preview. No state, no fetching.
export const todos = [
  {
    id: 1,
    title: 'Finish the Todo UI layout',
    description: 'Header, form, search, filters and cards should line up on mobile, tablet and desktop.',
    priority: 'High',
    completed: false,
    due: 'Due today',
  },
  {
    id: 2,
    title: 'Write README setup steps',
    description: 'Cover install, dev server, build and the folder structure.',
    priority: 'Medium',
    completed: false,
    due: 'Due tomorrow',
  },
  {
    id: 3,
    title: 'Take desktop and mobile screenshots',
    description: 'Capture both views and save them in the screenshots folder.',
    priority: 'Medium',
    completed: false,
    due: 'Due Friday',
  },
  {
    id: 4,
    title: 'Set up the Vite project',
    description: 'Create the React app, remove the starter files and add the folder structure.',
    priority: 'Low',
    completed: true,
    due: 'Done yesterday',
  },
  {
    id: 5,
    title: 'Push the project to GitHub',
    description: 'Create the repository, commit the code and share the link for submission.',
    priority: 'High',
    completed: false,
    due: 'Due Friday',
  },
  {
    id: 6,
    title: 'Pick the colour palette',
    description: 'Choose brand, neutral and three priority colours with enough contrast.',
    priority: 'Low',
    completed: true,
    due: 'Done Monday',
  },
  {
    id: 7,
    title: 'Check hover and focus states',
    description: 'Buttons and cards need visible hover and keyboard focus styles.',
    priority: 'Medium',
    completed: false,
    due: 'Due Saturday',
  },
]

export const filters = ['All', 'Active', 'Completed']
