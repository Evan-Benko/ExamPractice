import { Injectable } from '@angular/core';
import {ArtPiece} from './art-piece';

@Injectable({
  providedIn: 'root'
})
export class ArtService {
  changedArtPiece: ArtPiece | undefined;
  constructor() {
  }

  setArtPiece(artPiece: ArtPiece) :void{
    this.changedArtPiece = artPiece;
  }
  getChangedArtPiece() : ArtPiece {
    return <ArtPiece>this.changedArtPiece;
  }
}
