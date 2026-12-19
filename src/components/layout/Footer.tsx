import { Link } from 'react-router'
import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { Logo } from '@/components/layout/Logo'
import { FacebookIcon, InstagramIcon, XIcon, YoutubeIcon } from '@/components/layout/SocialIcons'
import { APP_TAGLINE, CATEGORIES, SUPPORT } from '@/lib/constants'

const socials = [
  { label: 'Facebook', href: 'https://facebook.com', Icon: FacebookIcon },
  { label: 'X', href: 'https://x.com', Icon: XIcon },
  { label: 'Instagram', href: 'https://instagram.com', Icon: InstagramIcon },
  { label: 'YouTube', href: 'https://youtube.com', Icon: YoutubeIcon },
]

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop all products', to: '/shop' },
  { label: 'Special offers', to: '/shop?onSale=true' },
  { label: 'Create an account', to: '/register' },
  { label: 'Help & support', to: '/forgot-password' },
]

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-secondary/60">
      <div className="container-gb grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4">
          <Logo />
          <p className="text-sm leading-relaxed text-muted-foreground">{APP_TAGLINE}</p>
          <div className="flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-full border bg-background text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 text-base">Quick links</h3>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-muted-foreground transition-colors hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="mb-4 text-base">Categories</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm lg:grid-cols-1">
            {CATEGORIES.slice(0, 6).map((category) => (
              <li key={category.slug}>
                <Link
                  to={`/shop?category=${category.slug}`}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-base">Contact us</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              {SUPPORT.address}
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
              <a href={`tel:${SUPPORT.phone.replace(/[^+\d]/g, '')}`} className="hover:text-primary">
                {SUPPORT.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
              <a href={`mailto:${SUPPORT.email}`} className="hover:text-primary">
                {SUPPORT.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
              {SUPPORT.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t">
        <div className="container-gb flex flex-col items-center justify-between gap-3 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© {year} GreenBasket. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-primary" />
            Secure payments by Stripe · Cash on Delivery available
          </p>
        </div>
      </div>
    </footer>
  )
}
