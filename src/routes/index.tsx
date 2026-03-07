import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
	component: SobreMiPage,
});

function SobreMiPage() {
	return (
		<div className="min-h-screen text-white relative">
			{/* Background */}
			<div
				className="fixed inset-0 bg-cover bg-center bg-no-repeat"
				style={{
					backgroundImage: "url(/aura-hype-web-background.png)",
					zIndex: -2,
				}}
			/>
			<div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black z-0" />

			{/* Main Content */}
			<div className="relative z-10">
				{/* Header with Navigation */}
				<header className="flex items-center justify-end px-6 py-6">
					<nav className="flex gap-4">
						<Link
							to="/"
							className="px-6 py-2 bg-white text-black rounded-lg font-semibold uppercase tracking-wide"
						>
							Sobre Mi
						</Link>
						<Link
							to="/tienda"
							className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg font-semibold uppercase tracking-wide transition-colors"
						>
							Tienda
						</Link>
					</nav>
				</header>

				{/* Logo */}
				<main className="flex flex-col items-center justify-center min-h-[80vh] px-6">
					<img
						src="/aura-hype-official-logo.png"
						alt="Aura Hype"
						className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-contain drop-shadow-2xl mb-12"
					/>

					{/* About Content */}
					<div className="max-w-3xl mx-auto text-center space-y-8">
						<h1 className="text-4xl md:text-6xl font-bold uppercase tracking-wider">
							Sobre Mi
						</h1>
						<div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl space-y-6">
							<p className="text-lg md:text-xl leading-relaxed">
								Mi nombre es Xavier, tengo 15 años y soy un joven emprendedor de Puerto Rico con una meta clara: ofrecerles productos de la mejor calidad al mejor precio.
							</p>
							<p className="text-base md:text-lg leading-relaxed text-gray-200">
								Creé Aura Hype porque creo que todo el mundo merece tener acceso a productos buenos, confiables y a precios justos. Mi compromiso es trabajar duro para traerles lo mejor y darles un servicio en el que puedan confiar.
							</p>
							<p className="text-base md:text-lg leading-relaxed text-gray-200">
								Gracias por apoyar a un joven emprendedor boricua 🇵🇷.
							</p>
							<p className="text-base md:text-lg leading-relaxed text-gray-200">
								Esto es solo el comienzo.
							</p>
							<p className="text-xl md:text-2xl font-bold text-white mt-4">
								Aura Hype – Calidad alta, precios reales. 🔥
							</p>

							{/* Instagram Link */}
							<a
								href="https://www.instagram.com/aura_.hype?igsh=NXljcnUyZHMwcHo2"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-3 mt-6 px-6 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
							>
								<img
									src="/insta-logo.svg"
									alt="Instagram"
									className="w-6 h-6"
								/>
								<span className="font-semibold">Síguenos en Instagram</span>
							</a>
						</div>
					</div>
				</main>

				{/* Footer */}
				<footer className="py-8 text-center text-gray-400 text-sm">
					<p>© {new Date().getFullYear()} Aura Hype. Todos los derechos reservados.</p>
				</footer>
			</div>
		</div>
	);
}
