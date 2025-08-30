import { Component } from '@angular/core';

@Component({
  selector: 'app-writeups',
  templateUrl: './writeups.component.html',
  styleUrls: ['./writeups.component.css'],
})
export class WriteupsComponent {
  writeups = [
    {
      title: 'TryHackMe - Simple CTF',
      difficulty: 'Easy',
      category: 'Web Exploitation',
      link: '/writeups/thm-simple-ctf',
      platform: 'TryHackMe',
      description: 'A beginner-friendly web exploitation challenge',
    },
    {
      title: 'HackTheBox - Bashed',
      difficulty: 'Easy',
      category: 'Web Exploitation',
      link: '/writeups/htb-bashed',
      platform: 'HackTheBox',
      description: 'Web application vulnerability exploitation',
    },
    {
      title: 'PicoCTF - Reversing',
      difficulty: 'Medium',
      category: 'Reverse Engineering',
      link: '/writeups/pico-reversing',
      platform: 'PicoCTF',
      description: 'Binary analysis and reverse engineering challenge',
    },
    {
      title: 'TryHackMe - Blue',
      difficulty: 'Easy',
      category: 'Network Security',
      link: '/writeups/thm-blue',
      platform: 'TryHackMe',
      description: 'Windows privilege escalation and lateral movement',
    },
    {
      title: 'HackTheBox - Lame',
      difficulty: 'Easy',
      category: 'Network Security',
      link: '/writeups/htb-lame',
      platform: 'HackTheBox',
      description: 'SMB exploitation and service enumeration',
    },
    {
      title: 'PicoCTF - Cryptography',
      difficulty: 'Easy',
      category: 'Cryptography',
      link: '/writeups/pico-crypto',
      platform: 'PicoCTF',
      description: 'Basic cryptographic challenges and cipher breaking',
    },
  ];

  filteredWriteups = [...this.writeups];
  searchTerm = '';
  selectedCategory = 'All';
  selectedDifficulty = 'All';
  selectedPlatform = 'All';

  categories = [
    'All',
    'Web Exploitation',
    'Reverse Engineering',
    'Network Security',
    'Cryptography',
  ];
  difficulties = ['All', 'Easy', 'Medium', 'Hard'];
  platforms = ['All', 'TryHackMe', 'HackTheBox', 'PicoCTF'];

  onSearch() {
    this.filterWriteups();
  }

  onCategoryChange() {
    this.filterWriteups();
  }

  onDifficultyChange() {
    this.filterWriteups();
  }

  onPlatformChange() {
    this.filterWriteups();
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedCategory = 'All';
    this.selectedDifficulty = 'All';
    this.selectedPlatform = 'All';
    this.filterWriteups();
  }

  private filterWriteups() {
    this.filteredWriteups = this.writeups.filter((writeup) => {
      const matchesSearch =
        this.searchTerm === '' ||
        writeup.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        writeup.description
          .toLowerCase()
          .includes(this.searchTerm.toLowerCase());

      const matchesCategory =
        this.selectedCategory === 'All' ||
        writeup.category === this.selectedCategory;

      const matchesDifficulty =
        this.selectedDifficulty === 'All' ||
        writeup.difficulty === this.selectedDifficulty;

      const matchesPlatform =
        this.selectedPlatform === 'All' ||
        writeup.platform === this.selectedPlatform;

      return (
        matchesSearch && matchesCategory && matchesDifficulty && matchesPlatform
      );
    });
  }

  getResultCount() {
    return this.filteredWriteups.length;
  }

  getEasyCount() {
    return this.writeups.filter((w) => w.difficulty === 'Easy').length;
  }

  getMediumCount() {
    return this.writeups.filter((w) => w.difficulty === 'Medium').length;
  }
}
