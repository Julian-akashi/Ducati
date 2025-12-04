import { Component, OnInit,HostListener  } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-screen',
  templateUrl: './login-screen.component.html',
  styleUrls: ['./login-screen.component.scss']
})
export class LoginScreenComponent implements OnInit {

  public username: string = "";
  public password: string = "";
  public errors: any = {}

  public hide_1: boolean = false;
  public inputType_1: string = 'password';
  public isMobileScreen: boolean = false;


  constructor(
    private router: Router
  ) { }

  ngOnInit(): void {
    this.checkScreenSize();
  }

  @HostListener('window:resize', ['$event'])
onResize(event: any) {
  this.checkScreenSize();
}

private checkScreenSize(): void {
  const width = window.innerWidth;

  const isRealMobileUA =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i
      .test(navigator.userAgent);

  this.isMobileScreen = width <= 768 || isRealMobileUA;
}


  public login(){
    this.router.navigate(["home"]);
  }

  public recuperarPwd(){

  }

  public goRegistro(){
    this.router.navigate(["registro"]);
  }

  showPassword()
  {
    if(this.inputType_1 == 'password'){
      this.inputType_1 = 'text';
      this.hide_1 = true;
    }
    else{
      this.inputType_1 = 'password';
      this.hide_1 = false;
    }
  }

public isMobile(): boolean {
  return this.isMobileScreen;
}

}

