import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateMotivationComponent } from './update-motivation.component';

describe('UpdateMotivationComponent', () => {
  let component: UpdateMotivationComponent;
  let fixture: ComponentFixture<UpdateMotivationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateMotivationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateMotivationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
