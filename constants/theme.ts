// src/constants/theme.ts
import Colors from './colors';
import { FONT_SIZE, FONT_WEIGHT, ICON_SIZE } from './typography'; // ← Import

export const SPACING = {
  xs: 15,  // Espacement INTERNE (padding) des petits éléments comme les badges
  sm: 5,   // Espacement INTERNE (padding) des éléments standards (boutons, items)
  md: 20,  // Espacement INTERNE (padding) des conteneurs (cartes, sections)
  lg: 24,  // Espacement EXTERNE (margin) entre les grandes sections
  xl: 15,  // Espacement EXTERNE (margin) par rapport aux bords de l'écran
  iconTextGap: 25,  // Espace ENTRE l'icône et le texte (marginLeft du texte)
};

export const BORDER_RADIUS = {
  sm: 4,   // Coins arrondis des petits éléments (badges)
  md: 8,   // Coins arrondis des éléments standards (DrawerItem, boutons)
  lg: 12,  // Coins arrondis des grandes cartes
  xl: 16,  // Coins arrondis des champs de texte
  round: 999, // Coins parfaitement ronds (avatars, points)
};

export const SHADOWS = {
  small: { // Ombre des éléments normaux (DrawerItem inactif)
    elevation: 2,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  medium: { // Ombre des éléments actifs (DrawerItem actif)
    elevation: 4,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
};

export { FONT_SIZE, FONT_WEIGHT, ICON_SIZE };