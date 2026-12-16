# Accessible Autonomous Public Transportation System

## Tools

- **Figma:** initial interface design
- **Browser DevTools:** mobile device preview

## Dependencies

- TypeScript
- React
- HTML
- Tailwind CSS
- [shadcn/ui](https://ui.shadcn.com/)
- [shadcn.io](https://www.shadcn.io/)
- [Lucide icon library](https://lucide.dev/icons/)

## Setup and Run Instructions

**Prerequisite:** Node.js and npm installed.

1. Open a terminal in the project folder.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal in your browser.
5. Open DevTools and turn on the device toolbar.
6. Under **Dimensions**, select any mobile device.
7. Select a **Demo Control** to navigate the application.

## Known Limitations

This is a UI prototype, so some controls are for demonstration only:

- Changing the From and To locations does not update the displayed data.
- Changes to accessibility options, such as turning them off, are not saved.
- The buttons in Contact Support do not open any content.

## Mock Data

| Data        | Location                     |
| ----------- | ---------------------------- |
| Text        | Hardcoded in the source code |
| Map routes  | `MapRoutes.tsx`              |
| Map markers | `MapMarkers.tsx`             |
