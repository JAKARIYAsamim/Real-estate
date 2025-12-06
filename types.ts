export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  label: string;
  value: string;
}

export enum AnimationState {
  HIDDEN = "hidden",
  VISIBLE = "visible"
}