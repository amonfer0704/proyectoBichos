import { Bicho } from "./Bicho.js"
/**
 * Objeto con los niveles de dificultad
 */
const NIVELES=[
    {bichos: 3, tamanoMin: 90, tamanoMax:120, velMin: 3, velMax: 5},
    {bichos: 5, tamanoMin: 75, tamanoMax: 105, velMin: 4, velMax: 7},
    {bichos: 7, tamanoMin: 60, tamanoMax: 90, velMin: 6, velMax:9},
    {bichos: 9, tamanoMin: 45, tamanoMax: 75, velMin: 7, velMax: 11},
    {bichos:12, tamanoMin: 30, tamanoMax: 60, velMin: 9, velMax:14}
];

export class Juego{
    /**
     * Variables de clase
     */
    #listaBugs;
    #puntosJuego;
    #nivelActual;
    #estadoPartida="menu";
    #vivos;

    /**
     * Variables con elementos del HTML
     */
    #lPuntos=document.getElementById("lPuntos");
    #nivel=document.getElementsByClassName("btnNivel");
    #bugsVivos=document.getElementById("bugsVivos");
    #lMensaje=document.getElementById("lMensaje");
    #contenedorJuego=document.getElementById("juego");
    #lNivel=document.getElementById("lNivel");

    constructor(){
        this.#listaBugs=[];
        this.#puntosJuego=0;
        this.#nivelActual=0;
        this.#estadoPartida="menu";
    }

    get estadoPartida(){
        return this.#estadoPartida;
    }

    set mensaje(texto){
        this.#lMensaje.textContent=texto;
    }

    set puntosJuego(p){
        this.#puntosJuego = p;
        this.#lPuntos.textContent = p;
    }
    
    get puntosJuego(){
        return this.#puntosJuego;
    }

    iniciar(){
        this.mensaje = "SELECCIONA UN NIVEL";
        var juego=this;
        for(let i=0; i<this.#nivel.length; i++){
            juego.#nivel[i].classList.remove("activo");
            juego.#nivel[i].addEventListener("click", function(){
                juego.seleccionarNivel(parseInt(this.textContent));
            })
        }
    }

    seleccionarNivel(n){
        this.limpiar();
        this.#nivelActual=n;
        this.#lNivel.textContent=this.#nivelActual;
        this.#estadoPartida="jugando";
        if(this.#estadoPartida!== "jugando"){
            this.limpiar();
        }
        for(let i=0; i<this.#nivel.length; i++){
            this.#nivel[i].classList.remove("activo");
        }
        this.#nivel[n-1].classList.add("activo");
        var nivelObjetos = NIVELES[n-1];
        for(let i=0; i < nivelObjetos.bichos; i++){
            let tamano=Math.round(nivelObjetos.tamanoMin + Math.random() * (nivelObjetos.tamanoMax - nivelObjetos.tamanoMin))
            let velocidad=Math.round(nivelObjetos.velMin + Math.random() * (nivelObjetos.velMax - nivelObjetos.velMin));
            let bicho = new Bicho(i, tamano, velocidad, this);
            this.#listaBugs.push(bicho);
            bicho.mostrar(this.#contenedorJuego);
        }
        this.#bugsVivos.textContent=nivelObjetos.bichos;
        this.#vivos = nivelObjetos.bichos;
        this.#bugsVivos.textContent = this.#vivos;
    }

    limpiar(){
        for(let i=0; i < this.#listaBugs.length; i++){
            this.#listaBugs[i].eliminar();
        }
        this.#listaBugs=[];
    }

    bichoMuerto(bicho){
        this.puntosJuego+=bicho.puntos;
        this.#vivos--;
        this.#bugsVivos.textContent=this.#vivos;
        if(this.#vivos===0){
            this.#estadoPartida="ganado";
        }
        else if(this.#nivelActual===5){
            this.mensaje="¡HAS GANADO EL JUEGO!";
        }
        else{
            this.mensaje="¡NIVEL " + this.#nivelActual + " SUPERADO!"
        }
        
    }

    bichoEscapado(bicho){
        this.#estadoPartida="perdido";
        for(let i=0; i<this.#listaBugs.length;i++){
            this.#listaBugs[i].detener();
        }
        this.mensaje="Que mal... El bug llegó a producción. Puntos totales: " + this.puntosJuego;
    }
}
