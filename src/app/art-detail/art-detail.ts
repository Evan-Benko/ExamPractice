import {Component, Input, OnInit} from '@angular/core';
import {NgIf} from '@angular/common';
import {ArtPiece} from '../art-piece';
import {ArtService} from '../art-service';
import {ActivatedRoute, Router} from '@angular/router';
import {artPieces} from '../art-piece-list/art-piece-list';

@Component({
  selector: 'app-art-detail',
  imports: [
    NgIf
  ],
  templateUrl: './art-detail.html',
  styleUrl: './art-detail.css'
})
export class ArtDetail implements OnInit {
  @Input() artPiece: ArtPiece | undefined;
  currentIndex: number = 0;
  constructor(private ArtService : ArtService,
              private router : Router,
              private route: ActivatedRoute
  ) {}

   ngOnInit(): void {
     this.artPiece = this.ArtService.getChangedArtPiece()

     this.route.paramMap.subscribe(params => {
       const id = Number(params.get("id"))
       if (id) {
         this.currentIndex = artPieces.findIndex(artPiece => artPiece.id === id)
         this.artPiece = artPieces[this.currentIndex]
       }
     })
   }

  goBack(){
    this.router.navigate(['/artPieces'])
  }
}
