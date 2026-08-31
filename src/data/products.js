import alimentoPerro from "../assets/products/alimento-perro.png";
import alimentoGato from "../assets/products/alimento-gato.png";
import camita from "../assets/products/camita.png";
import correa from "../assets/products/correa.png";
import litera from "../assets/products/litera.png";
import pelota from "../assets/products/pelota.png";
import rascador from "../assets/products/rascador.png";
import snacks from "../assets/products/snacks.png";
import varita from "../assets/products/varita.png";

const products = [
    {
        id: 1,
        title: "Alimento Balanceado para Perro Adulto",
        description: "Croquetas premium para perros adultos, ricas en proteínas.",
        price: 17900,
        image: alimentoPerro,
    },
    {
        id: 2,
        title: "Alimento Balanceado para Gato Adulto",
        description: "Croquetas premium para gatos adultos, con omega 3 y 6.",
        price: 15800,
        image: alimentoGato,
    },
    {
        id: 3,
        title: "Correa Reflectante para Perro",
        description: "Correa resistente con detalles reflectantes para paseos nocturnos.",
        price: 9500,
        image: correa,
    },
    {
        id: 4,
        title: "Rascador para Gato",
        description: "Rascador de sisal con base de cartón, ideal para cuidar sus uñas.",
        price: 12000,
        image: rascador,
    },
    {
        id: 5,
        title: "Cama Acolchada para Mascotas",
        description: "Cama suave y lavable, apta para perros y gatos pequeños.",
        price: 20000,
        image: camita,
    },
    {
        id: 6,
        title: "Pelota de Goma para Perro",
        description: "Pelota resistente a mordidas, ideal para juegos de buscar.",
        price: 4500,
        image: pelota,
    },
    {
        id: 7,
        title: "Arenero para Gato",
        description: "Arenero amplio con bordes altos para evitar derrames.",
        price: 18000,
        image: litera,
    },
    {
        id: 8,
        title: "Snacks para Perro",
        description: "Premios que ayudan a cuidar la higiene bucal mientras juegan.",
        price: 6500,
        image: snacks,
    },
    {
        id: 9,
        title: "Juguete Varita para Gato",
        description: "Varita con plumas para estimular el instinto de caza.",
        price: 7200,
        image: varita,
    },
];

export const getProducts = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(products);
        }, 2000);
    });
};