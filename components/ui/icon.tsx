import {
  AlertTriangle, Award, BadgeCheck, Building2, Calculator, Check, ClipboardList, Clock, CloudLightning, Columns2,
  CreditCard, FileText, Hammer, HardHat, Heart, HelpCircle, Home, Images, Lock, Magnet, Mail, MapPin, Phone, Quote,
  ShieldCheck, Star, Trophy, Users, CircleDollarSign, Radar, type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/** One plain line icon per idea, in the site's gold. Names are kept from the older set. */
const ICONS = {
  house: Home, storm: CloudLightning, drone: Radar, shield: ShieldCheck, card: CreditCard, building: Building2,
  images: Images, compare: Columns2, star: Star, team: Users, help: HelpCircle, mail: Mail, phone: Phone, pin: MapPin,
  clock: Clock, medal: Award, seal: BadgeCheck, hardhat: HardHat, doc: FileText, clipboard: ClipboardList,
  hammer: Hammer, magnet: Magnet, check: Check, heart: Heart, alert: AlertTriangle, coin: CircleDollarSign,
  calculator: Calculator, lock: Lock, quote: Quote, trophy: Trophy,
} satisfies Record<string, LucideIcon>

export type IconName = keyof typeof ICONS

export function SiteIcon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  const Icon = ICONS[name]
  const px = size > 30 ? Math.round(size * 0.62) : size
  return <Icon width={px} height={px} strokeWidth={size > 30 ? 1.6 : 2} aria-hidden="true" className={cn('flex-shrink-0 text-gold-400', className)} />
}
