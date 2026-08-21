import React from 'react'

export interface ProductProps {
  price: number
  quantity?: number
  title: string
}

const Product: React.FC