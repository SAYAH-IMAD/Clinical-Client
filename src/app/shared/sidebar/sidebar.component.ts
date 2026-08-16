import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: SidebarIcon;
  badge?: boolean;
}

export type SidebarIcon =
  | 'dashboard'
  | 'patients'
  | 'plus'
  | 'heart'
  | 'calendar';

export type SidebarTheme = 'dark' | 'blue';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  /** Visual theme — matches the two mock variants (dark / blue) */
  @Input() theme: SidebarTheme = 'dark';

  /** Collapsed = icon rail only, no labels/search/footer text */
  @Input() collapsed = false;

  /** App / workspace name shown in the header */
  @Input() appName = 'Clinic+ Santé';

  /** Signed-in user shown in the footer */
  @Input() userName = 'Yeasin Arafat';
  @Input() userRole = 'UI Designer';
  @Input() avatarUrl = '';

  /** Currently active nav item id */
  @Input() activeId = 'team';

  @Input() navItems: SidebarNavItem[] = [
    { id: 'dashboard', label: 'Tableau de bord', icon: 'dashboard' },
    { id: 'patients', label: 'Patients', icon: 'patients' },
    { id: 'new-patient', label: 'Nouveau patient', icon: 'plus' },
  ];

  @Output() itemSelected = new EventEmitter<string>();
  @Output() collapsedChange = new EventEmitter<boolean>();

  selectItem(id: string): void {
    this.activeId = id;
    this.itemSelected.emit(id);
  }

  toggleCollapsed(): void {
    this.collapsed = !this.collapsed;
    this.collapsedChange.emit(this.collapsed);
  }

  trackByItemId(_index: number, item: SidebarNavItem): string {
    return item.id;
  }
}
