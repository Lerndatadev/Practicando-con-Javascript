
function *generador(){
    console.log('Estado 1');
    yield 1;

    console.log('Estado 2');
    yield 2;

    console.log('Estado 3');
    yield 3;

}

const gen = generador();
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);




