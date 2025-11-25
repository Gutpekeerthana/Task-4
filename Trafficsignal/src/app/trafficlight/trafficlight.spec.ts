import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Trafficlight } from './trafficlight';

describe('Trafficlight', () => {
  let component: Trafficlight;
  let fixture: ComponentFixture<Trafficlight>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Trafficlight]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Trafficlight);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
