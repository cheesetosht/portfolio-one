export const LINKS = [
	{
		label: 'github',
		href: 'https://github.com/cheesetosht'
	},
	{
		label: 'instagram',
		href: 'https://instagram.com/vrajcodes	'
	},
	{
		label: 'twitter/x',
		href: 'https://x.com/vraj_sh'
	},
	{
		label: 'linkedin',
		href: 'https://www.linkedin.com/in/vraj-sh'
	},
	{
		label: 'resume',
		href: '/resume'
	}
] as const;

export const EXPERIENCE = [
	{
		year: 2026,
		company: 'morphic.io',
		link: 'https://morphic.io',
		title: 'Product Engineer'
	},
	{
		year: 2025,
		company: 'induced.ai',
		link: 'https://techcrunch.com/2023/10/03/induced-ai/',
		title: 'Product Engineer',
		points: [
			'Small team of engineers shipping AI for enterprises',
			'Built AI products across wildly different domains (financial research, healthcare, security)',
			'Worked across design, backend, DevOps, AI & product on multiple products'
		],
		description:
			'building ai-powered products across wildly different domains - research tools that turn weeks into minutes, healthcare platforms serving multi-state operations, and security infrastructure processing production ai traffic. the role requires complete ownership over product thinking, design, code & deployment'
	},
	{
		year: 2024,
		company: 'loop health',
		link: 'https://www.loophealth.com',
		title: 'Software Engineer',
		points: [
			'After bluelearn shut down, i still wanted to get my hands dirty but with some real stakes this time',
			'Built tools that saved thousands hours for support agents',
			'Architected claim processing services integrated with 10+ insurance third parties',
			'Learned what it means to ship quality code when bugs actually cost money'
		]
	},
	{
		year: 2021,
		company: 'bluelearn',
		link: 'https://web.archive.org/web/20250117144119/https://www.bluelearn.in/',
		title: 'Founding Engineer',
		points: [
			'One of the first engineers, deployed to prod from day one',
			'Built entire platforms from scratch: infrastructure, APIs, frontends',
			'Architected systems handling 500k+ traffic surges',
			'Grew and led a team of 4 engineers',
			'Shipped, scrapped, and rebuilt several products',
			'A perfect place for a generalist who likes getting their hands dirty'
		]
	}
	// {
	// 	year: 2020,
	// 	company: 'hack club svit',
	// 	title: 'Co-lead',
	// 	link: 'https://apacdirectory.hackclub.com/club/svit',
	// 	points: [
	// 		'Drove a Hack Club chapter for our college from scratch',
	// 		'Organized a national level in-person hackathon impacting 1000+ builders',
	// 		'Led the development, design, branding & mentorship initiatives for multiple talks, workshops & hackathons',
	// 		'I was also a Microsoft Learn Student Ambassador for a year'
	// 	]
	// }
];

export const TOOLS = [
	{ name: 'TypeScript', icon: 'logos:typescript-icon' },
	{ name: 'React', icon: 'logos:react' },
	{ name: 'Next.js', icon: 'logos:nextjs-icon' },
	{ name: 'Svelte', icon: 'logos:svelte-icon' },
	{ name: 'Tailwind', icon: 'logos:tailwindcss-icon' },
	{ name: 'Node.js', icon: 'logos:nodejs-icon' },
	{ name: 'PostgreSQL', icon: 'logos:postgresql' },
	{ name: 'Redis', icon: 'logos:redis' },
	{ name: 'Go', icon: 'logos:go' },
	{ name: 'Docker', icon: 'logos:docker-icon' },
	// { name: 'WAGMI', icon: 'logos:wagmi-icon' },
	// { name: 'Solidity', icon: 'logos:solidity-icon' },
	{ name: 'Vim', icon: 'logos:vim-icon' },
	{ name: 'Arch', icon: 'logos:arch-linux-icon' }
];

type ProjectLink = { name: string; href?: string };

export type SideQuest =
	| {
			kind: 'verse';
			projects: ProjectLink[];
			description: string;
	  }
	| {
			kind: 'series';
			label: string;
			items: ProjectLink[];
	  };

export const SIDE_QUESTS: SideQuest[] = [
	{
		kind: 'verse',
		projects: [{ name: 'dooreye', href: 'https://github.com/cheesetosht/dooreye-app' }],
		description: 'a privacy-focused neighborhood security app'
	},
	{
		kind: 'verse',
		projects: [
			{ name: 'hack club svit', href: 'https://apacdirectory.hackclub.com/club/svit' },
			{ name: 'hack svit', href: 'https://hack-svit.pages.dev' }
		],
		description: 'community for builders in gujarat, and the national hackathon i organised for it'
	},
	{
		kind: 'verse',
		projects: [
			{ name: 'hackathon checkin app', href: 'https://github.com/cheesetosht/hackathon-backend' }
		],
		description: 'react native × go powering qr-based checkins'
	},
	{
		kind: 'series',
		label: 'freelance',
		items: [
			{ name: 'wavelength', href: 'https://heywavelength.com' },
			{ name: 'hypersift.ai', href: 'https://hypersift.ai' },
			{ name: 'enclave.money', href: 'https://www.enclave.money' },
			{ name: 'present storie', href: 'https://presentstorie.vercel.app' }
		]
	},
	{
		kind: 'verse',
		projects: [{ name: 'hackathons', href: 'https://devpost.com/cheesetosht' }],
		description: 'used to participate in a lot of hackathons in college days'
	}
];

export const PHOTOS = [
	{
		src: '/sales.webp',
		alt: 'hack svit marketing booth',
		caption: 'marketing 101',
		orientation: 'horizontal',
		class: 'aspect-4/3'
	},
	{
		src: '/wifi-guy.webp',
		alt: 'me fixing the office wifi',
		caption: 'infrastructure engineer\n(wifi guy)',
		orientation: 'vertical',
		class: 'aspect-3/4'
	},
	{
		src: '/inspiring.webp',
		alt: 'speaking at a bluelearn hackathon',
		caption: 'shaping the future xD',
		orientation: 'horizontal',
		class: 'aspect-4/3 sm:aspect-3/4'
	},
	{
		src: '/team.webp',
		alt: 'the team at bluelearn',
		caption: 'building with friends',
		orientation: 'horizontal',
		class: 'aspect-4/3'
	},
	{
		src: '/actor-1.webp',
		alt: 'me a bluelearn launch video',
		caption: 'professional actor',
		orientation: 'horizontal',
		class: 'aspect-4/3'
	},

	{
		src: '/actor-2.webp',
		alt: 'me in a bluelearn reel',
		caption: 'marketing prop',
		orientation: 'vertical',
		class: 'aspect-3/4'
	}
] as const;
