import {
  Building2,
  Factory,
  Warehouse,
  Fuel,
  Zap,
  Wifi,
  Landmark,
} from 'lucide-react'
import realEstateImg from '../assets/images/RealE.jpeg'
import roadsImg from '../assets/images/Roads.jpeg'
import manufImg from '../assets/images/Manuf.jpeg'
import oilImg from '../assets/images/Oil.jpeg'
import powerImg from '../assets/images/Power.jpeg'
import telecomImg from '../assets/images/Telecom.jpeg'
import goverImg from '../assets/images/Gover.jpeg'

const industries = [
  {
    id: 1,
    icon: Building2,
    image: realEstateImg,
    title: 'Real Estate',
    description:
      'Residential and commercial projects requiring height clearance near airports.',
  },
  {
    id: 2,
    icon: Factory,
    image: roadsImg,
    title: 'Infrastructure',
    description:
      'Bridges, flyovers, and large infrastructure projects within airport zones.',
  },
  {
    id: 3,
    icon: Warehouse,
    image: manufImg,
    title: 'Industrial',
    description:
      'Industrial facilities and warehouses needing NOC compliance.',
  },
  {
    id: 4,
    icon: Fuel,
    image: oilImg,
    title: 'Oil & Gas',
    description:
      'Petroleum storage and distribution facilities near airport perimeters.',
  },
  {
    id: 5,
    icon: Zap,
    image: powerImg,
    title: 'Power',
    description:
      'Power transmission towers and renewable energy installations in airport vicinity.',
  },
  {
    id: 6,
    icon: Wifi,
    image: telecomImg,
    title: 'Telecom',
    description:
      'Telecommunication towers and antenna installations requiring AAI approval.',
  },
  {
    id: 7,
    icon: Landmark,
    image: goverImg,
    title: 'Government',
    description:
      'Government buildings and public infrastructure projects near airports.',
  },
]

export default industries
