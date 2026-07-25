import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { LoginPageComponent } from './login-page.component';
import { AuthService } from '@auth0/auth0-angular';

describe('LoginPageComponent', () => {
  let component: LoginPageComponent;
  let fixture: ComponentFixture<LoginPageComponent>;
  let authServiceSpy: AuthService;

  beforeEach(async () => {
    authServiceSpy = {
      loginWithRedirect: vi.fn(() => of(void 0)),
    } as unknown as AuthService;

    await TestBed.configureTestingModule({
      imports: [LoginPageComponent],
      providers: [{ provide: AuthService, useValue: authServiceSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the clinic login title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Clinique Sante Plus');
  });

  it('should redirect to Auth0 when the form is valid', async () => {
    component.loginForm.setValue({
      email: 'patient@clinique.com',
      rememberMe: false,
    });

    component.onSubmit();
    await fixture.whenStable();

    expect(authServiceSpy.loginWithRedirect).toHaveBeenCalledWith({
      authorizationParams: {
        login_hint: 'patient@clinique.com',
      },
    });
  });
});
