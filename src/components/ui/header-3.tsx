'use client';
import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { MenuBar, MenuItem } from '@/components/ui/glow-menu';
import { Home, Phone, ShieldAlert, LucideIcon } from 'lucide-react';
import {
	CodeIcon,
	GlobeIcon,
	LayersIcon,
	UserPlusIcon,
	Users,
	Star,
	FileText,
	Shield,
	RotateCcw,
	Handshake,
	Leaf,
	HelpCircle,
	BarChart,
	PlugIcon,
} from 'lucide-react';

type LinkItem = {
	title: string;
	href: string;
	icon: LucideIcon;
	description?: string;
};

export function Header() {
	const [open, setOpen] = React.useState(false);
	const scrolled = useScroll(10);
	const location = useLocation();
	const [activeItem, setActiveItem] = React.useState<string>("Home");

	const isDarkHeroPage = location.pathname === '/' || (location.pathname.startsWith('/blog/') && location.pathname !== '/blog');
	const isWhiteText = isDarkHeroPage && !scrolled;

	const glowMenuItems: MenuItem[] = [
		{
			icon: Home,
			label: "Home",
			href: "/",
			gradient: "radial-gradient(circle, rgba(14,165,233,0.15) 0%, rgba(14,165,233,0.06) 50%, rgba(14,165,233,0) 100%)",
			iconColor: "text-[#0EA5E9]",
		},
		{
			icon: Users,
			label: "About Us",
			href: "/about",
			gradient: "radial-gradient(circle, rgba(168,85,247,0.15) 0%, rgba(168,85,247,0.06) 50%, rgba(168,85,247,0) 100%)",
			iconColor: "text-purple-500",
		},
		{
			icon: FileText,
			label: "Blog",
			href: "/blog",
			gradient: "radial-gradient(circle, rgba(16,185,129,0.15) 0%, rgba(16,185,129,0.06) 50%, rgba(16,185,129,0) 100%)",
			iconColor: "text-emerald-500",
		},
		{
			icon: Phone,
			label: "Contact",
			href: "/contact",
			gradient: "radial-gradient(circle, rgba(249,115,22,0.15) 0%, rgba(234,88,12,0.06) 50%, rgba(194,65,12,0) 100%)",
			iconColor: "text-orange-500",
		},
		{
			icon: ShieldAlert,
			label: "Admin",
			href: "/admin",
			gradient: "radial-gradient(circle, rgba(239,68,68,0.15) 0%, rgba(220,38,38,0.06) 50%, rgba(185,28,28,0) 100%)",
			iconColor: "text-red-500",
		},
	];

	React.useEffect(() => {
		if (open) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
		return () => {
			document.body.style.overflow = '';
		};
	}, [open]);

	return (
		<>
		<header
			className="absolute top-0 z-[110] w-full text-white pt-2"
		>
			<nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 relative">
				<div className="flex items-center gap-8">
					<a href="#" className="flex items-center gap-2 group cursor-pointer transition-transform duration-200">
						<div className="flex flex-col">
							<span className={cn("text-[12px] italic leading-none font-serif", isWhiteText ? "text-white/90" : "text-[#0EA5E9]/90")}>The</span>
							<div className={cn("flex items-center leading-none text-2xl font-black tracking-tighter uppercase font-sans", isWhiteText ? "text-white" : "text-[#0EA5E9]")}>
								M
								<span className={cn("inline-flex items-center justify-center relative mx-[2px] w-5 h-5 rounded-full border backdrop-blur-md", isWhiteText ? "bg-white/20 border-white/30 text-white" : "bg-[#0EA5E9]/10 border-[#0EA5E9]/30 text-[#0EA5E9]")}>
									<svg viewBox="0 0 100 100" className="w-3 h-3">
										<ellipse cx="44" cy="22" rx="8" ry="7" fill="currentColor" />
										<ellipse cx="56" cy="22" rx="8" ry="7" fill="currentColor" />
										<rect x="44" y="22" width="12" height="56" rx="4" fill="currentColor" />
										<ellipse cx="44" cy="78" rx="8" ry="7" fill="currentColor" />
										<ellipse cx="56" cy="78" rx="8" ry="7" fill="currentColor" />
										<ellipse cx="22" cy="44" rx="7" ry="8" fill="currentColor" />
										<ellipse cx="22" cy="56" rx="7" ry="8" fill="currentColor" />
										<rect x="22" y="44" width="56" height="12" rx="4" fill="currentColor" />
										<ellipse cx="78" cy="44" rx="7" ry="8" fill="currentColor" />
										<ellipse cx="78" cy="56" rx="7" ry="8" fill="currentColor" />
									</svg>
								</span>
								BILITY
							</div>
						</div>
					</a>
				</div>
				<div className="absolute left-1/2 -translate-x-1/2 hidden md:block z-[120]">
					<MenuBar 
						items={glowMenuItems}
						activeItem={activeItem}
						isWhiteText={isWhiteText}
						onItemClick={(label, href) => {
							setActiveItem(label);
							window.location.href = href;
						}}
					/>
				</div>
			</nav>
			<MobileMenu open={open} className="flex flex-col justify-between gap-2 overflow-y-auto bg-[#0082e6] text-white">
				<NavigationMenu className="max-w-full">
					<div className="flex w-full flex-col gap-y-2">
						<span className="text-sm font-bold text-white/50 px-2 pt-2">Clinic</span>
						{companyLinks.map((link) => (
							<ListItem key={link.title} {...link} />
						))}
						{companyLinks2.map((link) => (
							<ListItem key={link.title} {...link} />
						))}
					</div>
				</NavigationMenu>
				<div className="flex flex-col gap-3 mt-8">
					<Button variant="outline" className="w-full border-white/20 text-white bg-transparent hover:bg-white/10">
						Contact Us
					</Button>
					<Button className="w-full bg-white text-[#0082e6] hover:bg-white/90">Book Appointment</Button>
				</div>
			</MobileMenu>
		</header>

		{/* Mobile Menu Toggle (Fixed) */}
		<div className="fixed top-5 right-6 z-[120] md:hidden">
			<Button
				size="icon"
				variant="outline"
				onClick={() => setOpen(!open)}
				className={cn(
					"backdrop-blur-sm transition-colors duration-300",
					!isWhiteText 
						? "border-gray-200 text-[#0EA5E9] bg-white/80 hover:bg-gray-100 shadow-sm" 
						: "border-white/20 bg-black/10 text-white hover:bg-white/10"
				)}
				aria-expanded={open}
				aria-controls="mobile-menu"
				aria-label="Toggle menu"
			>
				<MenuToggleIcon open={open} className="size-5" duration={300} />
			</Button>
		</div>
		</>
	);
}

