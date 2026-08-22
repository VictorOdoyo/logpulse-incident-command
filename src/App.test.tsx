import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'

import App from './App'

afterEach(() => {
  window.localStorage.clear()
  cleanup()
})

describe('App', () => {
  it('filters the incident queue from a saved view', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /auth latency/i }))

    const incidentTable = screen.getByRole('table')

    expect(within(incidentTable).getByText('Identity token refresh latency spike')).toBeInTheDocument()
    expect(within(incidentTable).queryByText('Checkout authorization failures above threshold')).not.toBeInTheDocument()
  })

  it('opens and closes the new incident modal', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /new incident/i }))

    expect(screen.getByRole('dialog', { name: /new incident/i })).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/short incident title/i)).toHaveFocus()

    await user.keyboard('{Escape}')

    expect(screen.queryByRole('dialog', { name: /new incident/i })).not.toBeInTheDocument()
  })
})
