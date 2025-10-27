import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dev-team',
  templateUrl: './dev-team.component.html',
  styleUrls: ['./dev-team.component.css']
})
export class DevTeamComponent implements OnInit {

  developers = [
    {
      name: 'Yashraj Singh Bisht (TL)',
      email: 'Yashraj.Bisht@ltimindtree.com',
      psNumber: 10837682,
      topics:'Integration & Implementation, Support',
      avatar: 'assets/shubhendu.jpg'
    },
    {
      name: 'K Pavan Kumar',
      email: 'KSaiPavanKumar@ltimindtree.com',
      psNumber: 10837692,
      topics: 'Backend Services, Models, AppDbContext',
      avatar: 'assets/vidushi.jpg'
    },
    {
      name: 'Abhishek Chauhan',
      email: 'Abhishek.Chauhan3@ltimindtree.com',
      psNumber: 10837676,
      topics: 'Angular AuthGuard & AuthService, Designing ',
      avatar: 'assets/me.jpg'
    },
    {
      name: 'Carolyn Linson',
      email: 'Carolyn.Linson@ltimindtree.com',
      psNumber: 10837633,
      topics: 'Data Research, Frontend Implimentation',
      avatar: 'assets/ashish.jpg'
    },
    {
      name: 'Chintalapudi Adithya',
      email: 'Chintalapudi.Adithya@ltimindtree.com',
      psNumber: 10837563,
      topics: 'API Integration, .NET Core APIs',
      avatar: 'assets/aviral.jpg'
    }
    
    
  ];

  constructor() { }

  ngOnInit(): void {
  }

}


