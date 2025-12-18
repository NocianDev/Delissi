// src/App.tsx
// Versión responsive mejorada - Vite + React + TailwindCSS (TypeScript)
import { BrowserRouter, Routes, Route, NavLink, useNavigate } from "react-router-dom";
import React, { useState, type JSX } from "react";

type GalleryItem = {
  filename: string;
  title: string;
  description?: string;
  price?: string;
};

const LOGO_SRC: string = "/images/Logo.jpg";
const GALLERY: GalleryItem[] = [
  {
    filename: "Postre1.png",
    title: "Cheescake de Frutos Rojos 9in",
    description: "Cheescake con una compota de Frutos Rojos con la base hecha con Harina de almendras y Xilitol",
    price: "$800"
  },
  {
    filename: "Postre2.png",
    title: "Pastel de Higo Petit",
    description: "Pastel de Higo Deshidratado orgánico con nuez con Higo Natural Sin Azúcar y Sin Gluten (opción Vegana y Sin Lacteo) Harina de almendra y Xilitol, Para 4 a 5 personas",
    price: "$600"
  },
  {
    filename: "Postre3.png",
    title: "Pastel de Strawberry Shortcake 6in",
    description: "Pastel de Strawberry Shortcake lleva fresa dentro del pan de vainilla con betún queso crema con fresa; Sin Azúcar y Sin Gluten.",
    price: "$750"
  },
  {
    filename: "Postre4.png",
    title: "Galletas de Arandanos",
    description: "Galletas de Nuez con Arándanos, Harina de almendras y Xilitol, Sin azúcar sin Gluten",
    price: "$180"
  },
  {
    filename: "Postre5.png",
    title: "Pan de barra para Sándwich Keto",
    description: "Pan de barra para Sándwich Keto de harina de almendra sin azúcar",
    price: "$250"
  }
];

export default function App(): JSX.Element {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-yellow-50 text-gray-800">
        <Header />
        <main className="container mx-auto px-4 py-6 md:py-8">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/conocenos" element={<Conocenos />} />
            <Route path="*" element={<Inicio />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

/* ---------------------------
   HEADER (responsive + mobile menu)
   --------------------------- */
function Header(): JSX.Element {
  const [mobileOpen, setMobileOpen] = useState(false);
  // Close mobile menu on navigation
  const MobileNavLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
    const navigate = useNavigate();
    return (
      <button
        onClick={() => {
          setMobileOpen(false);
          navigate(to);
        }}
        className="w-full text-left px-4 py-3"
      >
        {children}
      </button>
    );
  };

  return (
    <header className="bg-white/70 backdrop-blur-md sticky top-0 z-40 shadow-sm">
      <div className="container mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <img
            src={LOGO_SRC}
            alt="Delissi"
            className="w-12 h-12 md:w-16 md:h-16 object-contain rounded-full shadow-md flex-shrink-0"
          />
          <div className="leading-tight">
            <h1 className="text-lg md:text-xl font-extrabold">Delissi —</h1>
            <p className="text-sm md:text-base font-semibold">Alta Repostería Sana</p>
            <p className="text-xs md:text-sm text-gray-600 hidden md:block">Postres artesanales, ingredientes naturales</p>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-4 items-center">
          <NavLink to="/" className={navClass}>Inicio</NavLink>
          <NavLink to="/menu" className={navClass}>Menú</NavLink>
          <NavLink to="/conocenos" className={navClass}>Contáctanos</NavLink>
        </nav>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden w-full">
          <button
            onClick={() => setMobileOpen((s) => !s)}
            aria-label="Abrir menú"
            className="ml-auto inline-flex items-center justify-center p-2 rounded-md border"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-white/95">
          <div className="container mx-auto py-2">
            <MobileNavLink to="/"><span className="font-medium text-pink-700">Inicio</span></MobileNavLink>
            <MobileNavLink to="/menu"><span className="font-medium text-pink-700">Menú</span></MobileNavLink>
            <MobileNavLink to="/conocenos"><span className="font-medium text-pink-700">Contáctanos</span></MobileNavLink>
          </div>
        </div>
      )}
    </header>
  );
}

const navClass = ({ isActive }: { isActive: boolean }): string =>
  `px-3 py-2 rounded-md font-medium ${isActive ? "bg-pink-600 text-white shadow" : "text-pink-700 hover:bg-pink-50"}`;

/* ---------------------------
   PAGES
   --------------------------- */
