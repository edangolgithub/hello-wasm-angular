import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageResizer } from './image-resizer';

describe('ImageResizer', () => {
  let component: ImageResizer;
  let fixture: ComponentFixture<ImageResizer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageResizer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageResizer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
