export type MachineSpec = { label: string; value: string } | { type: 'description'; text: string }

export interface Machine {
  id: string
  name: string
  type: string
  image: string
  specs?: MachineSpec[]
  description?: string
}

export const machines: Machine[] = [
  {
    id: 'bmv60',
    name: 'BMV 60+',
    type: 'Vertical Machining Center',
    image: '/machines/bmv60.png',
    specs: [
      { label: 'X Travel', value: '1050 mm' },
      { label: 'Y Travel', value: '610 mm' },
      { label: 'Z Travel', value: '610 mm' },
      { label: 'Maximum Load', value: '1200 kg' },
    ],
  },
  {
    id: 'bmv50',
    name: 'BMV 50',
    type: 'Vertical Machining Center',
    image: '/machines/bmv50.png',
    specs: [
      { label: 'X Travel', value: '800 mm' },
      { label: 'Y Travel', value: '510 mm' },
      { label: 'Z Travel', value: '510 mm' },
      { label: 'Maximum Load', value: '600 kg' },
    ],
  },
  {
    id: 'yamange-vmc',
    name: 'Yamange VMC',
    type: 'Vertical Machining Center',
    image: '/machines/yamange-vmc.png',
    specs: [
      { label: 'X Travel', value: '800 mm' },
      { label: 'Y Travel', value: '500 mm' },
      { label: 'Z Travel', value: '500 mm' },
      { label: 'Maximum Load', value: '700 kg' },
    ],
  },
  {
    id: 'sip-hydroptic-6a',
    name: 'SIP Hydroptic 6A',
    type: 'Precision Jig Boring Machine',
    image: '/machines/sip-hydroptic-6a.png',
    description: 'High precision jig boring machine used for ultra-accurate hole positioning.',
  },
  {
    id: 'hauser-5',
    name: 'Hauser 5 Jig Boring',
    type: 'Jig Boring Machine',
    image: '/machines/hauser-5.png',
    specs: [
      { label: 'X Travel', value: '700 mm' },
      { label: 'Y Travel', value: '500 mm' },
      { label: 'Z Travel', value: '200 mm' },
      { label: 'Maximum Load', value: '300 kg' },
    ],
  },
  {
    id: 'batliboi-radial',
    name: 'Batliboi & Mas Radial Drilling',
    type: 'Radial Drilling Machine',
    image: '/machines/batliboi-radial-drilling.png',
    description: 'Used for heavy-duty drilling operations.',
  },
  {
    id: 'voghera-h-boring',
    name: 'Voghera H-Boring 100MM',
    type: 'Horizontal Boring Machine',
    image: '/machines/voghera-h-boring.png',
    description: 'Heavy precision boring operations.',
  },
  {
    id: 'hmt-pegard-af7',
    name: 'HMT Pegard AF7 70MM',
    type: 'Horizontal Boring Machine',
    image: '/machines/hmt-pegard-af7.png',
    description: 'Used for large component machining.',
  },
  {
    id: 'maho-mh600e',
    name: 'Maho MH 600E',
    type: 'Universal Milling Machine',
    image: '/machines/maho-mh600e.png',
    description: 'Multi-axis milling operations with high accuracy.',
  },
]
