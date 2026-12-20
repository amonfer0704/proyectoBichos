class Bicho{
    #id;
    #tamaño;
    #velocidad;
    #altura;
    #puntos;
    #vivo;
    #imagen;
    #intervalo;
    #juego;
    #posicionBicho;

    constructor(id, tamaño, velocidad, juego){
        this.#id=id;
        this.#juego=juego;
        if(tamaño < 20 || tamaño > 200){
            this.#tamaño=100;
        }
        else{
            this.#tamaño=tamaño;
        }
        if(velocidad <= 0 || velocidad > 50){
            this.#velocidad=5;
        }
        else{
            this.#velocidad=velocidad;
        }
        this.#puntos=Math.round(this.#velocidad * 100 / this.#tamaño);
        this.#vivo=true;
        this.#posicionBicho=(Math.round(Math.random()*300) * -1) - this.#tamaño;
        this.#altura=Math.round(Math.random() * (window.innerHeight - this.#tamaño));
    }

    mostrar(contenedor){
        var imagen = document.createElement("img");
        imagen.style.left=this.#posicionBicho + "px";
        imagen.style.top=this.#altura+ "px";
        imagen.id=this.#id;
        imagen.height=this.#tamaño;
        imagen.width=this.#tamaño;
        this.#imagen=imagen;
        imagen.classList.add("bicho");
        var bicho = this;
        imagen.addEventListener("click", function(){
            bicho.morir();
        })
        contenedor.appendChild(imagen);
    }

    volar(){
        
    }
}