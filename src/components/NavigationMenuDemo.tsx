'use client';

import * as React from 'react';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPopup,
  NavigationMenuPositioner,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu-1';
import { CircleCheckIcon, CircleHelpIcon, CircleIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const components: { title: string; href: string; description: string }[] = [
  {
    title: 'Alert Dialog',
    href: '/docs/primitives/alert-dialog',
    description: 'A modal dialog that interrupts the user with important content and expects a response.',
  },
  {
    title: 'Hover Card',
    href: '/docs/primitives/hover-card',
    description: 'For sighted users to preview content available behind a link.',
  },
  {
    title: 'Progress',
    href: '/docs/primitives/progress',
    description:
      'Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.',
  },
  {
    title: 'Scroll-area',
    href: '/docs/primitives/scroll-area',
    description: 'Visually or semantically separates content.',
  },
  {
    title: 'Tabs',
    href: '/docs/primitives/tabs',
    description: 'A set of layered sections of content—known as tab panels—that are displayed one at a time.',
  },
  {
    title: 'Tooltip',
    href: '/docs/primitives/tooltip',
    description:
      'A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.',
  },
];

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Home</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
              <li className="row-span-3">
                <NavigationMenuLink
                  render={
                    <Link
                      className="flex h-full w-full flex-col justify-end rounded-xl bg-gradient-to-b from-[#0082e6]/10 to-[#0082e6]/5 p-6 no-underline outline-none select-none hover:bg-[#0082e6]/10 transition-colors"
                      to="/"
                    />
                  }
                >
                  <div className="mt-4 mb-2 text-lg font-bold text-[#111611]">Kyealta</div>
                  <p className="text-neutral-500 text-sm leading-tight">
                    Premium medical and legal facilitation services powered by AI.
                  </p>
                </NavigationMenuLink>
              </li>
              <ListItem href="/about" title="About Us">
                Learn about our team, specialists, and clinical operations.
              </ListItem>
              <ListItem href="#services" title="Our Services">
                Explore our custom automated connections and pipelines.
              </ListItem>
              <ListItem href="#stats" title="Proven Track Record">
                Discover why 5K+ clients and 200+ companies trust us.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        
        <NavigationMenuItem>
          <NavigationMenuTrigger>Services</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              {components.map((component) => (
                <ListItem key={component.title} title={component.title} href={component.href}>
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink render={<a href="/#news" className={navigationMenuTriggerStyle()} />}>
            News & Blog
          </NavigationMenuLink>
        </NavigationMenuItem>

      </NavigationMenuList>

      <NavigationMenuPositioner>
        <NavigationMenuPopup />
      </NavigationMenuPositioner>
    </NavigationMenu>
  );
}

function ListItem({ title, children, href, ...props }: React.ComponentPropsWithoutRef<'li'> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink render={href.startsWith('/') ? <Link to={href} /> : <a href={href} />}>
        <div className="text-[13px] leading-none font-bold text-[#111611]">{title}</div>
        <p className="text-neutral-500 line-clamp-2 text-[12px] leading-snug mt-1">{children}</p>
      </NavigationMenuLink>
    </li>
  );
}