function Inicio(): JSX.Element {
  return (
    <section className="space-y-8">
      <Hero />

      <div className="grid md:grid-cols-2 gap-6 items-start">
        <div className="bg-white p-5 md:p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl md:text-2xl font-bold mb-2">Sobre Delissi</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            En <strong>Delissi — Alta Repostería Sana</strong> elaboramos postres artesanales cuidando ingredientes y porciones. Tenemos opciones sin azúcar refinada, con harinas integrales y alternativas veganas bajo pedido.
          </p>

          <ul className="mt-4 space-y-2 text-gray-700 text-sm">
            <li>✅ Ingredientes naturales y locales</li>
            <li>✅ Opciones sin gluten y veganas</li>
            <li>✅ Pedido por encargo y entrega local</li>
          </ul>

          <div className="mt-4">
            <a href="/menu" className="inline-block w-full md:w-auto text-center px-5 py-2 bg-pink-600 text-white rounded-lg shadow">Ver menú</a>
          </div>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl md:text-2xl font-bold mb-2">Ubicación</h2>
          <p className="text-sm md:text-base text-gray-700 mb-3">Ven a visitarnos o pide por WhatsApp. Estamos en el corazón de la ciudad.</p>

          <div className="w-full h-56 md:h-64 rounded-lg overflow-hidden shadow-inner">
            <iframe
              title="Mapa Delissi"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3363.804313125889!2d-117.0900271!3d32.531372999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80d94bddad68d70f%3A0xbd98c5d947638a!2sDelissi%20Alta%20Reposteria%20Sana!5e0!3m2!1ses-419!2smx!4v1766030070536!5m2!1ses-419!2smx"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
            />
          </div>

          <div className="mt-3 text-sm text-gray-600 space-y-1">
            <div><strong>Horario:</strong> Mar-Dom 9:00 — 18:00</div>
            <div><strong>Dirección:</strong> Blvd. el Mirador 741-2, El Mirador, 22520 Tijuana, B.C.</div>
          </div>
        </div>
      </div>

      <section className="bg-white p-5 md:p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl md:text-2xl font-bold mb-3">¿Por qué elegirnos?</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Feature title="Natural" text="Recetas con ingredientes de calidad y sin conservadores." />
          <Feature title="Saludable" text="Opciones reducidas en azúcares y porciones pensadas." />
          <Feature title="Artesanal" text="Cada pieza es hecha a mano con cuidado." />
        </div>
      </section>
    </section>
  );
}

function Hero(): JSX.Element {
  return (
    <div className="bg-gradient-to-r from-pink-200 to-yellow-100 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col md:flex-row items-center gap-6">
      <div className="flex-1">
        <h2 className="text-2xl md:text-4xl font-extrabold leading-tight">Delissi — Alta Repostería Sana</h2>
        <p className="mt-2 text-sm md:text-base text-gray-700">Postres artesanales que cuidan tu salud sin sacrificar el sabor. Encarga tartas, cupcakes y postres por porción.</p>
        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <a href="/menu" className="w-full sm:w-auto text-center px-4 py-2 bg-pink-600 text-white rounded-lg">Ver menú</a>
          <a href="/conocenos" className="w-full sm:w-auto text-center px-4 py-2 border border-pink-600 rounded-lg">Contáctanos</a>
        </div>
      </div>

      <div className="w-full md:w-1/3">
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img src="/images/Hero.jpg" alt="postre hero" className="w-full h-65 md:h-70 object-cover" />
        </div>
      </div>
    </div>
  );
}

function Feature({ title, text }: { title: string; text: string }): JSX.Element {
  return (
    <div className="p-3 border rounded-lg">
      <h3 className="font-semibold text-sm md:text-base">{title}</h3>
      <p className="text-xs md:text-sm text-gray-600 mt-1">{text}</p>
    </div>
  );
}

/* ---------------------------
   MENU (galería responsiva)
   --------------------------- */
