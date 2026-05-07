import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopTheLock } from './shop-the-lock';

describe('ShopTheLock', () => {
  let component: ShopTheLock;
  let fixture: ComponentFixture<ShopTheLock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopTheLock]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShopTheLock);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
