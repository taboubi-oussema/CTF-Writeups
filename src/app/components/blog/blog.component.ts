import { Component } from '@angular/core';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css'],
})
export class BlogComponent {
  blogPosts = [
    {
      title: 'Getting Started with CTF Challenges',
      excerpt:
        "A beginner's guide to entering the world of Capture The Flag challenges...",
      date: '2024-01-15',
      readTime: '5 min read',
    },
    {
      title: 'Essential Tools for CTF',
      excerpt:
        'Must-have tools and utilities that every CTF player should have in their arsenal...',
      date: '2024-01-10',
      readTime: '8 min read',
    },
    {
      title: 'My CTF Learning Journey',
      excerpt:
        'Reflections on my progress and lessons learned from various CTF challenges...',
      date: '2024-01-05',
      readTime: '6 min read',
    },
  ];
}
