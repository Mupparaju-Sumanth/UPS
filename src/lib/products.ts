export interface Product {
  id: string
  name: string
  description: string
  icon: string
  applications?: string[]
}

export const products: Product[] = [
  {
    id: 'lpdc',
    name: 'Low Pressure Die Casting Mould Bases',
    description: 'Engineered for low pressure die casting applications with high durability and precision alignment.',
    icon: 'layers',
    applications: ['Automotive components', 'Aerospace parts', 'Industrial castings'],
  },
  {
    id: 'gdc',
    name: 'Gravity Die Casting Mould Bases',
    description: 'Robust mould bases designed for gravity die casting processes.',
    icon: 'box',
    applications: ['Aluminium castings', 'Alloy components'],
  },
  {
    id: 'injection',
    name: 'Injection Mould Bases',
    description: 'Precision injection mould bases for plastic and polymer manufacturing.',
    icon: 'injection',
    applications: ['Consumer goods', 'Packaging', 'Technical parts'],
  },
  {
    id: 'caps-closures',
    name: 'High Precision Caps & Closures Mould Bases',
    description: 'Ultra-precise mould bases for caps and closures with tight tolerances.',
    icon: 'target',
    applications: ['Beverage caps', 'Pharmaceutical closures', 'Cosmetic packaging'],
  },
]
