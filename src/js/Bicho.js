/**
 * Clase Bicho que crea una imagen que va de izquierda a derecha
 * con diferente velocidad, altura y tamaño que otras instancias
 */
export class Bicho{
    /**
     * Variables
     */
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

    /**
     * Constructor que valida la velocidad y el tamaño, calcula los 
     * puntos y coloca los bichos fuera de pantalla a una distancia 
     * aleatoria para que no entren a la vez
     * @param {*} id 
     * @param {*} tamaño 
     * @param {*} velocidad 
     * @param {*} juego 
     */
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
        this.#altura = Math.round(Math.random() * (window.innerHeight - 140 - this.#tamaño));
    }

    /**
     * Crea la imagen del bicho, dándole tamaño, posición y una clase
     * Además tiene el evento click y la añade a la zona de juego
     * @param {*} contenedor 
     */
    mostrar(contenedor){
        var imagen = document.createElement("img");
        imagen.style.left=this.#posicionBicho + "px";
        imagen.style.top=this.#altura+ "px";
        imagen.id=this.#id;
        imagen.src= "./src/img/m1t.png";
        imagen.height=this.#tamaño;
        imagen.width=this.#tamaño;
        this.#imagen=imagen;

        imagen.classList.add("bicho");
        var bicho = this;
        imagen.addEventListener("click", function(){
            bicho.morir();
        })
        contenedor.appendChild(imagen);
        this.volar();
    }

    /**
     * Mueve el bicho hacia la derecha y alterna entre dos imágenes
     * Si llega a la derecha, el juego para
     */
    volar(){
        var bicho = this;
        this.#intervalo = setInterval(function(){
            if(bicho.#imagen.src.includes("m1t.png")){
                bicho.#imagen.src="./src/img/m2t.png"
            }
            else{
                bicho.#imagen.src="./src/img/m1t.png";
            }
            if(bicho.#posicionBicho > window.innerWidth){
                bicho.detener();
                bicho.#juego.bichoEscapado(bicho);
            }
            bicho.#posicionBicho += bicho.#velocidad;
            bicho.#imagen.style.left = bicho.#posicionBicho + "px";
            
        }, 50)
    }

    /**
     * Arregla el bug, solo si sigue vivo y la partida sigue en curso
     * La imagen del bicho cambia a una de solucionado con un
     * sonido. Avisa al juego de que ha terminado para que 
     * sume los puntos y quita la imagen tras 0.3 segundos
     */
    morir(){
        var bicho=this;
        if(bicho.#vivo && this.#juego.estadoPartida === "jugando"){
            bicho.#imagen.src="./src/img/explosion01.png";
            var sonido=new Audio("./src/sound/explosion01.wav");
            sonido.play();
            bicho.#vivo=false;
            bicho.#juego.bichoMuerto(bicho);
            setTimeout(()=>{
                bicho.eliminar()
            }, 300);
            bicho.detener();
        }
    }
    
    /**
     * Para el setInterval
     */
    detener(){
        var bicho = this;
        clearInterval(bicho.#intervalo);
    }

    /**
     * Para el setInterval y quita la imagen del bicho de pantalla
     */
    eliminar(){
        var bicho=this;
        bicho.detener();
        bicho.#imagen.remove();
    }

    /**
     * Getter de puntos que se usa en la clase Juego
     */
    get puntos(){
        return this.#puntos;
    }
}