function Menu(): JSX.Element {
  const [open, setOpen] = useState<GalleryItem | null>(null);

  return (
    <section className="space-y-6">
      <h2 className="text-2xl md:text-3xl font-bold">Menú — Nuestros Postres</h2>
      <p className="text-sm md:text-base text-gray-700">Nuestra gran variedad de postres</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {GALLERY.map((item) => (
          <article
            key={item.filename}
            className="bg-white rounded-2xl overflow-hidden shadow hover:scale-[1.02] transform transition"
          >
            <div className="w-full">
              <img src={`/images/${item.filename}`} alt={item.title} className="w-full h-56 md:h-80 object-cover" />
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-lg md:text-xl leading-tight">{item.title}</h3>
              <p className="text-sm md:text-sm text-gray-600 mt-2 line-clamp-3">{item.description ?? "Descripción breve del postre."}</p>
              {item.price && <div className="mt-3 font-medium text-pink-600">{item.price}</div>}

              <div className="mt-3 flex flex-col sm:flex-row gap-2">
                <button onClick={() => setOpen(item)} className="w-full sm:w-auto text-sm px-3 py-2 bg-pink-100 rounded">Ver</button>
                <a
                  href={`https://wa.me/5216643608341?text=Hola%20Delissi%20quiero%20pedir%20${encodeURIComponent(item.title)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto text-sm px-3 py-2 border rounded text-center"
                >
                  Pedir
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 bg-white p-4 md:p-6 rounded-2xl shadow">
        <h3 className="text-lg md:text-xl font-bold mb-2">Pedidos especiales</h3>
        <p className="text-sm md:text-base text-gray-700">Aceptamos pedidos personalizados: tartas por encargo, opciones sin gluten, veganas o para eventos. Contáctanos en la pestaña "Contáctanos".</p>
      </div>

      <GalleryModal item={open} onClose={() => setOpen(null)} />
    </section>
  );
}

/* ---------------------------
   Gallery modal (sin cambios funcionales)
   --------------------------- */
function GalleryModal({ item, onClose }: { item: GalleryItem | null; onClose: () => void }): JSX.Element | null {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>
      <div className="relative max-w-3xl w-full bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="flex justify-between items-start p-4 border-b">
          <div>
            <h3 className="text-xl font-bold">{item.title}</h3>
            {item.price && <div className="text-pink-600 mt-1">{item.price}</div>}
          </div>
          <button onClick={onClose} className="text-gray-600 px-2 py-1">Cerrar ✕</button>
        </div>

        <div className="p-4 grid md:grid-cols-2 gap-4">
          <div>
            <img src={`/images/${item.filename}`} alt={item.title} className="w-full h-64 md:h-80 object-cover rounded" />
          </div>
          <div>
            <p className="text-gray-700">{item.description ?? "Descripción no disponible."}</p>
            <div className="mt-4">
              <a
                href={`https://wa.me/5216643608341?text=Hola%20Delissi%20quiero%20pedir%20${encodeURIComponent(item.title)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block px-4 py-2 bg-pink-600 text-white rounded"
              >
                Pedir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------
   CONOCENOS + FOOTER
   --------------------------- */
function Conocenos(): JSX.Element {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Gracias — el formulario es de ejemplo, conecta tu backend o email service.");
  };

  return (
    <section className="space-y-6">
      <h2 className="text-2xl md:text-3xl font-bold">Contáctanos / Conócenos</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-5 md:p-6 rounded-2xl shadow">
          <h3 className="font-semibold text-lg">Contacto</h3>
          <p className="text-sm md:text-base text-gray-700 mt-2">Teléfono: <a href="tel:+5216643608341" className="text-pink-600">+52 1 664 360 8341</a></p>
          <p className="text-sm md:text-base text-gray-700">WhatsApp: <a target="_blank" rel="noreferrer" href="https://wa.me/5216643608341?text=Hola%20Delissi%20quiero%20hacer%20un%20pedido" className="text-pink-600">Enviar mensaje</a></p>
          <p className="text-sm md:text-base text-gray-700">Email: <a href="mailto:hola@delissi.com" className="text-pink-600">hola@delissi.com</a></p>

          <div className="mt-4">
            <h4 className="font-medium">Redes</h4>
            <div className="flex gap-3 mt-2">
              <a href="#" className="underline text-sm">Instagram</a>
              <a href="#" className="underline text-sm">Facebook</a>
              <a href="#" className="underline text-sm">TikTok</a>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl shadow">
          <h3 className="font-semibold text-lg">Formulario rápido</h3>
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <input className="w-full p-2 border rounded" placeholder="Nombre" />
            <input className="w-full p-2 border rounded" placeholder="Teléfono o email" />
            <textarea className="w-full p-2 border rounded" rows={4} placeholder="Tu mensaje o pedido"></textarea>
            <button type="submit" className="px-4 py-2 bg-pink-600 text-white rounded">Enviar</button>
          </form>
        </div>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-2xl shadow">
        <h3 className="font-semibold">Equipo</h3>
        <p className="text-sm md:text-base text-gray-700 mt-2">Somos un equipo apasionado por la repostería saludable. Si quieres conocernos para eventos, cotizaciones o colaboraciones escríbenos.</p>
      </div>
    </section>
  );
}

function Footer(): JSX.Element {
  return (
    <footer className="mt-12 py-6 border-t">
      <div className="container mx-auto text-center text-sm text-gray-600">© {new Date().getFullYear()} Delissi — Alta Repostería Sana. Todos los derechos reservados.</div>
    </footer>
  );
}
