import '@testing-library/jest-dom/vitest' // matchers : toBeInTheDocument…
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => cleanup()) // démonte les composants entre les tests