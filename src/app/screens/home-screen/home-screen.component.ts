import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-screen',
  templateUrl: './home-screen.component.html',
  styleUrls: ['./home-screen.component.scss']
})
export class HomeScreenComponent implements OnInit {

  public name_user: string = "Fernando Castillo";
  public isLoading: boolean = false;
  //Form dinámico de campos de texto
  public inputsCodigo : FormGroup;
  //MatSelect tiene una propiedad value y el otro es el que muestra el texto visible en la pantalla
  //El value es el que se pasa a la base de datos
  public tiendas: any[] = [{value: "liverpool", nombre: "Liverpool"}, {value:"walmart", nombre: "Walmart"}];
  public selectedValue: string = "";
  public participacion: any = {};
  //Lista de codigos
  public lista_codigos: any[] = [];
  public tiene_juegos_pendientes: boolean = false;

  constructor(
    private router: Router,
    private fb: FormBuilder,
  ) { }

  ngOnInit(): void {
    this.initInputsCodigo();
    this.obtenerCodigos();
  }

  initInputsCodigo(){
    //Inicializar un formgroup
    this.inputsCodigo = this.fb.group({
      listaInputs: this.fb.array([this.fb.group({valor:'', extra: false})])
    });

    for (let i = 0; i < 7; i++) {
      const control_1 = <FormArray>this.inputsCodigo.controls['listaInputs'];
      control_1.push(this.fb.group({valor:'', extra: false}));
    }
  }

  get getCamposInputs(){
    return this.inputsCodigo.get('listaInputs') as FormArray;
  }

  public saberMas(){
    this.router.navigate(["bases-promocion"]);
  }

  public obtenerCodigos(){
    this.lista_codigos = [
      {
        "creation": "2022-10-18",
        "codigo": 264956,
        "puntos_totales": 1100,
        "puntos_codigo": 1000,
        "puntos_jugar": 100,
      },
      {
        "creation": "2022-11-20",
        "codigo": 254956,
        "puntos_totales": 1300,
        "puntos_codigo": 1000,
        "puntos_jugar": 300,
      },
      {
        "creation": "2022-12-19",
        "codigo": 274956,
        "puntos_totales": 1200,
        "puntos_codigo": 1000,
        "puntos_jugar": 200,
      }
    ];
  }

  public jugarParticipacion(codigo: any){
    //Guardamos el código en las cookies porque se usará para validar las participaciones del juego
    this.router.navigate(["instrucciones-juego"]);
  }

  public changeTienda(event:any){
    console.log("Value: ",this.participacion.tienda);
  }

  public registrarCodigo(){
    this.router.navigate(["instrucciones"]);
  }

  public isMobile(tipo: number){
    switch(tipo){
      case 1:
        if(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(navigator.userAgent)){
          return "style-mobile";
        }else{
          return "interior-codigos";
        }
        break;
      case 2:
        if(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(navigator.userAgent)){
          return "style-mobile";
        }else{
          return "interior-codigos-registrados";
        }
        break;
    }
  }
}
