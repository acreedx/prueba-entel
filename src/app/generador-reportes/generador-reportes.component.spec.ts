import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneradorReportesComponent } from './generador-reportes.component';

describe('GeneradorReportesComponent', () => {
  let component: GeneradorReportesComponent;
  let fixture: ComponentFixture<GeneradorReportesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GeneradorReportesComponent]
    });
    fixture = TestBed.createComponent(GeneradorReportesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
