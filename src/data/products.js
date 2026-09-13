const products = [
  {
    id: 1,
    title: "Alimento Balanceado Perro Adulto",
    description: "Croquetas premium para perros adultos, ricas en proteínas.",
    category: "perro" ,
    stock: 10,
    price: 15000,
    image: "/products/alimento-perro.png",
  },
  {
    id: 2,
    title: "Alimento Balanceado Gato Adulto",
    description: "Croquetas premium para gatos adultos, con omega 3 y 6.",
    category: "gato" ,
    stock: 15,
    price: 13500,
    image: "/products/alimento-gato.png",
  },
  {
    id: 3,
    title: "Correa Reflectante para Perro",
    description: "Correa resistente con detalles reflectantes para paseos nocturnos.",
    category: "perro" ,
    stock: 4,
    price: 8000,
    image: "/products/correa.png",
  },
  {
    id: 4,
    title: "Rascador para Gato",
    description: "Rascador de sisal con base de cartón, ideal para cuidar sus uñas.",
    category: "gato" ,
    stock: 6,
    price: 12000,
    image: "/products/rascador.png",
  },
  {
    id: 5,
    title: "Cama Acolchada para Mascotas",
    description: "Cama suave y lavable, apta para perros y gatos pequeños.",
    category: "perro" ,
    stock: 2,
    price: 20000,
    image: "/products/camita.png",
  },
    {
    id: 6,
    title: "Pelota de Goma para Perro",
    description: "Pelota resistente a mordidas, ideal para juegos de buscar.",
    category: "perro" ,
    stock: 7,
    price: 5500,
    image: "/products/pelota.png",
  },
  {
    id: 7,
    title: "Arenero para Gato",
    description: "Arenero amplio con bordes altos para evitar derrames.",
    category: "gato" ,
    stock: 3,
    price: 18000,
    image: "/products/litera.png",
  },
  {
    id: 8,
    title: "Snacks Dentales para Perro",
    description: "Premios que ayudan a cuidar la higiene bucal mientras juegan.",
    category: "perro" ,
    stock: 4,
    price: 6500,
    image: "/products/snacks.png",
  },
  {
    id: 9,
    title: "Juguete Interactivo para Gato",
    description: "Varita con plumas para estimular el instinto de caza.",
    category: "gato" ,
    stock: 1,
    price: 7200,
    image: "/products/varita.png",
  },
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 2000);
  });
};

export const getProductById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const producto = products.find((p) => p.id === Number(id));
      if (producto) {
        resolve(producto);
      }  else {
         reject(new Error("Producto no encontrado")); 
      }
    }, 1000);
  });
}