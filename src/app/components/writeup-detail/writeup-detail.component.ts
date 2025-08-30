import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-writeup-detail',
  templateUrl: './writeup-detail.component.html',
  styleUrls: ['./writeup-detail.component.css'],
})
export class WriteupDetailComponent implements OnInit {
  writeup: any = {};

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const writeupId = params['id'];
      this.loadWriteup(writeupId);
    });
  }

  loadWriteup(id: string) {
    // This would typically load from a service
    // For now, we'll use a simple mapping
    const writeups = {
      'thm-simple-ctf': {
        title: 'TryHackMe - Simple CTF',
        difficulty: 'Easy',
        category: 'Web Exploitation',
        platform: 'TryHackMe',
        content: `
          <h3>Challenge Overview</h3>
          <p>Simple CTF is a beginner-friendly web exploitation challenge on TryHackMe.</p>

          <h3>Tools Used</h3>
          <ul>
            <li>Nmap - Port scanning</li>
            <li>Gobuster - Directory enumeration</li>
            <li>Burp Suite - Web proxy</li>
          </ul>

          <h3>Enumeration</h3>
          <p>Started with port scanning to identify open services...</p>

          <h3>Exploitation</h3>
          <p>Found a vulnerable web application...</p>

          <h3>Post Exploitation</h3>
          <p>Gained access and found the flag...</p>
        `,
      },
      'htb-bashed': {
        title: 'HackTheBox - Bashed',
        difficulty: 'Easy',
        category: 'Web Exploitation',
        platform: 'HackTheBox',
        content: `
          <h3>Challenge Overview</h3>
          <p>Bashed is a web exploitation challenge on HackTheBox.</p>

          <h3>Tools Used</h3>
          <ul>
            <li>Nmap - Port scanning</li>
            <li>Nikto - Web vulnerability scanner</li>
            <li>Shell - Reverse shell</li>
          </ul>

          <h3>Enumeration</h3>
          <p>Discovered a web shell vulnerability...</p>

          <h3>Exploitation</h3>
          <p>Exploited the web shell to gain access...</p>

          <h3>Post Exploitation</h3>
          <p>Escalated privileges and captured flags...</p>
        `,
      },
      'pico-reversing': {
        title: 'PicoCTF - Reversing',
        difficulty: 'Medium',
        category: 'Reverse Engineering',
        platform: 'PicoCTF',
        content: `
          <h3>Challenge Overview</h3>
          <p>A reverse engineering challenge from PicoCTF.</p>

          <h3>Tools Used</h3>
          <ul>
            <li>Ghidra - Reverse engineering tool</li>
            <li>GDB - GNU debugger</li>
            <li>Strings - String extraction</li>
          </ul>

          <h3>Analysis</h3>
          <p>Analyzed the binary using Ghidra...</p>

          <h3>Reverse Engineering</h3>
          <p>Identified key functions and logic...</p>

          <h3>Solution</h3>
          <p>Reconstructed the algorithm to find the flag...</p>
        `,
      },
    };

    this.writeup = writeups[id as keyof typeof writeups] || {};
  }
}
