export interface Branch {
  id: number;
  name: string;
  slug: string;
  description: string;
  address: string;
  city: string;
  phone: string[];
  emergency: string;
  logo?: string;
  image?: string;
  mapUrl?: string;
  embedQuery?: string;
}

export const branches: Branch[] = [
  {
    id: 1,
    name: "Clevet",
    slug: "clevet",
    description: "Clínica de Especialidades Veterinarias",
    address:
      "Av. Morelos 115-4, Barrio del Alto, San Juan Cuautlancingo, Cuautlancingo, Puebla, C.P. 72700",
    city: "Cuautlancingo",
    phone: ["222 887 9237", "222 890 5622"],
    emergency: "555 989 3977",
    logo: "/images/logos/clevet_logo.jpeg",
    image: "/images/sucursales/clevet.jpeg",
  },
  {
    id: 2,
    name: "Animalopolis",
    slug: "animalopolis",
    description: "Servicios Médicos Veterinarios",
    address:
      "Paseo Segovia 101, Local 5, Real Segovia, Santiago Mextla, Huejotzingo, Puebla, C.P. 74160",
    city: "Huejotzingo",
    phone: ["227 688 0662"],
    emergency: "555 989 3977",
    logo: "/images/logos/animalopolis_logo.jpeg",
    image: "/images/sucursales/animalopolis.jpeg",
    mapUrl: "https://maps.app.goo.gl/SpDssgJxAjNrEQTR9",
    embedQuery: "Paseo Segovia 101, Real Segovia, 74160 Huejotzingo, Puebla",
  },
  {
    id: 3,
    name: "Cara de Perro",
    slug: "cara-de-perro",
    description: "Servicios Médicos Veterinarios",
    address:
      "Prolongación Forjadores 1010, Plaza Pabellón Forjadores, Local 4, Barrio de Jesús Tlatempa, San Andrés Cholula, Cholula de Rivadavia, Puebla, C.P. 72760",
    city: "San Andrés Cholula",
    phone: ["222 961 3674", "222 961 3675"],
    emergency: "555 989 3977",
    logo: "/images/logos/caradeperro_logo.jpeg",
    image: "/images/sucursales/caradeperro.jpeg",
  },
  {
    id: 4,
    name: "SiMiVet",
    slug: "simivet",
    description: "Consultorio Veterinario",
    address:
      "Av. México-Puebla s/n, Local 84, Mercado Municipal de Cuautlancingo, Cuautlancingo, Puebla, C.P. 72700",
    city: "Cuautlancingo",
    phone: ["555 989 3977"],
    emergency: "555 989 3977",
    logo: "/images/logos/simivet_logo.jpeg",
    image: "/images/sucursales/simivet.jpeg",
  },
  {
    id: 5,
    name: "Clevet Gatos",
    slug: "clevet-gatos",
    description: "Clínica de Especialidades Veterinarias Cats",
    address:
      "Av. Morelos 115-2, Barrio del Alto, San Juan Cuautlancingo, Cuautlancingo, Puebla, C.P. 72700",
    city: "Cuautlancingo",
    phone: ["222 488 1628"],
    emergency: "555 989 3977",
    logo: "/images/logos/clevet-gatos.jpeg",
    image: "/images/sucursales/clevet_gatos.jpeg",
  },
];
