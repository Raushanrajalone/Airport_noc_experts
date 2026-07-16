import {
  Shield,
  Map,
  FileText,
  Search,
  ClipboardCheck,
  Headphones,
} from 'lucide-react'

const services = [
  {
    id: 1,
    icon: Shield,
    title: 'Airport NOC',
    description:
      'Complete Airport No Objection Certificate clearance from AAI for buildings within 56 km radius as per DGCA norms.',
  },
  {
    id: 2,
    icon: Map,
    title: 'DGPS Survey',
    description:
      'High-precision Differential Global Positioning System surveys for accurate elevation and coordinate mapping.',
  },
  {
    id: 3,
    icon: Search,
    title: 'Topographic Survey',
    description:
      'Detailed topographic mapping with contour intervals for terrain analysis and building height calculations.',
  },
  {
    id: 4,
    icon: ClipboardCheck,
    title: 'OLS Study',
    description:
      'Obstacle Limitation Surface study to ensure compliance with airport zoning and height restrictions.',
  },
  {
    id: 5,
    icon: FileText,
    title: 'Documentation',
    description:
      'Complete preparation and submission of all required documents for AAI clearance approvals.',
  },
  {
    id: 6,
    icon: Headphones,
    title: 'Post NOC Support',
    description:
      'Ongoing support after NOC issuance including renewals, amendments, and compliance queries.',
  },
]

export default services
