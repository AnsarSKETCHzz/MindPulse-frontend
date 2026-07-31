import { Component, OnInit } from '@angular/core';
import { JournalService } from '../../services/journal.service';

@Component({ standalone: false,
  selector: 'app-journal',
  templateUrl: './journal.component.html',
  styleUrls: ['./journal.component.css']
})
export class JournalComponent implements OnInit {
  entries: any[] = [];
  content = '';
  mood = 3;
  loading = false;

  constructor(private journalService: JournalService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.journalService.getEntries().subscribe((res: any[]) => this.entries = res);
  }

  submit() {
    if (!this.content.trim() || this.loading) return;
    this.loading = true;
    this.journalService.createEntry(this.content, this.mood).subscribe({
      next: () => {
        this.content = '';
        this.loading = false;
        this.load();
      },
      error: () => this.loading = false
    });
  }

  remove(id: string) {
    this.journalService.deleteEntry(id).subscribe(() => this.load());
  }
}
