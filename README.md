# Clock

A decorative analog clock built with React (Create React App), made as an interview exercise. It shows the time with rotating hands and shapes, a digital readout, and today's date in large type. The time can be set by hand.

## Features

- Analog clock: second, minute and hour hands that move like a real clock (the hour hand advances with the minutes)
- Decorative parts that turn with the time: a triangle (minutes), a square (seconds) and a ring of drops
- Digital time (`HH:MM:SS`) and the date (year, month, day)
- "Adjust time" dialog (pencil button): set hours, minutes and seconds, with validation, or go back to the real time; Esc or a click outside closes it
- The custom time keeps running without drifting, and the date follows it
- The fixed-size design scales down to fit small windows and phones

## Getting started

Requires Node.js 16 or newer.

```bash
npm install
npm start        # dev server on http://localhost:3000
npm run build    # production build in build/
```

## Project structure

```
src/
  App.js                    Stage layout, edit button, dialog state
  components/Clock.js       Analog clock and digital time
  components/DateTime.js    Year / month / day display
  components/TimeDialog.js  "時間調整" dialog
  hooks/useClock.js         Ticking clock that can be set to a custom time
  hooks/useStageScale.js    Scales the 1100x700 stage to the window
  style/rotation.js         Inline styles that position and rotate each part
  style/circle.js           Ring of water-drop icons
  style/Icon.js             react-icons used by the app
  style/ClockStyling.css    Styles
```
