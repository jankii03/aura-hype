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
						<div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl">
							<p className="text-lg md:text-xl leading-relaxed mb-6">
								Bienvenido a Aura Hype, tu destino para las mejores marcas de moda y estilo urbano.
							</p>
							<p className="text-base md:text-lg leading-relaxed text-gray-200">
								Ofrecemos una selección curada de productos de alta calidad, desde zapatillas exclusivas hasta accesorios de lujo. Nuestra misión es brindarte acceso a las tendencias más actuales y los diseños más codiciados del mercado.
							</p>
						</div>
					</div>
				</main>
			</div>
		</div>
	);
}
