'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';
import {
	LayoutDashboard,
	GraduationCap,
	Users,
	BookOpen,
	FileText,
	Mail,
	LogOut,
	Menu,
	X,
	ShieldCheck,
	CheckCircle2,
	AlertCircle,
	CalendarCheck,
	Megaphone,
	Newspaper,
	Image as ImageIcon,
	Phone,
	ClipboardCheck,
	Zap
} from 'lucide-react';
import { useAuth } from '@/core/contexts/AuthContext';

export function AppHeader() {
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const currentTab = searchParams.get('tab') || 'students';
	const { user, logout } = useAuth();
	const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

	// Close mobile menu when navigating or switching tabs
	React.useEffect(() => {
		setMobileMenuOpen(false);
	}, [pathname, searchParams]);

	// Lock body scroll when mobile menu is open
	React.useEffect(() => {
		if (mobileMenuOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
		return () => {
			document.body.style.overflow = '';
		};
	}, [mobileMenuOpen]);

	if (!user) return null;

	const isAdminOrTutor =
		user.role === 'Admin' ||
		user.role === 'Instructor' ||
		user.role === 'Staff' ||
		pathname.startsWith('/admin');

	const studentNavLinks = [
		{
			href: '/student/dashboard',
			label: 'Dashboard',
			icon: LayoutDashboard,
			isActive: pathname === '/student/dashboard'
		},
		{
			href: '/exam?mode=quick',
			label: 'Quick Test',
			icon: Zap,
			isActive: pathname === '/exam' && searchParams.get('mode') === 'quick'
		},
		{
			href: '/exam',
			label: 'Mock Exam',
			icon: GraduationCap,
			isActive: (pathname === '/exam' && searchParams.get('mode') !== 'quick') || pathname.startsWith('/exam/')
		}
	];

	const staffNavLinks = [
		{
			href: '/admin/submissions?tab=students',
			label: 'Students',
			icon: Users,
			isActive: pathname === '/admin/submissions' && currentTab === 'students'
		},
		{
			href: '/admin/submissions?tab=results',
			label: 'Results',
			icon: ClipboardCheck,
			isActive: (pathname === '/admin/submissions' && currentTab === 'results') || pathname.startsWith('/admin/results')
		},
		...(user?.role === 'Admin' ? [{
			href: '/admin/submissions?tab=staff',
			label: 'Staff',
			icon: ShieldCheck,
			isActive: pathname.startsWith('/admin') && currentTab === 'staff'
		}] : []),
		{
			href: '/admin/submissions?tab=attendance',
			label: 'Attendance',
			icon: CalendarCheck,
			isActive: pathname.startsWith('/admin') && currentTab === 'attendance'
		},
		{
			href: '/admin/submissions?tab=questions',
			label: 'Questions',
			icon: BookOpen,
			isActive: pathname.startsWith('/admin') && currentTab === 'questions'
		},
		{
			href: '/admin/submissions?tab=registration',
			label: 'Registrations',
			icon: FileText,
			isActive: pathname.startsWith('/admin') && currentTab === 'registration'
		},
		{
			href: '/admin/submissions?tab=contact',
			label: 'Inquiries',
			icon: Mail,
			isActive: pathname.startsWith('/admin') && currentTab === 'contact'
		},
		{
			href: '/admin/submissions?tab=noticeboard',
			label: 'Noticeboard',
			icon: Megaphone,
			isActive: pathname.startsWith('/admin') && currentTab === 'noticeboard'
		},
		{
			href: '/admin/submissions?tab=blog',
			label: 'Blog',
			icon: Newspaper,
			isActive: pathname.startsWith('/admin') && currentTab === 'blog'
		},
		{
			href: '/admin/submissions?tab=media',
			label: 'Media',
			icon: ImageIcon,
			isActive: pathname.startsWith('/admin') && currentTab === 'media'
		}
	];

	const currentLinks = isAdminOrTutor ? staffNavLinks : studentNavLinks;

	return (
		<>
			<header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md text-slate-100 shadow-lg">
			<div className="mx-auto flex h-14 max-w-[96rem] items-center justify-between px-3 sm:px-5 lg:px-6">
				{/* LMS Brand */}
				<div className="flex items-center gap-4 lg:gap-6">
					<Link
						href={isAdminOrTutor ? '/admin/submissions' : '/student/dashboard'}
						className="flex items-center gap-2.5 group focus:outline-none shrink-0"
					>
						<div className="relative shrink-0">
							<div className="relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-orange-500/30 group-hover:ring-orange-500/60 transition-all aspect-square bg-slate-900">
								<Image
									className="rounded-full object-cover"
									src="/trailblazer.jpeg"
									alt="Trailblazer LMS"
									fill
									sizes="32px"
								/>
							</div>
							<span className={`absolute bottom-0 right-0 h-2 w-2 rounded-full ring-2 ring-slate-950 ${
								user.isActive ? 'bg-emerald-500' : 'bg-red-500'
							}`} />
						</div>

						<div>
							<div className="flex items-center gap-1.5 leading-none">
								<span className="font-extrabold tracking-tight text-white text-sm">Trailblazer</span>
								<span className="font-black text-orange-500 text-[10px] tracking-wider bg-orange-950/60 px-1.5 py-0.5 rounded border border-orange-800/60">
									LMS
								</span>
							</div>
							<p className="text-[9px] font-semibold text-slate-400 tracking-wider uppercase mt-0.5">
								{isAdminOrTutor ? 'Staff Portal' : 'Student Portal'}
							</p>
						</div>
					</Link>

					{/* Desktop App Navigation Links */}
					<nav className="hidden xl:flex items-center gap-1 overflow-x-auto py-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
						{currentLinks.map((item) => {
							const Icon = item.icon;
							return (
								<Link
									key={item.label}
									href={item.href}
									className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
										item.isActive
											? 'bg-slate-800 text-white font-semibold shadow-xs border border-slate-700/70'
											: 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
									}`}
								>
									<Icon className={`h-3.5 w-3.5 shrink-0 ${item.isActive ? 'text-orange-400' : 'text-slate-500'}`} />
									<span>{item.label}</span>
								</Link>
							);
						})}
					</nav>
				</div>

				{/* Desktop User Profile Info & Sign Out Button */}
				<div className="hidden xl:flex items-center gap-2 shrink-0">
					{/* Profile Chip */}
					<div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800/80">
						{user.profilePictureUrl ? (
							<img
								src={user.profilePictureUrl}
								alt={user.fullName || user.email}
								className="h-6 w-6 rounded-full object-cover shrink-0 border border-slate-700"
							/>
						) : (
							<div
								className={`h-6 w-6 rounded-full flex items-center justify-center font-bold text-[11px] text-white shrink-0 ${
									isAdminOrTutor ? 'bg-cyan-600' : 'bg-orange-600'
								}`}
							>
								{(user.fullName || user.email)?.charAt(0).toUpperCase() || 'U'}
							</div>
						)}

						<div className="flex items-center gap-1.5 text-left">
							<span className="font-semibold text-xs text-white max-w-[100px] truncate">
								{user.fullName || user.email}
							</span>
							<span
								className={`text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded border leading-none ${
									isAdminOrTutor
										? 'bg-cyan-950 text-cyan-300 border-cyan-800'
										: 'bg-orange-950 text-orange-300 border-orange-800'
								}`}
							>
								{user.role}
							</span>
						</div>
					</div>

					{/* Sign Out CTA */}
					<button
						onClick={logout}
						className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-red-400 hover:bg-red-950/20 border border-transparent hover:border-red-900/40 transition-all cursor-pointer"
						title="Sign Out of Session"
					>
						<LogOut className="h-3.5 w-3.5" />
						<span className="hidden lg:inline">Sign Out</span>
					</button>
				</div>

				{/* Mobile / Tablet Actions: Compact Profile Avatar + Hamburger Button */}
				<div className="flex items-center gap-2 xl:hidden">
					{user.profilePictureUrl ? (
						<img
							src={user.profilePictureUrl}
							alt={user.fullName || user.email}
							className="h-7 w-7 rounded-full object-cover shrink-0 border border-slate-700"
							title={user.fullName || user.email}
						/>
					) : (
						<div
							className={`h-7 w-7 rounded-full flex items-center justify-center font-bold text-xs text-white shrink-0 ${
								isAdminOrTutor ? 'bg-cyan-600' : 'bg-orange-600'
							}`}
							title={user.fullName || user.email}
						>
							{(user.fullName || user.email)?.charAt(0).toUpperCase() || 'U'}
						</div>
					)}

					<button
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
						className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900 transition-colors relative cursor-pointer"
						aria-label="Toggle App Menu"
					>
						<div className="relative h-6 w-6">
							<Menu
								className={`h-6 w-6 transition-all duration-300 absolute inset-0 ${
									mobileMenuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
								}`}
							/>
							<X
								className={`h-6 w-6 transition-all duration-300 absolute inset-0 ${
									mobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
								}`}
							/>
						</div>
					</button>
				</div>
			</div>
		</header>

		{/* Mobile Backdrop Blur & Darkening Overlay */}
		<div
			className={`fixed inset-x-0 top-14 bottom-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ease-in-out xl:hidden ${
				mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
			}`}
			onClick={() => setMobileMenuOpen(false)}
			aria-hidden="true"
		/>

		{/* Mobile App Drawer Panel with Smooth Slide/Fade Transition */}
		<div
			className={`fixed inset-x-0 top-14 z-50 xl:hidden border-b border-slate-800 bg-slate-950/98 p-4 space-y-4 shadow-2xl transition-all duration-300 ease-out origin-top max-h-[calc(100vh-3.5rem)] overflow-y-auto ${
				mobileMenuOpen
					? 'opacity-100 translate-y-0 pointer-events-auto'
					: 'opacity-0 -translate-y-3 pointer-events-none'
			}`}
		>
			{/* User Card */}
			<div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800">
				{user.profilePictureUrl ? (
					<img
						src={user.profilePictureUrl}
						alt={user.fullName || user.email}
						className="h-10 w-10 rounded-full object-cover shrink-0 border border-slate-700"
					/>
				) : (
					<div
						className={`h-10 w-10 rounded-full flex items-center justify-center font-extrabold text-sm text-white shrink-0 ${
							isAdminOrTutor ? 'bg-cyan-600' : 'bg-orange-600'
						}`}
					>
						{(user.fullName || user.email)?.charAt(0).toUpperCase() || 'U'}
					</div>
				)}
				<div className="overflow-hidden">
					<div className="text-sm font-bold text-white truncate">{user.fullName || user.email}</div>
					{user.isPhoneAccount || user.email.endsWith('@student.trailblazer-academy.com') ? (
						<div className="text-xs text-orange-400 font-mono truncate flex items-center gap-1">
							<Phone className="w-3 h-3 shrink-0" />
							<span>{user.phoneNumber || user.email.replace('@student.trailblazer-academy.com', '')}</span>
						</div>
					) : (
						<div className="text-xs text-slate-400 font-mono truncate">{user.email}</div>
					)}
					<div className="flex items-center gap-2 mt-1">
						<span
							className={`text-[9px] uppercase font-extrabold px-1.5 py-0.2 rounded border ${
								isAdminOrTutor
									? 'bg-cyan-950 text-cyan-300 border-cyan-800'
									: 'bg-orange-950 text-orange-300 border-orange-800'
							}`}
						>
							{user.role}
						</span>
						<span
							className={`text-[10px] font-semibold ${
								user.isActive ? 'text-emerald-400' : 'text-red-400'
							}`}
						>
							{user.isActive ? 'Account Active' : 'Account Suspended'}
						</span>
					</div>
				</div>
			</div>

			{/* Navigation Links */}
			<nav className="flex flex-col gap-1.5 pt-1">
				{currentLinks.map((item) => {
					const Icon = item.icon;
					return (
						<Link
							key={item.label}
							href={item.href}
							onClick={() => setMobileMenuOpen(false)}
							className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
								item.isActive
									? 'bg-slate-800 text-white border border-slate-700'
									: 'text-slate-300 hover:bg-slate-900 hover:text-white'
							}`}
						>
							<Icon className={`h-4 w-4 ${item.isActive ? 'text-orange-400' : 'text-slate-400'}`} />
							<span>{item.label}</span>
						</Link>
					);
				})}
			</nav>

			{/* Mobile Sign Out Button */}
			<div className="pt-2 border-t border-slate-800/80">
				<button
					onClick={() => {
						logout();
						setMobileMenuOpen(false);
					}}
					className="w-full flex items-center justify-center gap-2 text-sm font-bold text-red-400 hover:text-red-300 py-3 rounded-lg bg-red-950/30 border border-red-900/60 transition-colors cursor-pointer"
				>
					<LogOut className="h-4 w-4" />
					<span>Sign Out</span>
				</button>
			</div>
		</div>
	</>
	);
}