type MobileMenuProps = React.ComponentProps<'div'> & {
	open: boolean;
};

function MobileMenu({ open, children, className, ...props }: MobileMenuProps) {
	if (!open || typeof window === 'undefined') return null;

	return createPortal(
		<div
			id="mobile-menu"
			className={cn(
				'bg-[#0082e6]/95 backdrop-blur-xl',
				'fixed top-20 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden border-t border-white/10 md:hidden',
			)}
		>
			<div
				data-slot={open ? 'open' : 'closed'}
				className={cn(
					'data-[slot=open]:animate-in data-[slot=open]:zoom-in-97 ease-out',
					'size-full p-4',
					className,
				)}
				{...props}
			>
				{children}
			</div>
		</div>,
		document.body,
	);
}

function ListItem({
	title,
	description,
	icon: Icon,
	className,
	href,
	...props
}: React.ComponentProps<typeof NavigationMenuLink> & LinkItem) {
	return (
		<NavigationMenuLink className={cn('w-full flex flex-row gap-x-3 hover:bg-gray-100 text-gray-700 hover:text-gray-900 transition-colors rounded-lg p-2', className)} {...props} asChild>
			<a href={href}>
				<div className="bg-gray-50 flex aspect-square size-10 items-center justify-center rounded-md border border-gray-100 shadow-sm mt-0.5">
					<Icon className="text-[#0082e6] size-4" />
				</div>
				<div className="flex flex-col items-start justify-center">
					<span className="font-medium text-gray-900">{title}</span>
					<span className="text-gray-500 text-xs mt-0.5">{description}</span>
				</div>
			</a>
		</NavigationMenuLink>
	);
}

const productLinks: LinkItem[] = [
	{
		title: 'Robotic Surgery',
		href: '#',
		description: 'Precision joint replacements',
		icon: GlobeIcon,
	},
	{
		title: 'Physiotherapy',
		href: '#',
		description: 'Post-op recovery & rehab',
		icon: LayersIcon,
	},
	{
		title: 'Sports Injuries',
		href: '#',
		description: 'Athletic recovery programs',
		icon: UserPlusIcon,
	},
	{
		title: 'Diagnostics',
		href: '#',
		description: 'Advanced scanning & X-ray',
		icon: BarChart,
	},
];

const companyLinks: LinkItem[] = [
	{
		title: 'About Us',
		href: '/about',
		description: 'Learn more about Dr. Yadav',
		icon: Users,
	},
	{
		title: 'Patient Stories',
		href: '#',
		description: 'See how we’ve helped others',
		icon: Star,
	},
];

const companyLinks2: LinkItem[] = [
	{
		title: 'Our Facilities',
		href: '#',
		icon: FileText,
	},
	{
		title: 'Insurance',
		href: '#',
		icon: Shield,
	},
	{
		title: 'Blog',
		href: '#',
		icon: Leaf,
	},
	{
		title: 'Help Center',
		href: '#',
		icon: HelpCircle,
	},
];

function useScroll(threshold: number) {
	const [scrolled, setScrolled] = React.useState(false);

	const onScroll = React.useCallback(() => {
		setScrolled(window.scrollY > threshold);
	}, [threshold]);

	React.useEffect(() => {
		window.addEventListener('scroll', onScroll);
		return () => window.removeEventListener('scroll', onScroll);
	}, [onScroll]);

	React.useEffect(() => {
		onScroll();
	}, [onScroll]);

	return scrolled;
}
