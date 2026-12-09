import { Button } from "./ui/button"
import Discord from "./icon/discord";
import Github from "./icon/github";


const navLinks = [
	{ href: "https://hypercubing.xyz/", label: "Wiki" },
	{ href: "https://hypercubing.xyz/faq", label: "FAQ" },
	{ href: "/privacy-policy", label: "Privacy policy" },
];

const socialLinks = [
	{
		href: "https://github.com/hypercubers",
		label: "GitHub",
		icon: <Github />,
	},
	{
		href: "https://hypercubing.xyz/discord/",
		label: "Discord",
		icon: <Discord/>,
	},
];

function Footer() {
    return (
		<footer className="md:mt-10 mt-4">
			<div className="flex flex-col gap-6 py-6 items-center">
				<nav className="bg-accent p-1 pl-3 pr-3 rounded-4xl">
					<ul className="flex flex-wrap gap-2 font-medium text-sm md:gap-6">
                        <Button asChild size="icon" variant="ghost">
								<a href={"/"}>
                                    <img className="h-6" src="https://hypercubing.xyz/assets/images/favicon.ico"/>
								</a>
							</Button>
						{navLinks.map((link) => (
							<li key={link.label} className="flex items-center">
                                <Button asChild variant="ghost" size="sm">
                                    <a className="hover:text-muted-foreground" target="_blank" rel="noopener" href={link.href}>
                                        {link.label}
                                    </a>
                                </Button>
							</li>
						))}
                        {socialLinks.map(({ href, label, icon }) => (
							<Button asChild key={label} size="icon" variant="ghost">
								<a aria-label={label} target="_blank" rel="noopener" href={href}>
									{icon}
								</a>
							</Button>
						))}
					</ul>
				</nav>
			</div>
		</footer>
	)
}

export default Footer