import { Component } from '@angular/core';

@Component({
  selector: 'app-brand-story',
  standalone: true,
  templateUrl: './brand-story.component.html',
})
export class BrandStoryComponent {
  pillars = [
    { icon: '🏆', title: 'Champion Quality', text: 'Only the finest materials make it to our shelves.' },
    { icon: '⚡', title: 'Performance Edge', text: 'Gear engineered to give you the competitive advantage.' },
    { icon: '🛡️', title: 'Trusted Brand',    text: '12,000+ athletes trust AJ Sports across India.' },
    { icon: '🚀', title: 'Fast Delivery',    text: 'Pan-India shipping. Your gear arrives match-ready.' },
  ];
  hexItems = ['🏏','⚽','🎾','🏐','🥊','🏋️','🏊','🎯','🏆'];
}
