const products = [
    {
        id: 1,
        title: "Alimento Balanceado para Perro Adulto",
        description: "Croquetas premium para perros adultos, ricas en proteínas.",
        price: 17900,
        image: "./assets/products/alimento-perro.png",
    },
    {
        id: 2,
        title: "Alimento Balanceado para Gato Adulto",
        description: "Croquetas premium para gatos adultos, con omega 3 y 6.",
        price: 15800,
        image: "./assets/products/alimento-gato.png",
    },
    {
        id: 3,
        title: "Correa Reflectante para Perro",
        description: "Correa resistente con detalles reflectantes para paseos nocturnos.",
        price: 9500,
        image: "./assets/products/correa.png",
    },
    {
        id: 4,
        title: "Rascador para Gato",
        description: "Rascador de sisal con base de cartón, ideal para cuidar sus uñas.",
        price: 12000,
        image: "./assets/products/rascador.png",
    },
    {
        id: 5,
        title: "Cama Acolchada para Mascotas",
        description: "Cama suave y lavable, apta para perros y gatos pequeños.",
        price: 20000,
        image: "./assets/products/camita.png",
    },
    {
        id: 6,
        title: "Pelota de Goma para Perro",
        description: "Pelota resistente a mordidas, ideal para juegos de buscar.",
        price: 4500,
        image: "./assets/products/pelota.png",
    },
    {
        id: 7,
        title: "Arenero para Gato",
        description: "Arenero amplio con bordes altos para evitar derrames.",
        price: 18000,
        image: "./assets/products/litera.png",
    },
    {
        id: 8,
        title: "Snacks para Perro",
        description: "Premios que ayudan a cuidar la higiene bucal mientras juegan.",
        price: 6500,
        image: "./assets/products/snacks.png",
    },
    {
        id: 9,
        title: "Juguete Varita para Gato",
        description: "Varita con plumas para estimular el instinto de caza.",
        price: 7200,
        image: "./assets/products/varita.png",
    },
];

export const getProducts = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolver(products);
        }, 2000);
    });
};