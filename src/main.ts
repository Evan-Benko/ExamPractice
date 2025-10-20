import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import {provideRouter, Routes} from '@angular/router';
import {ArtDetail} from './app/art-detail/art-detail';
import {ArtPieceList} from './app/art-piece-list/art-piece-list';
import {PageNotFoundComponent} from './app/page-not-found/page-not-found.component';

const  routes: Routes = [

  {path: '', redirectTo: '/artPieces', pathMatch: 'full'},
  {path: 'artPieces',component: ArtPieceList},
  {path: 'artPieces/:id',component: ArtDetail},
  {path: '**', component: PageNotFoundComponent}

]
bootstrapApplication(App, {
  providers: [provideRouter(routes)]
})
  .then(r =>console.log( "Bootstrap Loaded Successfully"));
