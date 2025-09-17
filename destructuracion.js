
const data = ['Lerner', 'Venezuela', 'Ingeniero', '1991'];

const nombre = data[0];
const pais = data[1];
const profesion = data[2];
const fechaNacimiento = data[3];

console.log(nombre, pais, profesion, fechaNacimiento);

const [nombre1, pais1, profesion1, fechaNacimiento1] = data;
console.log(nombre1, pais1, profesion1, fechaNacimiento1);


const obj = {
    nombre: 'Lerner',
    ciudad: 'Barinas',
    edad: 33,
    email: 'cordovalerner@gmail.com',
};

console.log(obj.email);
console.log(obj.ciudad);

const { email, ciudad } = obj;

console.log(email);
console.log(ciudad);