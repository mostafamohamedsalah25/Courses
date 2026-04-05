import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Order } from './components/order/order';
import { NotFound } from './components/not-found/not-found';
import { Contact } from './components/contact/contact';
import { About } from './components/about/about';
import { CourseDetails } from './components/course-details/course-details';
import { AddCourse } from './components/add-course/add-course';
import { Reviews } from './components/about/reviews/reviews';
import { Info } from './components/about/info/info';
import { AppLayout } from './components/app-layout/app-layout';

export const routes: Routes = [
  {
    path: '',
    component: AppLayout,
    children: [
      { path: '', redirectTo: '/home', pathMatch: 'full' },
      { path: 'home', component: Home, title: 'Home Page' },
      { path: 'courses', component: Order, title: 'Courses' },
      { path: 'contact', component: Contact, title: 'Contact Us' },
      {
        path: 'about',
        component: About,
        title: 'About Us',
        children: [
          { path: '', redirectTo: 'reviews', pathMatch: 'full' },
          { path: 'reviews', component: Reviews },
          { path: 'info', component: Info },
        ],
      },
    ],
  },
  { path: 'course/:id', component: CourseDetails, title: 'Course Details' },
  { path: 'insertcourse', component: AddCourse, title: 'Add Course' },

  { path: '**', component: NotFound, title: 'Not Found' },
];
