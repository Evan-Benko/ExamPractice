import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtPieceList } from './art-piece-list';

describe('ArtPieceList', () => {
  let component: ArtPieceList;
  let fixture: ComponentFixture<ArtPieceList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtPieceList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArtPieceList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
