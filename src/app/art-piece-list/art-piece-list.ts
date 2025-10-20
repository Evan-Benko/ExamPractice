import { Component } from '@angular/core';
import {NgForOf} from '@angular/common';
import {ArtPiece} from '../art-piece';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {ArtService} from '../art-service';

@Component({
  selector: 'app-art-piece-list',
  imports: [
    NgForOf,
    RouterLinkActive,
    RouterLink
  ],
  templateUrl: './art-piece-list.html',
  styleUrl: './art-piece-list.css'
})
export class ArtPieceList {
  constructor(protected ArtService: ArtService) { }
  artPieces: ArtPiece[] = artPieces;
}
export const artPieces: ArtPiece[] = [{
  id: 0,
  name: "van gogh",
  artist: "daVinci",
  yearCreated: 1789},
  {
    id: 1,
    name: "van gogens",
    artist: "leonardo",
    yearCreated: 1990}
];
