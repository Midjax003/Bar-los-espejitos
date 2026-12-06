export const MENU_CATEGORIES = [
  "Bocadillos",
  "Hamburguesas",
  "Croissants",
  "Arepas",
  "Cachapas",
  "Bebidas"
];

export const MENU_ITEMS: Record<string, { name: string; price: string; desc: string; featured?: boolean }[]> = {
  "Bocadillos": [
    { name: "Bocadillo Obrero", price: "1€", desc: "El clásico relleno para empezar el día con fuerza", featured: true },
    { name: "Bocadillo Mixto", price: "2.50€", desc: "Jamón cocido y queso fundido en pan crujiente" },
    { name: "Bocadillo Especial", price: "3.50€", desc: "Con todo lo bueno de la casa" }
  ],
  "Hamburguesas": [
    { name: "Hamburguesa Clásica", price: "4€", desc: "Carne de vacuno, lechuga, tomate y nuestra salsa" },
    { name: "Hamburguesa Doble", price: "6€", desc: "Doble ración de carne y queso fundido" },
    { name: "Hamburguesa Especial", price: "7€", desc: "Coronada con huevo frito y bacon crujiente" }
  ],
  "Croissants": [
    { name: "Croissant Jamón y Queso", price: "2.50€", desc: "Caliente y fundido" },
    { name: "Croissant Mixto", price: "3€", desc: "Acompañado con mantequilla" }
  ],
  "Arepas": [
    { name: "Arepa de Pollo", price: "4€", desc: "Pollo mechado jugoso" },
    { name: "Arepa de Carne", price: "4.50€", desc: "Carne mechada al estilo tradicional" },
    { name: "Arepa Mixta", price: "5€", desc: "La combinación perfecta" }
  ],
  "Cachapas": [
    { name: "Cachapa de Queso", price: "4€", desc: "Maíz dulce con abundante queso telita" },
    { name: "Cachapa de Pernil", price: "5€", desc: "Con pernil asado y jugoso" }
  ],
  "Bebidas": [
    { name: "Café solo", price: "1€", desc: "Expreso intenso" },
    { name: "Café con leche", price: "1.20€", desc: "Suave y espumoso" },
    { name: "Zumo naranja", price: "2€", desc: "Recién exprimido" },
    { name: "Cerveza", price: "2€", desc: "Caña bien fría" },
    { name: "Vino", price: "2€", desc: "Copa de la casa" },
    { name: "Refresco", price: "1.50€", desc: "Variedad de sabores" }
  ]
};

