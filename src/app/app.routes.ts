import { Routes } from '@angular/router';
import { ImageFilter } from './image-filter/image-filter';
import { App } from './app';
import { HomeComponent } from './home';
import { BouncingBallsComponent } from './bouncing-balls/bouncing-balls';
import { BouncingBallsCollisionsComponent } from './bouncing-balls/bouncing-balls-collisions';
import { BouncingBallsInteractiveComponent } from './bouncing-balls/bouncing-balls-interactive-collisons';
import { BouncingBallsHundredsComponent } from './bouncing-balls/bouncing-balls-hundreds.component';
import { ImageResizer } from './image-resizer/image-resizer';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: 'image-resizer', component: ImageResizer },
    { path: 'image-filter', component: ImageFilter },
    { path: 'bouncing-balls', component: BouncingBallsComponent },
    { path: 'bouncing-balls-collisions', component: BouncingBallsCollisionsComponent },
    { path: 'balls-collisions-interactive', component: BouncingBallsInteractiveComponent },
    { path: 'balls-hundreds', component: BouncingBallsHundredsComponent },
    { path: '**', redirectTo: 'home' }
];