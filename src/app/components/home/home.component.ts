import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  writeups = [
    {
      title: 'TryHackMe - Simple CTF',
      difficulty: 'Easy',
      category: 'Web Exploitation',
      link: '/writeups/thm-simple-ctf',
      platform: 'TryHackMe',
    },
    {
      title: 'HackTheBox - Bashed',
      difficulty: 'Easy',
      category: 'Web Exploitation',
      link: '/writeups/htb-bashed',
      platform: 'HackTheBox',
    },
    {
      title: 'PicoCTF - Reversing',
      difficulty: 'Medium',
      category: 'Reverse Engineering',
      link: '/writeups/pico-reversing',
      platform: 'PicoCTF',
    },
  ];
}
