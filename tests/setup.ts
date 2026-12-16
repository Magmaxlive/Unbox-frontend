import { vi } from 'vitest'

// server-only throws when imported outside a server bundle; stub it everywhere.
vi.mock('server-only', () => ({}))
