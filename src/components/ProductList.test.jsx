
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, test, expect } from 'vitest'
import ProductList from './ProductList'

describe('ProductList Component', () => {

  test('displays product names and prices', () => {
    render(<ProductList />)

    expect(screen.getByText('Laptop')).toBeInTheDocument()
    expect(screen.getByText('Mobile')).toBeInTheDocument()
    expect(screen.getByText('Headphones')).toBeInTheDocument()

    expect(screen.getByText('Price: PKR 85000')).toBeInTheDocument()
    expect(screen.getByText('Price: PKR 45000')).toBeInTheDocument()
  })

  test('filters products using search input', async () => {
    const user = userEvent.setup()

    render(<ProductList />)

    const searchInput = screen.getByPlaceholderText('Search Products')

    await user.type(searchInput, 'Laptop')

    expect(screen.getByText('Laptop')).toBeInTheDocument()
    expect(screen.queryByText('Mobile')).not.toBeInTheDocument()
    expect(screen.queryByText('Headphones')).not.toBeInTheDocument()
  })

})
